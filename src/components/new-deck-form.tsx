"use client";

import { useActionState } from "react";
import { createDeckAction, type DeckFormState } from "@/app/actions";

const initialState: DeckFormState = {};

export function NewDeckForm() {
  const [state, formAction, pending] = useActionState(createDeckAction, initialState);

  return (
    // React resets this uncontrolled form after each action; defaultValue restores the name on error.
    <form action={formAction} className="flex flex-col gap-3">
      <label htmlFor="deck-name" className="text-sm font-medium text-muted">
        Deck name
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="deck-name"
          name="name"
          type="text"
          autoComplete="off"
          defaultValue={state.error ? state.name : ""}
          placeholder="Spanish verbs"
          aria-invalid={state.error ? true : undefined}
          aria-describedby={state.error ? "deck-name-error" : "deck-name-hint"}
          className="min-h-11 flex-1 rounded-lg border border-line bg-card px-3 text-base text-ink outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
        />
        <button
          type="submit"
          disabled={pending}
          className="min-h-11 rounded-lg bg-accent px-5 font-semibold text-white hover:bg-accent-dark focus:outline-none focus:ring-2 focus:ring-accent/40 disabled:opacity-60"
        >
          {pending ? "Adding..." : "Add deck"}
        </button>
      </div>
      {state.error ? (
        <p id="deck-name-error" role="alert" className="text-sm font-medium text-red-700">
          {state.error}
        </p>
      ) : (
        <p id="deck-name-hint" className="text-sm text-muted">
          Up to 80 characters.
        </p>
      )}
    </form>
  );
}
