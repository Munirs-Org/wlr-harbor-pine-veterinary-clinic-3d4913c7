"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

type Status = "idle" | "pending" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const subject =
      params.get("subject") ||
      params.get("item") ||
      params.get("service") ||
      params.get("model") ||
      params.get("order");
    if (subject) {
      setValues((v) => ({
        ...v,
        message: v.message
          ? v.message
          : `I have a question about: ${subject}`,
      }));
    }
  }, []);

  function update(field: keyof typeof values, val: string) {
    setValues((v) => ({ ...v, [field]: val }));
    setErrors((e) => {
      if (!e[field]) return e;
      const next = { ...e };
      delete next[field];
      return next;
    });
  }

  function validate() {
    const next: Record<string, string> = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!values.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!values.message.trim()) {
      next.message = "Please tell us how we can help.";
    }
    return next;
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) {
      const firstInvalid = formRef.current?.querySelector<HTMLElement>(
        "[aria-invalid='true']"
      );
      firstInvalid?.focus();
      return;
    }
    setStatus("pending");
    try {
      await new Promise((resolve) => setTimeout(resolve, 600));
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const fieldClass =
    "w-full rounded-lg border border-[#dcd6ca] bg-white px-4 py-3 text-base text-[#1a1917] placeholder:text-[#8a8578] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#e8e3d9]";

  return (
    <section
      id="general-inquiry"
      aria-labelledby="general-inquiry-heading"
      className="w-full bg-[#e8e3d9] py-[clamp(80px,7.5vw,140px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-5xl rounded-xl border border-[#dcd6ca] bg-[#faf8f4] p-6 sm:p-10 lg:p-14">
          <h2
            id="general-inquiry-heading"
            className="text-balance text-3xl font-semibold tracking-tight text-[#1a1917]"
          >
            Send a non-urgent question
          </h2>
          <p className="mt-3 max-w-2xl text-base font-normal leading-relaxed text-[#1a1917]">
            Ask about clinic services or planning a visit. Do not use this form
            if your pet needs urgent care.
          </p>

          <Link
            href="/urgent-care"
            className="mt-6 inline-flex items-center gap-2 text-base font-medium text-[#9a3412] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4]"
          >
            View Urgent Care Information
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          {status === "success" ? (
            <div
              role="status"
              aria-live="polite"
              className="mt-8 flex items-start gap-3 rounded-lg border border-[#dcd6ca] bg-[#f2efe8] p-6"
            >
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-[#9a3412]"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="font-medium text-[#1a1917]">
                  Thank you, {values.name.trim() || "friend"}.
                </p>
                <p className="mt-1 text-base leading-relaxed text-[#1a1917]">
                  Your question has been received. A member of our team will
                  follow up with you about your message.
                </p>
              </div>
            </div>
          ) : (
            <form
              ref={formRef}
              onSubmit={onSubmit}
              noValidate
              className="mt-8"
            >
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                <div className="min-w-0">
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-sm font-medium text-[#1a1917]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => update("name", e.target.value)}
                    aria-invalid={errors.name ? "true" : undefined}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className={fieldClass}
                  />
                  {errors.name ? (
                    <p
                      id="contact-name-error"
                      className="mt-1.5 text-sm text-[#9a3412]"
                    >
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-sm font-medium text-[#1a1917]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => update("email", e.target.value)}
                    aria-invalid={errors.email ? "true" : undefined}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className={fieldClass}
                  />
                  {errors.email ? (
                    <p
                      id="contact-email-error"
                      className="mt-1.5 text-sm text-[#9a3412]"
                    >
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="contact-phone"
                    className="mb-1.5 block text-sm font-medium text-[#1a1917]"
                  >
                    Phone (optional)
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    className={fieldClass}
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-sm font-medium text-[#1a1917]"
                >
                  How can we help?
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  value={values.message}
                  onChange={(e) => update("message", e.target.value)}
                  aria-invalid={errors.message ? "true" : undefined}
                  aria-describedby={
                    errors.message ? "contact-message-error" : undefined
                  }
                  className={`${fieldClass} resize-y`}
                />
                {errors.message ? (
                  <p
                    id="contact-message-error"
                    className="mt-1.5 text-sm text-[#9a3412]"
                  >
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  disabled={status === "pending"}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#9a3412] px-6 py-3 text-base font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "pending" ? "Sending..." : "Send Question"}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <p aria-live="polite" className="text-sm text-[#1a1917]">
                  {status === "pending"
                    ? "Sending your question, please wait."
                    : status === "error"
                      ? "Something went wrong. Please try again."
                      : "For urgent concerns, please call the clinic directly."}
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
