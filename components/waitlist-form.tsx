"use client";

import { useId, useState, type FormEvent } from "react";
import { track, getUtmParams } from "@/lib/analytics";

// External form endpoint (Formspree-style: accepts a JSON POST, returns 2xx).
// Inlined at build time — the site is fully static, there is no backend here.
const ENDPOINT = process.env.NEXT_PUBLIC_WAITLIST_ENDPOINT;

type WaitlistFormProps = {
  source: "hero" | "final";
};

type Status = "idle" | "submitting" | "success" | "error";

export function WaitlistForm({ source }: WaitlistFormProps) {
  const inputId = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Enter a valid email address.");
      return;
    }
    if (!ENDPOINT) {
      setError("Signup is not available yet. Email hello@getknownby.com.");
      return;
    }

    setError(null);
    setStatus("submitting");
    track(source === "hero" ? "hero_waitlist_submit" : "final_waitlist_submit");

    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email: trimmed.toLowerCase(),
          source,
          ...getUtmParams(),
        }),
      });
      if (!response.ok) {
        throw new Error("Something went wrong. Please try again.");
      }
      setStatus("success");
      track("waitlist_success", { source });
    } catch (submitError) {
      setStatus("error");
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Something went wrong. Please try again.",
      );
      track("waitlist_error", { source });
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex items-center gap-3 rounded-sm border border-ember/40 bg-ember-wash px-4 py-3"
      >
        <span aria-hidden="true" className="font-display text-lg text-ember">
          ✓
        </span>
        <p className="text-sm font-medium text-ink">You are on the list.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="w-full">
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor={inputId} className="sr-only">
          Work email
        </label>
        <input
          id={inputId}
          type="email"
          name="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (error) setError(null);
          }}
          placeholder="you@company.com"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${inputId}-error` : undefined}
          className="w-full flex-1 rounded-sm border border-line-strong bg-card px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-ember"
        />
        <button
          type="submit"
          disabled={status === "submitting"}
          className="rounded-sm bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-ember disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? "Joining…" : "Get early access"}
        </button>
      </div>
      {error ? (
        <p id={`${inputId}-error`} className="mt-2 text-sm text-ember" role="alert">
          {error}
        </p>
      ) : (
        <p className="eyebrow mt-2 normal-case tracking-normal">
          Product updates only. No spam.
        </p>
      )}
    </form>
  );
}
