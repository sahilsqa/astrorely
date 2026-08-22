"use client";

import { useEffect, useState } from "react";

interface ServiceRow {
  id: string;
  nameEn: string;
  nameHi: string;
  priceInr: number;
  active: boolean;
  category: { titleEn: string };
}

export default function AdminServicesPage() {
  const [services, setServices] = useState<ServiceRow[]>([]);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/admin/services")
      .then((res) => res.json())
      .then((payload) => {
        if (Array.isArray(payload)) setServices(payload);
        else setMessage(payload?.error || "Failed to load services.");
      });
  }, []);

  function updateService(id: string, patch: Partial<ServiceRow>) {
    setServices((current) =>
      current.map((service) => (service.id === id ? { ...service, ...patch } : service))
    );
  }

  async function save() {
    setSaving(true);
    setMessage("");
    const res = await fetch("/api/admin/services", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ services }),
    });
    setSaving(false);
    setMessage(res.ok ? "Services updated." : "Failed to save services.");
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold">Services & Pricing</h2>
          <p className="text-sm text-slate-400">Edit service names, prices, and visibility.</p>
        </div>
        <button
          onClick={save}
          disabled={saving}
          className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-amber-400 disabled:opacity-60"
        >
          {saving ? "Saving…" : "Save changes"}
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/50">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-slate-900 text-slate-400">
            <tr>
              <th className="p-3">Category</th>
              <th className="p-3">Name (EN)</th>
              <th className="p-3">Name (HI)</th>
              <th className="p-3">Price (INR)</th>
              <th className="p-3">Active</th>
            </tr>
          </thead>
          <tbody>
            {services.map((service) => (
              <tr key={service.id} className="border-t border-slate-800">
                <td className="p-3 text-slate-400">{service.category.titleEn}</td>
                <td className="p-3">
                  <input
                    value={service.nameEn}
                    onChange={(e) => updateService(service.id, { nameEn: e.target.value })}
                    className="w-full rounded border border-slate-700 bg-slate-950 px-2 py-1"
                  />
                </td>
                <td className="p-3">
                  <input
                    value={service.nameHi}
                    onChange={(e) => updateService(service.id, { nameHi: e.target.value })}
                    className="w-full rounded border border-slate-700 bg-slate-950 px-2 py-1"
                  />
                </td>
                <td className="p-3">
                  <input
                    type="number"
                    value={service.priceInr}
                    onChange={(e) => updateService(service.id, { priceInr: Number(e.target.value) })}
                    className="w-28 rounded border border-slate-700 bg-slate-950 px-2 py-1"
                  />
                </td>
                <td className="p-3">
                  <input
                    type="checkbox"
                    checked={service.active}
                    onChange={(e) => updateService(service.id, { active: e.target.checked })}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {message && <p className="text-sm text-amber-300">{message}</p>}
    </div>
  );
}
