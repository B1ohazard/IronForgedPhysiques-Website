"use client";

import { useRef, useState } from "react";
import { applicationSections } from "../../lib/application";
import { applicationResponse } from "../../lib/coaching";

const fieldClass = "min-h-12 w-full rounded-md border border-zinc-600 bg-zinc-900 px-3 py-2.5 text-base text-zinc-100";
const submitError = "We couldn’t confirm your submission. Your answers are still here. Please try again.";

function FormField({ field, initialValue = "" }) {
  const { name, label, type = "text", required, autoComplete, maxLength, options, hint } = field;
  const props = {
    id: name,
    name,
    required,
    maxLength,
    className: fieldClass,
    defaultValue: initialValue,
    "aria-describedby": hint ? `${name}-hint` : undefined,
  };

  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-zinc-200">
        {label}
        {!required && <span className="ml-1 text-zinc-400">(optional)</span>}
      </label>
      {options ? (
        <select {...props}>
          <option value="">Select a coach</option>
          {options.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
        </select>
      ) : (
        <input {...props} type={type} autoComplete={autoComplete} />
      )}
      {hint && <p id={`${name}-hint`} className="mt-1.5 text-sm text-zinc-400">{hint}</p>}
    </div>
  );
}

export default function ApplyForm({ initialCoach }) {
  const request = useRef(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting) return;

    const form = event.currentTarget;
    const body = JSON.stringify(Object.fromEntries(new FormData(form)));
    setIsSubmitting(true);
    setFeedback(null);

    try {
      if (request.current?.body !== body) {
        const bytes = crypto.getRandomValues(new Uint8Array(16));
        const id = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
        request.current = { body, id };
      }

      const response = await fetch("/api/apply", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Application-Id": request.current.id,
        },
        body,
      });
      const result = await response.json().catch(() => null);

      if (!response.ok || result?.success !== true) {
        const text = typeof result?.error === "string" ? result.error : submitError;
        setFeedback({ error: true, text });
        return;
      }

      request.current = null;
      setFeedback({ text: `Application received. ${applicationResponse}` });
      form.reset();
    } catch {
      setFeedback({ error: true, text: submitError });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-7">
      {applicationSections.map(({ title, fields }) => (
        <fieldset key={title} disabled={isSubmitting} className="min-w-0 border-t border-zinc-800 pt-4">
          <legend className="pr-3 text-base font-semibold text-zinc-100">{title}</legend>
          <div className="grid gap-5 sm:grid-cols-2">
            {fields.map((field) => (
              <FormField key={field.name} field={field} initialValue={field.name === "coach" ? initialCoach : ""} />
            ))}
          </div>
        </fieldset>
      ))}
      <button
        type="submit"
        disabled={isSubmitting}
        className="button-primary w-full disabled:cursor-wait disabled:opacity-60 sm:w-auto"
      >
        {isSubmitting ? "Submitting…" : "Submit application"}
      </button>
      <div role="status" aria-atomic="true">
        {feedback && (
          <p className={feedback.error ? "text-sm text-red-300" : "text-sm text-emerald-300"}>
            {feedback.text}
          </p>
        )}
      </div>
    </form>
  );
}
