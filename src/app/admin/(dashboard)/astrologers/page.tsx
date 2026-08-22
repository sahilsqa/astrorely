"use client";

import { useEffect, useState } from "react";

interface AstrologerRow {
  id: string;
  slug: string;
  nameEn: string;
  nameHi: string;
  titleEn: string;
  titleHi: string;
  photo: string;
  calendlyUrl: string;
  hoursEn: string;
  hoursHi: string;
  bioEn: string;
  bioHi: string;
  isTarot: boolean;
  sortOrder: number;
  active: boolean;
}

const emptyAstrologer: Omit<AstrologerRow, "id"> = {
  slug: "",
  nameEn: "",
  nameHi: "",
  titleEn: "",
  titleHi: "",
  photo: "/astrologer-placeholder.svg",
  calendlyUrl: "",
  hoursEn: "",
  hoursHi: "",
  bioEn: "",
  bioHi: "",
  isTarot: true,
  sortOrder: 0,
  active: true,
};

export default function AdminAstrologersPage() {
  const [astrologers, setAstrologers] = useState<AstrologerRow[]>([]);
  const [message, setMessage] = useState("");

  async function load() {
    try {
      const res = await fetch("/api/admin/astrologers");
      const payload = await res.json();
      if (!Array.isArray(payload)) {
        setMessage(payload?.error || "Failed to load astrologers.");
        setAstrologers([]);
        return;
      }
      setAstrologers(payload);
      if (payload.length === 0) {
        setMessage("No astrologers found. Refresh this page to load Naveen, Nishu, and Nitin.");
      }
    } catch {
      setMessage("Failed to load astrologers.");
      setAstrologers([]);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function save(astrologer: AstrologerRow) {
    const method = astrologer.id ? "PUT" : "POST";
    const res = await fetch("/api/admin/astrologers", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(astrologer),
    });
    setMessage(res.ok ? "Astrologer saved." : "Failed to save astrologer.");
    if (res.ok) load();
  }

  async function uploadPhoto(index: number, slug: string, file?: File) {
    if (!file) return;
    const formData = new FormData();
    formData.append("slug", slug);
    formData.append("file", file);
    const res = await fetch("/api/admin/upload-photo", {
      method: "POST",
      body: formData,
    });
    const result = await res.json();
    if (!res.ok) {
      setMessage(result.error || "Photo upload failed.");
      return;
    }
    update(setAstrologers, index, { photo: result.url });
    setMessage("Photo uploaded.");
  }

  async function remove(id: string) {
    if (!confirm("Delete this astrologer?")) return;
    const res = await fetch(`/api/admin/astrologers?id=${id}`, { method: "DELETE" });
    setMessage(res.ok ? "Astrologer deleted." : "Failed to delete.");
    if (res.ok) load();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold">Astrologers</h2>
          <p className="text-sm text-slate-400">Manage team profiles, photos, hours, and booking links.</p>
        </div>
        <button
          onClick={() =>
            setAstrologers((current) => [
              ...current,
              { id: "", ...emptyAstrologer, slug: `astro-${Date.now()}` },
            ])
          }
          className="rounded-lg border border-slate-700 px-4 py-2 text-sm hover:bg-slate-800"
        >
          Add astrologer
        </button>
      </div>

      <div className="space-y-4">
        {astrologers.map((astrologer, index) => (
          <div key={astrologer.id || `new-${index}`} className="rounded-xl border border-slate-800 bg-slate-900/50 p-5">
            <div className="grid gap-3 sm:grid-cols-2">
              <Input label="Slug" value={astrologer.slug} onChange={(v) => update(setAstrologers, index, { slug: v })} />
              <label className="block space-y-1">
                <span className="text-xs text-slate-400">Photo</span>
                {astrologer.photo ? (
                  <img
                    src={astrologer.photo}
                    alt={astrologer.nameEn || astrologer.slug}
                    className="h-24 w-24 rounded-lg object-cover object-top"
                  />
                ) : null}
                {astrologer.id ? (
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="block w-full text-xs text-slate-300"
                    onChange={(e) => uploadPhoto(index, astrologer.slug, e.target.files?.[0])}
                  />
                ) : (
                  <p className="text-xs text-slate-500">Save the astrologer first, then upload a photo.</p>
                )}
              </label>
              <Input label="Photo URL" value={astrologer.photo} onChange={(v) => update(setAstrologers, index, { photo: v })} className="sm:col-span-2" />
              <Input label="Name (EN)" value={astrologer.nameEn} onChange={(v) => update(setAstrologers, index, { nameEn: v })} />
              <Input label="Name (HI)" value={astrologer.nameHi} onChange={(v) => update(setAstrologers, index, { nameHi: v })} />
              <Input label="Title (EN)" value={astrologer.titleEn} onChange={(v) => update(setAstrologers, index, { titleEn: v })} />
              <Input label="Title (HI)" value={astrologer.titleHi} onChange={(v) => update(setAstrologers, index, { titleHi: v })} />
              <Input label="Calendly URL" value={astrologer.calendlyUrl} onChange={(v) => update(setAstrologers, index, { calendlyUrl: v })} className="sm:col-span-2" />
              <Input label="Hours (EN)" value={astrologer.hoursEn} onChange={(v) => update(setAstrologers, index, { hoursEn: v })} className="sm:col-span-2" />
              <Input label="Hours (HI)" value={astrologer.hoursHi} onChange={(v) => update(setAstrologers, index, { hoursHi: v })} className="sm:col-span-2" />
              <Input label="Bio (EN)" value={astrologer.bioEn} onChange={(v) => update(setAstrologers, index, { bioEn: v })} className="sm:col-span-2" />
              <Input label="Bio (HI)" value={astrologer.bioHi} onChange={(v) => update(setAstrologers, index, { bioHi: v })} className="sm:col-span-2" />
              <Input label="Sort order" value={String(astrologer.sortOrder)} onChange={(v) => update(setAstrologers, index, { sortOrder: Number(v) || 0 })} />
            </div>
            <div className="mt-3 flex flex-wrap gap-4 text-sm">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={astrologer.isTarot}
                  onChange={(e) => update(setAstrologers, index, { isTarot: e.target.checked })}
                />
                Tarot reader
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={astrologer.active}
                  onChange={(e) => update(setAstrologers, index, { active: e.target.checked })}
                />
                Active
              </label>
            </div>
            <div className="mt-4 flex gap-2">
              <button
                onClick={() => save(astrologer)}
                className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-amber-400"
              >
                Save
              </button>
              {astrologer.id && (
                <button
                  onClick={() => remove(astrologer.id)}
                  className="rounded-lg border border-red-800 px-4 py-2 text-sm text-red-300 hover:bg-red-950"
                >
                  Delete
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
      {message && <p className="text-sm text-amber-300">{message}</p>}
    </div>
  );
}

function update(
  setter: React.Dispatch<React.SetStateAction<AstrologerRow[]>>,
  index: number,
  patch: Partial<AstrologerRow>
) {
  setter((current) => current.map((row, i) => (i === index ? { ...row, ...patch } : row)));
}

function Input({
  label,
  value,
  onChange,
  className = "",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
}) {
  return (
    <label className={`block space-y-1 ${className}`}>
      <span className="text-xs text-slate-400">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
      />
    </label>
  );
}
