"use client";

import { useActionState } from "react";
import { signInAction, type LoginState } from "../actions";

const initial: LoginState = { message: "" };

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState(signInAction, initial);

  return (
    <form action={action} className="mt-5 space-y-4">
      <input type="hidden" name="next" value={next} />
      <div>
        <label htmlFor="email" className="field-label">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          required
          autoFocus
          className="field-input"
        />
      </div>
      <div>
        <label htmlFor="password" className="field-label">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="field-input"
        />
      </div>
      <p role="alert" className="min-h-5 text-[0.8125rem] font-medium text-brand">
        {state.message}
      </p>
      <button
        type="submit"
        disabled={pending}
        className="h-10 w-full rounded-[2px] bg-ink text-sm font-semibold text-white hover:bg-black disabled:opacity-60"
      >
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
