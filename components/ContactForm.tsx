"use client";

import { useState, type FormEvent } from "react";
import { Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

type Status = "idle" | "sending" | "success" | "error";

const inputClass =
  "rounded-sm border border-ink-3/60 bg-ink/40 px-4 py-2.5 text-sm text-foam placeholder:text-mist/30 transition-colors focus:border-gold/60";
const labelClass = "font-mono text-[0.65rem] uppercase tracking-wide text-mist/50";

export function ContactForm() {
  const { t } = useLanguage();
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          // honeypot — real visitors never see or fill this field
          company: data.get("company"),
        }),
      });

      if (!res.ok) throw new Error("Request failed");

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex items-center gap-2 rounded-sm border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-gold">
        <CheckCircle2 className="h-4 w-4 shrink-0" />
        {t.ui.contactFormSuccess}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {/* Honeypot: hidden from sighted and screen-reader users alike, but
          still present in the DOM for simple bots to auto-fill. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-company">Company</label>
        <input
          id="contact-company"
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-name" className={labelClass}>
          {t.ui.contactFormName}
        </label>
        <input
          id="contact-name"
          type="text"
          name="name"
          required
          minLength={2}
          maxLength={100}
          className={inputClass}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-email" className={labelClass}>
          {t.ui.contactFormEmail}
        </label>
        <input
          id="contact-email"
          type="email"
          name="email"
          required
          maxLength={200}
          className={inputClass}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-message" className={labelClass}>
          {t.ui.contactFormMessage}
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          minLength={10}
          maxLength={5000}
          rows={4}
          className={`${inputClass} resize-none`}
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex items-center justify-center gap-2 rounded-sm bg-gold px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-deepink transition-colors hover:bg-gold-bright disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "sending" ? (
          <>
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
            {t.ui.contactFormSending}
          </>
        ) : (
          <>
            <Send className="h-3.5 w-3.5" />
            {t.ui.contactFormSubmit}
          </>
        )}
      </button>

      {status === "error" && (
        <div className="flex items-center gap-2 text-xs text-seal-bright">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          {t.ui.contactFormError}
        </div>
      )}
    </form>
  );
}
