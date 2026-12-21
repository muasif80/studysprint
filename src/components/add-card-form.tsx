"use client";

import { useActionState } from "react";
import type { CardFormState } from "@/app/actions";

type Props = {
  action: (previous: CardFormState, formData: FormData) => Promise<CardFormState>;
};

const initialState: CardFormState = {};

export function AddCardForm({ action }: Props) {
  const [state, formAction, pending] = useActionState(action, initialState);
  const frontError = state.errors?.front;
  const backError = state.errors?.back;
  const keepValues = Boolean(state.errors || state.formError);

  return (
    // React resets this uncontrolled form after each action; defaultValue restores values on error.
    <form action={formAction} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="card-front" className="text-sm font-medium text-ink">
          Front (question)
        </label>
        <input
          id="card-front"
          name="front"
          type="text"
          autoComplete="off"
          defaultValue={keepValues ? state.values?.front : ""}
          placeholder="hola"
          aria-invalid={frontError ? true : undefined}
          aria-describedby={frontError ? "card-front-error" : undefined}
          className="field"
        />
        {frontError ? (
          <p id="card-front-error" role="alert" className="text-sm font-medium text-rule">
            {frontError}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="card-back" className="text-sm font-medium text-ink">
          Back (answer)
        </label>
        <input
          id="card-back"
          name="back"
          type="text"
          autoComplete="off"
          defaultValue={keepValues ? state.values?.back : ""}
          placeholder="hello"
          aria-invalid={backError ? true : undefined}
          aria-describedby={backError ? "card-back-error" : "card-back-hint"}
          className="field"
        />
        {backError ? (
          <p id="card-back-error" role="alert" className="text-sm font-medium text-rule">
            {backError}
          </p>
        ) : (
          <p id="card-back-hint" className="text-sm text-muted">
            Up to 200 characters on each side.
          </p>
        )}
      </div>

      {state.formError ? (
        <p role="alert" className="text-sm font-medium text-rule">
          {state.formError}
        </p>
      ) : null}

      <button type="submit" disabled={pending} className="btn btn-primary self-start">
        {pending ? "Adding..." : "Add card"}
      </button>
    </form>
  );
}
