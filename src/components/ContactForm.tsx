"use client";

import { useState } from "react";
import type { Locale } from "@/lib/site-config";

export interface ServiceOption {
  id: string;
  label: string;
}

export interface AstrologerOption {
  slug: string;
  label: string;
}

interface ContactFormProps {
  locale: Locale;
  services: ServiceOption[];
  astrologers: AstrologerOption[];
}

const labels: Record<
  Locale,
  {
    name: string;
    phone: string;
    service: string;
    astrologer: string;
    submit: string;
    sending: string;
    success: string;
    error: string;
    selectService: string;
    selectAstrologer: string;
  }
> = {
  en: {
    name: "Full Name",
    phone: "WhatsApp Number",
    service: "Service",
    astrologer: "Astrologer",
    submit: "Continue on WhatsApp",
    sending: "Submitting…",
    success: "Opening WhatsApp… If it didn't open, use the button below.",
    error: "Something went wrong. Please WhatsApp us directly.",
    selectService: "Select a service",
    selectAstrologer: "Select an astrologer",
  },
  hi: {
    name: "पूरा नाम",
    phone: "WhatsApp नंबर",
    service: "सेवा",
    astrologer: "ज्योतिषी",
    submit: "WhatsApp पर जारी रखें",
    sending: "भेजा जा रहा है…",
    success: "WhatsApp खोला जा रहा है… यदि न खुले, तो नीचे बटन दबाएँ।",
    error: "कुछ गलत हुआ। कृपया सीधे WhatsApp करें।",
    selectService: "सेवा चुनें",
    selectAstrologer: "ज्योतिषी चुनें",
  },
};

export function ContactForm({ locale, services, astrologers }: ContactFormProps) {
  const t = labels[locale];
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [whatsappUrl, setWhatsappUrl] = useState("");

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

      const result = await res.json();
      if (!res.ok) throw new Error("Failed");

      setWhatsappUrl(result.whatsappUrl);
      setStatus("success");
      form.reset();

      if (result.whatsappUrl) {
        window.open(result.whatsappUrl, "_blank", "noopener,noreferrer");
      }
    } catch {
      setStatus("error");
    }
  }

  const inputClass =
    "form-input w-full rounded-lg border border-gold-500/20 px-4 py-3 text-sm text-cream placeholder:text-cream-muted/50 outline-none transition-colors focus:border-gold-500/50 focus:ring-1 focus:ring-gold-500/30";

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

      <Field label={t.name} required>
        <input name="name" required className={inputClass} />
      </Field>

      <Field label={t.phone} required>
        <input name="phone" type="tel" required className={inputClass} />
      </Field>

      <Field label={t.astrologer} required>
        <select name="astrologerSlug" required defaultValue="" className={inputClass}>
          <option value="" disabled>
            {t.selectAstrologer}
          </option>
          {astrologers.map((astrologer) => (
            <option key={astrologer.slug} value={astrologer.slug}>
              {astrologer.label}
            </option>
          ))}
        </select>
      </Field>

      <Field label={t.service} required>
        <select name="serviceId" required defaultValue="" className={inputClass}>
          <option value="" disabled>
            {t.selectService}
          </option>
          {services.map((service) => (
            <option key={service.id} value={service.id}>
              {service.label}
            </option>
          ))}
        </select>
      </Field>

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-full bg-gradient-to-r from-gold-600 to-gold-500 py-3.5 text-sm font-semibold text-on-gold transition-all hover:brightness-110 disabled:opacity-60 sm:w-auto sm:px-10"
      >
        {status === "loading" ? t.sending : t.submit}
      </button>

      {status === "success" && (
        <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
          <p>{t.success}</p>
          {whatsappUrl && (
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block underline">
              {locale === "hi" ? "WhatsApp खोलें" : "Open WhatsApp"}
            </a>
          )}
        </div>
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
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm text-cream-muted">
        {label}
        {required && <span className="text-gold-500"> *</span>}
      </span>
      {children}
    </label>
  );
}
