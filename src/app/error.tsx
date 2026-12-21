"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function AppError({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-4 px-4 py-16 text-center">
      <h1 className="text-2xl font-bold text-ink">Something went wrong</h1>
      <p className="text-muted">
        StudySprint could not reach its database. If the Supabase project was paused after a
        quiet spell, restore it from the Supabase dashboard and try again.
      </p>
      <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <button
          type="button"
          onClick={reset}
          className="min-h-11 rounded-lg bg-accent px-5 font-semibold text-white hover:bg-accent-dark focus:outline-none focus:ring-2 focus:ring-accent/40"
        >
          Try again
        </button>
        <Link href="/" className="min-h-11 content-center font-medium text-accent-dark hover:underline">
          Back to all decks
        </Link>
      </div>
    </main>
  );
}
