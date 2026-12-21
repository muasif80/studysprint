// SERVER-ONLY. Never import this module from a client component ("use client").
// It reads SUPABASE_SECRET_KEY, which must never reach the browser (ADR 0001).
// The client is created on first use, so importing this module has no side effects. Components
// that read data call `connection()` (or await request params) so they never run during
// `next build`, which has no database credentials.

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient {
  if (typeof window !== "undefined") {
    // Last-ditch guard only; the real protection is that no client component imports this file.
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
