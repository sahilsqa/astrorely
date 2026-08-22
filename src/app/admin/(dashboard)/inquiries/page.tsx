"use client";

import { useEffect, useState } from "react";

interface Inquiry {
  id: string;
  name: string;
  phone: string;
  astrologerName?: string;
  serviceName: string;
  locale: string;
  createdAt: string;
}

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/contact")
      .then((res) => res.json())
      .then((payload) => {
        if (Array.isArray(payload)) setInquiries(payload);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold">Inquiries</h2>
          <p className="text-sm text-slate-400">All contact form submissions with name, phone, and service.</p>
        </div>
        <a
          href="/api/admin/inquiries/export"
          className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-amber-400"
        >
          Export CSV
        </a>
      </div>

      {loading ? (
        <p className="text-slate-400">Loading inquiries…</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/50">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-slate-900 text-slate-400">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">WhatsApp / Phone</th>
                <th className="p-3">Astrologer</th>
                <th className="p-3">Service</th>
                <th className="p-3">Locale</th>
                <th className="p-3">Submitted</th>
              </tr>
            </thead>
            <tbody>
              {inquiries.map((inquiry) => (
                <tr key={inquiry.id} className="border-t border-slate-800">
                  <td className="p-3">{inquiry.name}</td>
                  <td className="p-3">{inquiry.phone}</td>
                  <td className="p-3">{inquiry.astrologerName || "—"}</td>
                  <td className="p-3">{inquiry.serviceName}</td>
                  <td className="p-3">{inquiry.locale}</td>
                  <td className="p-3">{new Date(inquiry.createdAt).toLocaleString()}</td>
                </tr>
              ))}
              {inquiries.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500">
                    No inquiries yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
