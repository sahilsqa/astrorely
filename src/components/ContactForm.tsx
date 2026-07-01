"use client";

import { useState } from "react";
import { topicOptions } from "@/lib/content";
import type { Locale } from "@/lib/site-config";

interface ContactFormProps {
  locale: Locale;
}

const labels: Record<
  Locale,
  {
    name: string;
    phone: string;
    email: string;
    birthDate: string;
    birthTime: string;
    birthPlace: string;
    topic: string;
    callback: string;
    message: string;
    submit: string;
    sending: string;
    success: string;
    error: string;
    birthTimeHint: string;
    selectTopic: string;
  }
> = {
  en: {
    name: "Full Name",
    phone: "Phone Number",
    email: "Email (optional)",
    birthDate: "Birth Date (optional)",
    birthTime: "Birth Time (optional)",
    birthPlace: "Birth Place (optional)",
    topic: "Topic",
    callback: "Preferred Callback Time (optional)",
    message: "Your Question",
    submit: "Send Message",
    sending: "Sending…",
    success: "Thank you! We'll reply within 24 hours.",
    error: "Something went wrong. Please call or WhatsApp us directly.",
    birthTimeHint: "Approximate is fine if unknown",
    selectTopic: "Select a topic",
  },
  hi: {
    name: "पूरा नाम",
    phone: "फ़ोन नंबर",
    email: "ईमेल (वैकल्पिक)",
    birthDate: "जन्म तिथि (वैकल्पिक)",
    birthTime: "जन्म समय (वैकल्पिक)",
    birthPlace: "जन्म स्थान (वैकल्पिक)",
    topic: "विषय",
    callback: "पसंदीदा कॉल-back समय (वैकल्पिक)",
    message: "आपका प्रश्न",
    submit: "संदेश भेजें",
    sending: "भेजा जा रहा है…",
    success: "धन्यवाद! 24 घंटे के भीतर उत्तर मिलेगा।",
    error: "कुछ गलत हुआ। कृपया सीधे कॉल या WhatsApp करें।",
    birthTimeHint: "अज्ञात हो तो अनुमानित समय लिखें",
    selectTopic: "विषय चुनें",
  },
};

export function ContactForm({ locale }: ContactFormProps) {
  const t = labels[locale];
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    const form = e.currentTarget;
    const honeypot = (form.elements.namedItem("website") as HTMLInputElement)?.value;
    if (honeypot) {
      setStatus("success");
      return;
    }

    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, locale }),
      });

      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const inputClass =
    "w-full rounded-lg border border-gold-500/20 bg-cosmic-900/60 px-4 py-3 text-sm text-cream placeholder:text-cream-muted/50 outline-none transition-colors focus:border-gold-500/50 focus:ring-1 focus:ring-gold-500/30";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="absolute -left-[9999px]"
        aria-hidden
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={t.name} required>
          <input name="name" required className={inputClass} />
        </Field>
        <Field label={t.phone} required>
          <input name="phone" type="tel" required className={inputClass} />
        </Field>
      </div>

      <Field label={t.email}>
        <input name="email" type="email" className={inputClass} />
      </Field>

      <div className="grid gap-5 sm:grid-cols-3">
        <Field label={t.birthDate}>
          <input name="birthDate" type="date" className={inputClass} />
        </Field>
        <Field label={t.birthTime} hint={t.birthTimeHint}>
          <input name="birthTime" type="time" className={inputClass} />
        </Field>
        <Field label={t.birthPlace}>
          <input name="birthPlace" className={inputClass} placeholder="City, State" />
        </Field>
      </div>

      <Field label={t.topic} required>
        <select name="topic" required defaultValue="" className={inputClass}>
          <option value="" disabled>
            {t.selectTopic}
          </option>
          {topicOptions[locale].map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </Field>

      <Field label={t.callback}>
        <input name="callbackTime" className={inputClass} />
      </Field>

      <Field label={t.message} required>
        <textarea
          name="message"
          required
          rows={4}
          className={`${inputClass} resize-y`}
        />
      </Field>

      <button
        type="submit"
        disabled={status === "loading" || status === "success"}
        className="w-full rounded-full bg-gradient-to-r from-gold-600 to-gold-500 py-3.5 text-sm font-semibold text-cosmic-950 transition-all hover:brightness-110 disabled:opacity-60 sm:w-auto sm:px-10"
      >
        {status === "loading" ? t.sending : t.submit}
      </button>

      {status === "success" && (
        <p className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
          {t.success}
        </p>
      )}
      {status === "error" && (
        <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {t.error}
        </p>
      )}
    </form>
  );
}

function Field({
  label,
  required,
  hint,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm text-cream-muted">
        {label}
        {required && <span className="text-gold-500"> *</span>}
      </span>
      {hint && <span className="block text-xs text-cream-muted/60">{hint}</span>}
      {children}
    </label>
  );
}
