#!/usr/bin/env node
/**
 * Joins every migration into supabase/setup.sql so a new Supabase project can
 * be set up by pasting one file into the dashboard's SQL editor.
 * Re-run after adding a migration: npm run db:bundle
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dir = join(root, "supabase", "migrations");
const files = readdirSync(dir).filter((f) => f.endsWith(".sql")).sort();

const header = `-- GENERATED FILE. Do not edit: change supabase/migrations and run "npm run db:bundle".
-- Paste this whole file into Supabase > SQL Editor > New query and press Run.
-- It is meant for a NEW project and should be run once.\n\n`;

const body = files
  .map((f) => `-- >>> ${f}\n${readFileSync(join(dir, f), "utf8").trim()}\n`)
  .join("\n");

writeFileSync(join(root, "supabase", "setup.sql"), `${header}begin;\n\n${body}\ncommit;\n`);
console.log(`Wrote supabase/setup.sql from ${files.length} migrations.`);
