#!/usr/bin/env node
/**
 * LOCAL STAND-IN FOR SUPABASE — development and testing only.
 *
 * Lets the whole app (public site + admin dashboard) run on your computer
 * with no Supabase account. It is NOT Supabase and must never be deployed:
 *
 *   - Database: an embedded Postgres (PGlite) that runs the real migrations
 *     from supabase/migrations, so tables, constraints, triggers and Row Level
 *     Security behave as they will in production.
 *   - API: a small subset of PostgREST (the parts this app uses) translated to
 *     SQL and executed as the caller's role, so RLS is enforced.
 *   - Auth: email + password sign-in issuing short-lived tokens.
 *   - Storage: the public `media` bucket, saved to a local folder.
 *
 * Data lives in .local-supabase/ (git-ignored). Delete that folder to reset.
 * Start it together with Next.js using:  npm run dev:local
 */
import { PGlite } from "@electric-sql/pglite";
import crypto from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import http from "node:http";
import { dirname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dataDir = join(root, ".local-supabase");
const storageDir = join(dataDir, "storage");
const outboxDir = join(dataDir, "outbox");
const credentialsFile = join(dataDir, "credentials.json");
export const LOCAL_PORT = Number(process.env.LOCAL_SUPABASE_PORT ?? 54321);
export const LOCAL_URL = `http://127.0.0.1:${LOCAL_PORT}`;
export const LOCAL_ANON_KEY = "local-development-publishable-key";

if (process.env.NODE_ENV === "production" || process.env.VERCEL) {
  console.error("The local Supabase stand-in is for development only and will not start in production.");
  process.exit(1);
}

const SHIM = `
  create role anon nologin;
  create role authenticated nologin;
  create role service_role nologin bypassrls;
  create schema auth;
  create table auth.users (
    id uuid primary key default gen_random_uuid(),
    email text unique,
    created_at timestamptz not null default now()
  );
  create table auth.local_secrets (user_id uuid primary key references auth.users(id) on delete cascade, salt text not null, hash text not null);
  create table auth.local_refresh_tokens (token text primary key, user_id uuid not null references auth.users(id) on delete cascade, created_at timestamptz not null default now());
  create table auth.local_config (key text primary key, value text not null);
`;

// auth.uid() uses the same lookup as Supabase: the "sub" claim of the verified token.
const AUTH_UID = `
  create or replace function auth.uid() returns uuid language sql stable as $$
    select (nullif(current_setting('request.jwt.claims', true), '')::jsonb ->> 'sub')::uuid
  $$;
  grant usage on schema auth to anon, authenticated;
  grant execute on function auth.uid() to anon, authenticated;
  create schema storage;
  create table storage.buckets (id text primary key, name text, public boolean, file_size_limit bigint, allowed_mime_types text[]);
  create table storage.objects (id uuid primary key default gen_random_uuid(), bucket_id text, name text, created_at timestamptz default now(), unique (bucket_id, name));
  alter table storage.objects enable row level security;
  grant usage on schema storage to anon, authenticated;
  grant select, insert, update, delete on storage.objects to authenticated;
  grant usage on schema public to anon, authenticated;
`;

let db;
let jwtSecret;
/** table -> { column -> { table, column } } for foreign keys in schema public */
const foreignKeys = new Map();
const primaryKeys = new Map();

// --- helpers -----------------------------------------------------------------

const b64url = (input) => Buffer.from(input).toString("base64url");
const ident = (name) => {
  if (!/^[a-z_][a-z0-9_]*$/i.test(name)) throw httpError(400, "PGRST100", `Invalid identifier: ${name}`);
  return `"${name}"`;
};

function httpError(status, code, message, details = null) {
  return Object.assign(new Error(message), { status, code, details });
}

function signJwt(payload) {
  const header = b64url(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const body = b64url(JSON.stringify(payload));
  const signature = crypto.createHmac("sha256", jwtSecret).update(`${header}.${body}`).digest("base64url");
  return `${header}.${body}.${signature}`;
}

function verifyJwt(token) {
  const parts = (token ?? "").split(".");
  if (parts.length !== 3) return null;
  const expected = crypto.createHmac("sha256", jwtSecret).update(`${parts[0]}.${parts[1]}`).digest("base64url");
  const a = Buffer.from(parts[2]);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  const payload = JSON.parse(Buffer.from(parts[1], "base64url").toString());
  if (!payload.exp || payload.exp * 1000 < Date.now()) return null;
  return payload;
}

function hashPassword(password, salt = crypto.randomBytes(16).toString("hex")) {
  return { salt, hash: crypto.scryptSync(password, salt, 32).toString("hex") };
}

/** Run statements as the API role the caller is entitled to, inside one transaction. */
async function asCaller(req, fn) {
  const bearer = (req.headers.authorization ?? "").replace(/^Bearer\s+/i, "");
  const claims = verifyJwt(bearer);
  if (!claims && bearer && bearer !== LOCAL_ANON_KEY && bearer.split(".").length === 3) {
    throw httpError(401, "PGRST301", "JWT expired");
  }
  const role = claims?.role === "authenticated" ? "authenticated" : "anon";
  return db.transaction(async (tx) => {
    await tx.exec(`set local role ${role}`);
    await tx.query("select set_config('request.jwt.claims', $1, true)", [claims ? JSON.stringify(claims) : ""]);
    return fn(tx, role);
  });
}

// --- PostgREST subset ----------------------------------------------------------

/** Split on commas that are not inside parentheses or double quotes. */
function splitTop(input) {
  const out = [];
  let depth = 0;
  let quoted = false;
  let current = "";
  for (const ch of input) {
    if (ch === '"') quoted = !quoted;
    if (!quoted && ch === "(") depth++;
    if (!quoted && ch === ")") depth--;
    if (!quoted && depth === 0 && ch === ",") {
      out.push(current);
      current = "";
    } else current += ch;
  }
  if (current) out.push(current);
  return out.map((s) => s.trim()).filter(Boolean);
}

function parseSelect(select) {
  return splitTop(select || "*").map((part) => {
    const embed = part.match(/^(?:([a-z_][a-z0-9_]*):)?([a-z_][a-z0-9_]*)(?:!inner)?\((.*)\)$/is);
    if (embed) return { kind: "embed", alias: embed[1] ?? embed[2], table: embed[2], children: parseSelect(embed[3]) };
    if (part === "*") return { kind: "all" };
    const col = part.match(/^(?:([a-z_][a-z0-9_]*):)?([a-z_][a-z0-9_]*)$/i);
    if (!col) throw httpError(400, "PGRST100", `Could not parse select: ${part}`);
    return { kind: "column", alias: col[1] ?? col[2], name: col[2] };
  });
}

let aliasCounter = 0;

/** SQL column list for `nodes` read from table/CTE alias `t` (whose real table is `table`). */
function columnsSql(table, t, nodes) {
  return nodes
    .map((node) => {
      if (node.kind === "all") return `${t}.*`;
      if (node.kind === "column") return `${t}.${ident(node.name)} as ${ident(node.alias)}`;
      const child = `e${++aliasCounter}`;
      const inner = columnsSql(node.table, child, node.children);
      const forward = [...(foreignKeys.get(table)?.entries() ?? [])].find(([, ref]) => ref.table === node.table);
      if (forward) {
        // many-to-one: a single object (or null)
        return `(select row_to_json(x) from (select ${inner} from public.${ident(node.table)} ${child} where ${child}.${ident(forward[1].column)} = ${t}.${ident(forward[0])}) x) as ${ident(node.alias)}`;
      }
      const backward = [...(foreignKeys.get(node.table)?.entries() ?? [])].find(([, ref]) => ref.table === table);
      if (backward) {
        // one-to-many: an array
        return `(select coalesce(json_agg(row_to_json(x)), '[]'::json) from (select ${inner} from public.${ident(node.table)} ${child} where ${child}.${ident(backward[0])} = ${t}.${ident(backward[1].column)}) x) as ${ident(node.alias)}`;
      }
      throw httpError(400, "PGRST200", `Could not find a relationship between '${table}' and '${node.table}'`);
    })
    .join(", ");
}

const RESERVED = new Set(["select", "order", "limit", "offset", "on_conflict", "columns"]);
const OPERATORS = { eq: "=", neq: "<>", lt: "<", lte: "<=", gt: ">", gte: ">=", like: "like", ilike: "ilike" };

function parseList(raw) {
  // (a,b,"c d") -> ["a","b","c d"]
  const inner = raw.replace(/^\(/, "").replace(/\)$/, "");
  return splitTop(inner).map((v) => v.replace(/^"(.*)"$/, "$1"));
}

function filtersSql(params, t, values) {
  const clauses = [];
  for (const [key, raw] of params.entries()) {
    if (RESERVED.has(key)) continue;
    let expr = raw;
    let negate = false;
    if (expr.startsWith("not.")) {
      negate = true;
      expr = expr.slice(4);
    }
    const dot = expr.indexOf(".");
    const op = dot === -1 ? expr : expr.slice(0, dot);
    const value = dot === -1 ? "" : expr.slice(dot + 1);
    const column = `${t}.${ident(key)}`;
    let clause;
    if (op in OPERATORS) {
      values.push(op === "like" || op === "ilike" ? value.replace(/\*/g, "%") : value);
      clause = `${column} ${OPERATORS[op]} $${values.length}`;
    } else if (op === "in") {
      values.push(parseList(value));
      clause = `${column}::text = any($${values.length}::text[])`;
    } else if (op === "is") {
      if (!["null", "true", "false"].includes(value)) throw httpError(400, "PGRST100", `Unsupported is.${value}`);
      clause = `${column} is ${value}`;
    } else {
      throw httpError(400, "PGRST100", `Unsupported filter operator: ${op}`);
    }
    clauses.push(negate ? `not (${clause})` : clause);
  }
  return clauses.length ? `where ${clauses.join(" and ")}` : "";
}

function orderSql(params, t) {
  const order = params.get("order");
  if (!order) return "";
  const parts = order.split(",").map((part) => {
    const [column, ...mods] = part.split(".");
    const dir = mods.includes("desc") ? "desc" : "asc";
    const nulls = mods.includes("nullsfirst") ? " nulls first" : mods.includes("nullslast") ? " nulls last" : "";
    return `${t}.${ident(column)} ${dir}${nulls}`;
  });
  return `order by ${parts.join(", ")}`;
}

function limitSql(params, req) {
  let limit = params.get("limit");
  let offset = params.get("offset");
  const range = req.headers.range;
  if (range && !limit) {
    const m = String(range).match(/(\d+)-(\d*)/);
    if (m) {
      offset = m[1];
      if (m[2] !== "") limit = String(Number(m[2]) - Number(m[1]) + 1);
    }
  }
  const safe = (v) => (v != null && /^\d+$/.test(v) ? Number(v) : null);
  return { limit: safe(limit), offset: safe(offset) ?? 0 };
}

async function handleRest(req, res, url, body) {
  const [, , , resource, fn] = url.pathname.split("/"); // /rest/v1/<table>  or  /rest/v1/rpc/<fn>
  const params = url.searchParams;
  const prefer = String(req.headers.prefer ?? "");
  const wantsObject = String(req.headers.accept ?? "").includes("vnd.pgrst.object");

  if (resource === "rpc") {
    const args = body ? JSON.parse(body) : {};
    const names = Object.keys(args);
    const values = names.map((n) => (args[n] !== null && typeof args[n] === "object" ? JSON.stringify(args[n]) : args[n]));
    const call = `select public.${ident(fn)}(${names.map((n, i) => `${ident(n)} => $${i + 1}`).join(", ")}) as result`;
    const result = await asCaller(req, (tx) => tx.query(call, values));
    return send(res, 200, result.rows[0]?.result ?? null);
  }

  const table = resource;
  if (!foreignKeys.has(table)) throw httpError(404, "PGRST205", `Could not find the table 'public.${table}' in the schema cache`);
  const nodes = parseSelect(params.get("select") ?? "*");
  const values = [];
  const method = req.method;

  if (method === "GET" || method === "HEAD") {
    const where = filtersSql(params, "t", values);
    const { limit, offset } = limitSql(params, req);
    const sql = `select coalesce(json_agg(row_to_json(r)), '[]'::json) as rows from (select ${columnsSql(table, "t", nodes)} from public.${ident(table)} t ${where} ${orderSql(params, "t")} ${limit != null ? `limit ${limit}` : ""} ${offset ? `offset ${offset}` : ""}) r`;
    const { rows, total } = await asCaller(req, async (tx) => {
      const data = (await tx.query(sql, values)).rows[0].rows;
      let count = null;
      if (prefer.includes("count=exact")) {
        count = (await tx.query(`select count(*)::int as n from public.${ident(table)} t ${where}`, values)).rows[0].n;
      }
      return { rows: data, total: count };
    });
    const end = rows.length ? offset + rows.length - 1 : null;
    res.setHeader("Content-Range", `${end == null ? "*" : `${offset}-${end}`}/${total ?? "*"}`);
    if (wantsObject) {
      if (rows.length !== 1) throw httpError(406, "PGRST116", "JSON object requested, multiple (or no) rows returned", `The result contains ${rows.length} rows`);
      return send(res, 200, method === "HEAD" ? null : rows[0]);
    }
    return send(res, total != null && limit != null && total > offset + rows.length ? 206 : 200, method === "HEAD" ? null : rows);
  }

  const returning = prefer.includes("return=representation");
  let mutation;

  if (method === "POST") {
    const payload = JSON.parse(body || "[]");
    const records = Array.isArray(payload) ? payload : [payload];
    if (records.length === 0) return send(res, 201, returning ? [] : null);
    const keys = [...new Set(records.flatMap((r) => Object.keys(r)))];
    const cols = keys.map(ident).join(", ");
    values.push(JSON.stringify(records));
    let conflict = "";
    if (prefer.includes("resolution=")) {
      const target = (params.get("on_conflict") ?? primaryKeys.get(table)?.join(",") ?? "").split(",").filter(Boolean).map(ident).join(", ");
      if (!target) throw httpError(400, "PGRST100", "No conflict target");
      const updates = keys.map((k) => `${ident(k)} = excluded.${ident(k)}`).join(", ");
      conflict = prefer.includes("resolution=ignore-duplicates") ? `on conflict (${target}) do nothing` : `on conflict (${target}) do update set ${updates}`;
    }
    mutation = `insert into public.${ident(table)} (${cols}) select ${cols} from json_populate_recordset(null::public.${ident(table)}, $1::json) ${conflict}`;
  } else if (method === "PATCH") {
    const payload = JSON.parse(body || "{}");
    const keys = Object.keys(payload);
    if (keys.length === 0) return send(res, 204, null);
    values.push(JSON.stringify(payload));
    const where = filtersSql(params, "t", values);
    mutation = `update public.${ident(table)} t set ${keys.map((k) => `${ident(k)} = p.${ident(k)}`).join(", ")} from json_populate_record(null::public.${ident(table)}, $1::json) p ${where}`;
  } else if (method === "DELETE") {
    const where = filtersSql(params, "t", values);
    mutation = `delete from public.${ident(table)} t ${where}`;
  } else {
    throw httpError(405, "PGRST117", `Unsupported method ${method}`);
  }

  const star = method === "POST" ? "*" : "t.*";
  const sql = returning
    ? `with m as (${mutation} returning ${star}) select coalesce(json_agg(row_to_json(r)), '[]'::json) as rows from (select ${columnsSql(table, "m", nodes)} from m) r`
    : mutation;
  const result = await asCaller(req, (tx) => tx.query(sql, values));
  if (!returning) return send(res, method === "POST" ? 201 : 204, null);
  const rows = result.rows[0].rows;
  if (wantsObject) {
    if (rows.length !== 1) throw httpError(406, "PGRST116", "JSON object requested, multiple (or no) rows returned", `The result contains ${rows.length} rows`);
    return send(res, method === "POST" ? 201 : 200, rows[0]);
  }
  return send(res, method === "POST" ? 201 : 200, rows);
}

// --- Auth subset -----------------------------------------------------------------

function userJson(user) {
  return {
    id: user.id,
    aud: "authenticated",
    role: "authenticated",
    email: user.email,
    email_confirmed_at: user.created_at,
    app_metadata: { provider: "email", providers: ["email"] },
    user_metadata: {},
    identities: [],
    created_at: user.created_at,
    updated_at: user.created_at,
  };
}

async function issueSession(user) {
  const now = Math.floor(Date.now() / 1000);
  const expiresIn = 3600;
  const access = signJwt({
    sub: user.id,
    email: user.email,
    role: "authenticated",
    aud: "authenticated",
    iat: now,
    exp: now + expiresIn,
    session_id: crypto.randomUUID(),
    is_anonymous: false,
  });
  const refresh = crypto.randomBytes(24).toString("base64url");
  await db.query("insert into auth.local_refresh_tokens (token, user_id) values ($1, $2)", [refresh, user.id]);
  return { access_token: access, token_type: "bearer", expires_in: expiresIn, expires_at: now + expiresIn, refresh_token: refresh, user: userJson(user) };
}

async function handleAuth(req, res, url, body) {
  const path = url.pathname.replace("/auth/v1", "");
  if (path === "/.well-known/jwks.json") return send(res, 200, { keys: [] });

  if (path === "/token" && req.method === "POST") {
    const data = JSON.parse(body || "{}");
    const grant = url.searchParams.get("grant_type");
    if (grant === "password") {
      const found = await db.query(
        "select u.id, u.email, u.created_at, s.salt, s.hash from auth.users u join auth.local_secrets s on s.user_id = u.id where u.email = lower($1)",
        [String(data.email ?? "")],
      );
      const user = found.rows[0];
      const ok = user && crypto.timingSafeEqual(Buffer.from(hashPassword(String(data.password ?? ""), user.salt).hash), Buffer.from(user.hash));
      if (!ok) return send(res, 400, { code: 400, error_code: "invalid_credentials", msg: "Invalid login credentials" });
      return send(res, 200, await issueSession(user));
    }
    if (grant === "refresh_token") {
      const found = await db.query(
        "delete from auth.local_refresh_tokens t using auth.users u where t.token = $1 and u.id = t.user_id returning u.id, u.email, u.created_at",
        [String(data.refresh_token ?? "")],
      );
      if (!found.rows[0]) return send(res, 400, { code: 400, error_code: "refresh_token_not_found", msg: "Invalid Refresh Token: Refresh Token Not Found" });
      return send(res, 200, await issueSession(found.rows[0]));
    }
    return send(res, 400, { code: 400, error_code: "validation_failed", msg: "Unsupported grant type" });
  }

  const claims = verifyJwt((req.headers.authorization ?? "").replace(/^Bearer\s+/i, ""));
  if (path === "/user" && req.method === "GET") {
    if (!claims) return send(res, 401, { code: 401, error_code: "bad_jwt", msg: "invalid JWT" });
    const found = await db.query("select id, email, created_at from auth.users where id = $1", [claims.sub]);
    if (!found.rows[0]) return send(res, 404, { code: 404, error_code: "user_not_found", msg: "User not found" });
    return send(res, 200, userJson(found.rows[0]));
  }
  if (path === "/logout" && req.method === "POST") {
    if (claims) await db.query("delete from auth.local_refresh_tokens where user_id = $1", [claims.sub]);
    return send(res, 204, null);
  }
  return send(res, 404, { code: 404, msg: "Not found" });
}

// --- Storage subset ---------------------------------------------------------------

const MIME = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", avif: "image/avif", gif: "image/gif" };

function storagePath(bucket, name) {
  const target = normalize(join(storageDir, bucket, name));
  if (!target.startsWith(join(storageDir, bucket))) throw httpError(400, "InvalidKey", "Invalid object name");
  return target;
}

/** Returns the bytes of the first file part in a multipart/form-data body. */
function filePartOf(body, contentType) {
  const boundary = contentType.match(/boundary=(?:"([^"]+)"|([^;]+))/i);
  if (!boundary) return null;
  const delimiter = Buffer.from(`--${boundary[1] ?? boundary[2]}`);
  let start = body.indexOf(delimiter);
  while (start !== -1) {
    const next = body.indexOf(delimiter, start + delimiter.length);
    if (next === -1) break;
    const part = body.subarray(start + delimiter.length, next);
    const split = part.indexOf("\r\n\r\n");
    if (split !== -1 && /filename=/i.test(part.subarray(0, split).toString("latin1"))) {
      // Drop the CRLF that precedes the next delimiter.
      return part.subarray(split + 4, part.length - 2);
    }
    start = next;
  }
  return null;
}

async function handleStorage(req, res, url, rawBody) {
  const parts = url.pathname.replace("/storage/v1/object/", "").split("/").map(decodeURIComponent);

  if (req.method === "GET" && parts[0] === "public") {
    const [, bucket, ...rest] = parts;
    const file = storagePath(bucket, rest.join("/"));
    if (!existsSync(file)) return send(res, 404, { statusCode: "404", error: "not_found", message: "Object not found" });
    const ext = file.split(".").pop()?.toLowerCase() ?? "";
    res.writeHead(200, { "Content-Type": MIME[ext] ?? "application/octet-stream", "Cache-Control": "public, max-age=3600", ...CORS });
    return res.end(readFileSync(file));
  }

  if (req.method === "POST") {
    const [bucket, ...rest] = parts;
    const name = rest.join("/");
    let bytes = rawBody;
    const contentType = String(req.headers["content-type"] ?? "");
    if (contentType.startsWith("multipart/form-data")) {
      bytes = filePartOf(rawBody, contentType);
      if (!bytes) throw httpError(400, "InvalidRequest", "No file in upload");
    }
    // RLS on storage.objects decides whether this caller may upload.
    await asCaller(req, (tx) => tx.query("insert into storage.objects (bucket_id, name) values ($1, $2)", [bucket, name]));
    const limit = (await db.query("select file_size_limit from storage.buckets where id = $1", [bucket])).rows[0]?.file_size_limit;
    if (limit && bytes.length > Number(limit)) throw httpError(413, "EntityTooLarge", "The object exceeded the maximum allowed size");
    const target = storagePath(bucket, name);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, bytes);
    return send(res, 200, { Key: `${bucket}/${name}`, Id: crypto.randomUUID() });
  }
  return send(res, 404, { statusCode: "404", error: "not_found", message: "Not found" });
}

// --- Local email outbox ------------------------------------------------------------
// Stands in for the email provider: every "sent" email is written to
// .local-supabase/outbox/ as an HTML file you can open in a browser.

function handleOutbox(res, body) {
  const emails = JSON.parse(body || "[]");
  mkdirSync(outboxDir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const data = (Array.isArray(emails) ? emails : [emails]).map((email, index) => {
    const id = crypto.randomUUID();
    const to = String([email.to].flat()[0] ?? "unknown").replace(/[^a-z0-9@._-]/gi, "_");
    const base = join(outboxDir, `${stamp}-${String(index + 1).padStart(3, "0")}-${to}`);
    writeFileSync(`${base}.html`, String(email.html ?? ""));
    writeFileSync(`${base}.json`, JSON.stringify({ id, from: email.from, to: email.to, subject: email.subject, headers: email.headers ?? {}, text: email.text }, null, 2));
    return { id };
  });
  return send(res, 200, { data });
}

// --- HTTP plumbing ----------------------------------------------------------------

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "*",
  "Access-Control-Allow-Methods": "GET,POST,PATCH,PUT,DELETE,HEAD,OPTIONS",
  "Access-Control-Expose-Headers": "Content-Range",
};

function send(res, status, payload) {
  if (res.writableEnded) return;
  if (payload === null || payload === undefined || status === 204) {
    res.writeHead(status === 200 || status === 201 || status === 206 ? status : status, CORS);
    return res.end();
  }
  const body = JSON.stringify(payload);
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", ...CORS });
  res.end(body);
}

/** Map Postgres errors to the status codes and JSON shape PostgREST returns. */
function sendError(res, error) {
  if (error.status) return send(res, error.status, { code: error.code, message: error.message, details: error.details ?? null, hint: null });
  const code = error.code ?? "XX000";
  const status =
    code === "23505" || code === "23503" ? 409 : code === "42501" ? 403 : code.startsWith("23") || code.startsWith("22") || code === "P0001" || code === "P0002" ? 400 : code === "42P01" || code === "42703" ? 400 : 500;
  if (status === 500) console.error("[local-supabase]", error.message);
  send(res, status, { code, message: error.message, details: error.detail ?? null, hint: error.hint ?? null });
}

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  return Buffer.concat(chunks);
}

// --- Start-up -----------------------------------------------------------------------

async function loadCatalog() {
  foreignKeys.clear();
  primaryKeys.clear();
  const tables = await db.query("select tablename from pg_tables where schemaname = 'public'");
  for (const { tablename } of tables.rows) foreignKeys.set(tablename, new Map());
  const fks = await db.query(`
    select cl.relname as tbl, a.attname as col, fcl.relname as ftbl, fa.attname as fcol
    from pg_constraint c
    join pg_class cl on cl.oid = c.conrelid
    join pg_namespace n on n.oid = cl.relnamespace and n.nspname = 'public'
    join pg_class fcl on fcl.oid = c.confrelid
    join pg_namespace fn on fn.oid = fcl.relnamespace and fn.nspname = 'public'
    join pg_attribute a on a.attrelid = c.conrelid and a.attnum = c.conkey[1]
    join pg_attribute fa on fa.attrelid = c.confrelid and fa.attnum = c.confkey[1]
    where c.contype = 'f'`);
  for (const row of fks.rows) foreignKeys.get(row.tbl)?.set(row.col, { table: row.ftbl, column: row.fcol });
  const pks = await db.query(`
    select cl.relname as tbl, a.attname as col
    from pg_index i
    join pg_class cl on cl.oid = i.indrelid
    join pg_namespace n on n.oid = cl.relnamespace and n.nspname = 'public'
    join pg_attribute a on a.attrelid = i.indrelid and a.attnum = any(i.indkey)
    where i.indisprimary`);
  for (const row of pks.rows) primaryKeys.set(row.tbl, [...(primaryKeys.get(row.tbl) ?? []), row.col]);
}

async function createUser(email, role) {
  const password = crypto.randomBytes(12).toString("base64url");
  const user = (await db.query("insert into auth.users (email) values ($1) returning id", [email])).rows[0];
  const { salt, hash } = hashPassword(password);
  await db.query("insert into auth.local_secrets (user_id, salt, hash) values ($1, $2, $3)", [user.id, salt, hash]);
  await db.query("insert into public.admin_users (id, email, role) values ($1, $2, $3)", [user.id, email, role]);
  return { email, password, role };
}

export async function startLocalSupabase({ quiet = false } = {}) {
  mkdirSync(storageDir, { recursive: true });
  db = new PGlite(join(dataDir, "db"));
  await db.waitReady;

  const initialised = (await db.query("select to_regclass('auth.local_config') as t")).rows[0].t;
  if (!initialised) {
    await db.exec(SHIM);
    await db.exec(AUTH_UID);
    const dir = join(root, "supabase", "migrations");
    for (const file of readdirSync(dir).filter((f) => f.endsWith(".sql")).sort()) {
      await db.exec(readFileSync(join(dir, file), "utf8"));
    }
    await db.query("insert into auth.local_config (key, value) values ('jwt_secret', $1)", [crypto.randomBytes(32).toString("hex")]);
    const users = [await createUser("admin@local.test", "admin"), await createUser("editor@local.test", "editor")];
    writeFileSync(
      credentialsFile,
      `${JSON.stringify({ note: "Local test logins for npm run dev:local. Never use these anywhere else.", users }, null, 2)}\n`,
      { mode: 0o600 },
    );
  }
  jwtSecret = (await db.query("select value from auth.local_config where key = 'jwt_secret'")).rows[0].value;
  await loadCatalog();

  const server = http.createServer(async (req, res) => {
    try {
      if (req.method === "OPTIONS") {
        res.writeHead(204, CORS);
        return res.end();
      }
      const url = new URL(req.url, LOCAL_URL);
      const raw = await readBody(req);
      if (url.pathname.startsWith("/rest/v1/")) return await handleRest(req, res, url, raw.toString("utf8"));
      if (url.pathname.startsWith("/auth/v1/")) return await handleAuth(req, res, url, raw.toString("utf8"));
      if (url.pathname.startsWith("/storage/v1/object/")) return await handleStorage(req, res, url, raw);
      if (url.pathname === "/outbox" && req.method === "POST") return handleOutbox(res, raw.toString("utf8"));
      send(res, 404, { message: "Not found" });
    } catch (error) {
      sendError(res, error);
    }
  });

  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(LOCAL_PORT, "127.0.0.1", resolve);
  });

  if (!quiet) {
    console.log(`\n  Local Supabase stand-in running at ${LOCAL_URL}`);
    console.log("  Development only. Data is stored in .local-supabase/ (delete the folder to reset).");
    console.log("  Test logins for /admin are in .local-supabase/credentials.json\n");
  }
  return { server, close: async () => { server.close(); await db.close(); } };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  startLocalSupabase().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
