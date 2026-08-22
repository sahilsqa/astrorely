"use client";

import { useEffect, useState } from "react";

interface SiteSettings {
  phone: string;
  phoneDisplay: string;
  whatsapp: string;
  email: string;
  defaultCalendlyUrl: string;
  upiQrUrl: string;
  taglineEn: string;
  taglineHi: string;
  responseTimeHours: number;
}

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((res) => res.json())
      .then((payload) => {
        if (payload && typeof payload.phone === "string") setSettings(payload);
      });
  }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    setMessage("");

    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });

    setSaving(false);
    setMessage(res.ok ? "Settings saved." : "Failed to save settings.");
  }

  async function uploadQr(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/admin/upload-qr", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    if (res.ok && settings) {
      setSettings({ ...settings, upiQrUrl: data.url });
      setMessage("QR code uploaded.");
    } else {
      setMessage("QR upload failed.");
    }
    setUploading(false);
  }

  if (!settings) {
    return <p className="text-slate-400">Loading settings…</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Site Settings</h2>
        <p className="text-sm text-slate-400">Contact details, default Calendly link, and payment QR.</p>
      </div>

      <form onSubmit={save} className="space-y-5 rounded-xl border border-slate-800 bg-slate-900/50 p-5">
        <Field label="Phone (tel link)" value={settings.phone} onChange={(v) => setSettings({ ...settings, phone: v })} />
        <Field label="Phone display" value={settings.phoneDisplay} onChange={(v) => setSettings({ ...settings, phoneDisplay: v })} />
        <Field label="WhatsApp number (digits only, no +)" value={settings.whatsapp} onChange={(v) => setSettings({ ...settings, whatsapp: v })} />
        <Field label="Email" value={settings.email} onChange={(v) => setSettings({ ...settings, email: v })} />
        <Field label="Default Calendly URL" value={settings.defaultCalendlyUrl} onChange={(v) => setSettings({ ...settings, defaultCalendlyUrl: v })} />
        <Field label="Tagline (EN)" value={settings.taglineEn} onChange={(v) => setSettings({ ...settings, taglineEn: v })} />
        <Field label="Tagline (HI)" value={settings.taglineHi} onChange={(v) => setSettings({ ...settings, taglineHi: v })} />
        <Field label="Response time (hours)" value={String(settings.responseTimeHours)} onChange={(v) => setSettings({ ...settings, responseTimeHours: Number(v) || 24 })} />

        <div className="space-y-2">
          <label className="block text-sm text-slate-300">UPI QR image URL</label>
          <input
            value={settings.upiQrUrl}
            onChange={(e) => setSettings({ ...settings, upiQrUrl: e.target.value })}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
          />
          <div className="flex flex-wrap items-center gap-4">
            <input type="file" accept="image/*" onChange={uploadQr} disabled={uploading} />
            {settings.upiQrUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={settings.upiQrUrl} alt="Payment QR preview" className="h-24 w-24 rounded border border-slate-700 bg-white object-contain p-1" />
            )}
          </div>
        </div>

        <button type="submit" disabled={saving} className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-amber-400 disabled:opacity-60">
          {saving ? "Saving…" : "Save settings"}
        </button>
        {message && <p className="text-sm text-amber-300">{message}</p>}
      </form>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block space-y-2">
      <span className="text-sm text-slate-300">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
      />
    </label>
  );
}
