"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, LoaderCircle } from "lucide-react";
import { contactSchema, MESSAGE_MAX, type ContactField, type ContactInput } from "@/lib/contact-schema";
import { sendContact } from "@/lib/send-contact";
import { cn } from "@/lib/utils";

const empty: ContactInput = { name: "", email: "", message: "" };

function validateField(field: ContactField, values: ContactInput) {
  const result = contactSchema.shape[field].safeParse(values[field]);
  return result.success ? undefined : result.error.issues[0]?.message;
}

export function ContactForm() {
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; message: string } | null>(null);

  // When the form was first shown — used by the time trap.
  const startedAt = useRef<number | null>(null);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const shownErrors = errors;

  const onChange = (field: ContactField) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...values, [field]: e.target.value };
    setValues(next);
    if (touched[field]) setErrors((prev) => ({ ...prev, [field]: validateField(field, next) }));
  };

  const onBlur = (field: ContactField) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, values) }));
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next: Partial<Record<ContactField, string>> = {};
    (Object.keys(empty) as ContactField[]).forEach((f) => (next[f] = validateField(f, values)));
    setErrors(next);
    setTouched({ name: true, email: true, message: true });
    const first = (Object.keys(next) as ContactField[]).find((f) => next[f]);
    if (first) {
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    const honeypot = String(new FormData(e.currentTarget).get("website") ?? "");
    setPending(true);
    setResult(null);
    const res = await sendContact(contactSchema.parse(values), { honeypot, startedAt: startedAt.current });
    setPending(false);
    setResult(res);
  };

  if (result?.ok) {
    return (
      <div role="status" className="flex min-h-[22rem] flex-col items-start justify-center rounded-2xl border border-line bg-bg-elevated p-8">
        <span className="flex size-10 items-center justify-center rounded-full bg-accent-soft text-accent">
          <Check aria-hidden className="size-5" />
        </span>
        <p className="mt-6 font-serif text-3xl text-fg">Message sent.</p>
        <p className="mt-2 max-w-sm text-fg-muted">{result.message}</p>
        <button
          type="button"
          onClick={() => {
            startedAt.current = Date.now();
            setResult(null);
            setValues(empty);
            setTouched({});
            setErrors({});
          }}
          className="mt-8 text-sm font-medium text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent"
        >
          Send another message
        </button>
      </div>
    );
  }

  const formError = result && !result.ok ? result.message : null;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6" aria-describedby={formError ? "contact-form-error" : undefined}>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Name" error={shownErrors.name}>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={onChange("name")}
            onBlur={onBlur("name")}
            aria-invalid={!!shownErrors.name}
            aria-describedby={shownErrors.name ? "contact-name-error" : undefined}
            className={inputClass(!!shownErrors.name)}
          />
        </Field>
        <Field id="email" label="Email" error={shownErrors.email}>
          <input
            id="contact-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={values.email}
            onChange={onChange("email")}
            onBlur={onBlur("email")}
            aria-invalid={!!shownErrors.email}
            aria-describedby={shownErrors.email ? "contact-email-error" : undefined}
            className={inputClass(!!shownErrors.email)}
          />
        </Field>
      </div>

      <Field
        id="message"
        label="Message"
        error={shownErrors.message}
        hint={
          <span className={cn("tabular-nums", values.message.length > MESSAGE_MAX && "text-accent")}>
            {values.message.length.toLocaleString("en-US")} / {MESSAGE_MAX.toLocaleString("en-US")}
          </span>
        }
      >
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          value={values.message}
          onChange={onChange("message")}
          onBlur={onBlur("message")}
          placeholder="A few lines about your idea, role or project…"
          aria-invalid={!!shownErrors.message}
          aria-describedby={shownErrors.message ? "contact-message-error" : undefined}
          className={cn(inputClass(!!shownErrors.message), "h-auto resize-y py-3 leading-relaxed")}
        />
      </Field>

      {/* Spam protection: honeypot, hidden from humans and assistive tech. The time trap uses startedAt. */}
      <div aria-hidden className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <button
          type="submit"
          disabled={pending}
          className="group inline-flex h-11 items-center gap-2 rounded-full bg-fg px-6 text-[0.9375rem] font-medium text-bg transition-[transform,opacity] active:scale-[0.98] disabled:opacity-60"
        >
          {pending ? (
            <>
              Sending <LoaderCircle aria-hidden className="size-4 animate-spin" />
            </>
          ) : (
            <>
              Send message <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </>
          )}
        </button>
        <p aria-live="polite" id="contact-form-error" className={cn("text-sm", formError ? "text-accent" : "sr-only")}>
          {formError ?? (pending ? "Sending your message" : "")}
        </p>
      </div>
    </form>
  );
}

function inputClass(invalid: boolean) {
  return cn(
    "block h-12 w-full rounded-xl border bg-bg-elevated px-4 text-[0.9375rem] text-fg placeholder:text-fg-subtle transition-[border-color,box-shadow] duration-200 outline-none",
    "focus:border-fg focus:shadow-[0_0_0_4px_var(--bg-sunken)]",
    invalid ? "border-accent" : "border-line-strong hover:border-fg-subtle",
  );
}

function Field({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <label htmlFor={`contact-${id}`} className="text-sm font-medium text-fg">
          {label}
        </label>
        {hint ? <span className="meta">{hint}</span> : null}
      </div>
      {children}
      {error ? (
        <p id={`contact-${id}-error`} className="mt-2 text-sm text-accent">
          {error}
        </p>
      ) : null}
    </div>
  );
}
