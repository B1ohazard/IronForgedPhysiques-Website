"use client";

import { useRef, useState } from "react";
import { applicationSections } from "../../lib/application";

const fieldClass = "w-full rounded-lg border border-zinc-600 bg-zinc-900 px-4 py-3 text-zinc-100 placeholder:text-zinc-400";
const submitError = "We couldn’t confirm your submission. Your answers are still here. Please try again.";

function FormField({ field }) {
  const { name, label, type = "text", required, autoComplete, inputMode, maxLength, options, multiline } = field;
  const props = { id: name, name, required, maxLength, className: fieldClass };

  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-zinc-200">
        {label}
        {required && <span aria-hidden="true" className="ml-1 text-red-400">*</span>}
      </label>
      {options ? (
        <select {...props} defaultValue="">
          <option value="">Select an option</option>
          {options.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
      ) : multiline ? (
        <textarea {...props} rows={3} className={`${fieldClass} resize-y`} />
      ) : (
        <input {...props} type={type} autoComplete={autoComplete} inputMode={inputMode} />
      )}
    </div>
  );
}

export default function ApplyForm() {
  const request = useRef(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting) return;

    const form = event.currentTarget;
    const body = JSON.stringify(Object.fromEntries(new FormData(form)));
    if (request.current?.body !== body) {
      request.current = { body, id: crypto.randomUUID() };
    }

    setIsSubmitting(true);
    setFeedback(null);

    try {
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
      setFeedback({ text: "Application submitted successfully." });
      form.reset();
    } catch {
      setFeedback({ error: true, text: submitError });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <p className="text-sm text-zinc-400">Fields marked with an asterisk are required.</p>
      {applicationSections.map(({ title, fields }) => (
        <fieldset key={title} disabled={isSubmitting} className="min-w-0 border-t border-zinc-800 pt-4">
          <legend className="pr-3 text-lg font-semibold text-zinc-100">{title}</legend>
          <div className="grid gap-5 sm:grid-cols-2">
            {fields.map((field) => <FormField key={field.name} field={field} />)}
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
