"use server";

import { z } from "zod";
import { CONSENT_TEXT } from "@/lib/constants";
import { getPublicClient } from "@/lib/supabase/public";

export type SubscribeState = {
  status: "idle" | "success" | "error";
  message: string;
};

const subscribeSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(254, "That email address is too long.")
    .pipe(z.email("Enter a valid email address.")),
  source: z.string().trim().max(60).optional(),
});

/**
 * Public newsletter sign-up. Validation happens here on the server; the
 * database function `subscribe_newsletter` enforces uniqueness and records
 * consent. No row is written without the consent wording shown on the form.
 */
export async function subscribeAction(
  _prev: SubscribeState,
  formData: FormData,
): Promise<SubscribeState> {
  // Honeypot: real visitors never fill this hidden field.
  if (String(formData.get("company") ?? "").trim() !== "") {
    return { status: "success", message: "Thanks. You are on the list." };
  }

  const parsed = subscribeSchema.safeParse({
    email: formData.get("email"),
    source: formData.get("source") ?? undefined,
  });
  if (!parsed.success) {
    return { status: "error", message: parsed.error.issues[0]?.message ?? "Enter a valid email address." };
  }

  const supabase = getPublicClient();
  if (!supabase) {
    return {
      status: "error",
      message: "Subscriptions are not open yet. The site's database has not been connected.",
    };
  }

  const { data, error } = await supabase.rpc("subscribe_newsletter", {
    p_email: parsed.data.email,
    p_consent_text: CONSENT_TEXT,
    p_source: parsed.data.source ?? "website",
  });

  if (error) {
    console.error("[newsletter] subscribe failed:", error.message);
    return { status: "error", message: "Something went wrong. Please try again in a moment." };
  }

  // The same confirmation is shown whether the address is new, already on the
  // list or returning, so the form cannot be used to find out who subscribes.
  void data;
  return { status: "success", message: "You are subscribed. Look out for the next edition." };
}

export type UnsubscribeState = {
  status: "idle" | "unsubscribed" | "resubscribed" | "error";
  message: string;
};

const tokenSchema = z.uuid();

export async function unsubscribeAction(
  _prev: UnsubscribeState,
  formData: FormData,
): Promise<UnsubscribeState> {
  const token = tokenSchema.safeParse(formData.get("token"));
  if (!token.success) {
    return { status: "error", message: "This unsubscribe link is not valid." };
  }
  const supabase = getPublicClient();
  if (!supabase) return { status: "error", message: "The database is not connected." };

  const intent = formData.get("intent") === "resubscribe" ? "resubscribe" : "unsubscribe";
  const { data, error } = await supabase.rpc(
    intent === "resubscribe" ? "resubscribe_newsletter" : "unsubscribe_newsletter",
    { p_token: token.data },
  );
  if (error) {
    console.error("[newsletter] unsubscribe failed:", error.message);
    return { status: "error", message: "Something went wrong. Please try again." };
  }
  if (!data) return { status: "error", message: "This unsubscribe link is not valid." };

  return intent === "resubscribe"
    ? { status: "resubscribed", message: "You are subscribed again." }
    : { status: "unsubscribed", message: "You have been unsubscribed. You will not receive further emails." };
}
