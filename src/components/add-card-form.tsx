"use client";

import { useActionState } from "react";
import type { CardFormState } from "@/app/actions";

type Props = {
  action: (previous: CardFormState, formData: FormData) => Promise<CardFormState>;
};

const initialState: CardFormState = {};

const inputClass =
  "min-h-11 w-full rounded-lg border border-line bg-card px-3 py-2 text-base text-ink outline-none focus:border-accent focus:ring-2 focus:ring-accent/30";

export function AddCardForm({ action }: Props) {
  const [state, formAction, pending] = useActionState(action, initialState);
  const frontError = state.errors?.front;
  const backError = state.errors?.back;

  return (
    // React resets this uncontrolled form after each action; defaultValue restores values on error.
    <form action={formAction} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="card-front" className="text-sm font-medium text-muted">
          Front (question)
        </label>
        <input
          id="card-front"
          name="front"
          type="text"
          autoComplete="off"
          defaultValue={state.errors || state.formError ? state.values?.front : ""}
          placeholder="hola"
          aria-invalid={frontError ? true : undefined}
          aria-describedby={frontError ? "card-front-error" : undefined}
          className={inputClass}
        />
        {frontError ? (
          <p id="card-front-error" role="alert" className="text-sm font-medium text-red-700">
            {frontError}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="card-back" className="text-sm font-medium text-muted">
          Back (answer)
        </label>
        <input
          id="card-back"
          name="back"
          type="text"
          autoComplete="off"
          defaultValue={state.errors || state.formError ? state.values?.back : ""}
          placeholder="hello"
          aria-invalid={backError ? true : undefined}
          aria-describedby={backError ? "card-back-error" : "card-back-hint"}
          className={inputClass}
        />
        {backError ? (
          <p id="card-back-error" role="alert" className="text-sm font-medium text-red-700">
            {backError}
          </p>
        ) : (
          <p id="card-back-hint" className="text-sm text-muted">
            Up to 200 characters on each side.
          </p>
        )}
      </div>

      {state.formError ? (
        <p role="alert" className="text-sm font-medium text-red-700">
          {state.formError}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="min-h-11 self-start rounded-lg bg-accent px-5 font-semibold text-white hover:bg-accent-dark focus:outline-none focus:ring-2 focus:ring-accent/40 disabled:opacity-60"
      >
        {pending ? "Adding..." : "Add card"}
      </button>
    </form>
  );
}
