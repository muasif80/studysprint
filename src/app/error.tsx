"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function AppError({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-4 px-5 py-16">
      <h1 className="font-display text-3xl text-ink">Something went wrong</h1>
      <p className="text-muted">
        StudySprint hit an error it could not recover from. Try again; if it keeps happening the
        database may be unreachable, and a Supabase project paused after a quiet spell can be
        restored from its dashboard.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button type="button" onClick={reset} className="btn btn-primary">
          Try again
        </button>
        <Link href="/" className="link self-start sm:self-auto">
          Back to all decks
        </Link>
      </div>
    </main>
  );
}
