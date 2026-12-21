// SERVER-ONLY. Never import this module from a client component ("use client").
// It reads SUPABASE_SECRET_KEY, which must never reach the browser (ADR 0001).
// The client is created lazily so that `next build` works without env vars.

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient {
  if (typeof window !== "undefined") {
    throw new Error("The Supabase client is server-only and was imported in the browser.");
  }
  if (client) return client;

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) {
    throw new Error("Missing SUPABASE_URL or SUPABASE_SECRET_KEY in the environment.");
  }

  client = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return client;
}
