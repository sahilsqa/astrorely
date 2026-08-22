"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface DashboardData {
  inquiryCount: number;
  serviceCount: number;
  astrologerCount: number;
  recentInquiries: Array<{
    id: string;
    name: string;
    phone: string;
    serviceName: string;
    createdAt: string;
  }>;
}

export default function AdminDashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/admin/dashboard")
      .then(async (res) => {
        const payload = await res.json();
        if (!payload || !Array.isArray(payload.recentInquiries)) {
          setError(payload?.error || "Failed to load dashboard.");
          return;
        }
        setData(payload);
      })
      .catch(() => setError("Failed to load dashboard."));
  }, []);

  if (error) {
    return <p className="text-amber-300">{error}</p>;
  }

  if (!data) {
    return <p className="text-slate-400">Loading dashboard…</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Dashboard</h2>
        <p className="text-sm text-slate-400">Overview of inquiries and configuration.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total inquiries" value={data.inquiryCount} />
        <StatCard label="Active services" value={data.serviceCount} />
        <StatCard label="Active astrologers" value={data.astrologerCount} />
      </div>

      <section className="rounded-xl border border-slate-800 bg-slate-900/50 p-5">
        <div className="flex items-center justify-between">
          <h3 className="font-medium">Recent inquiries</h3>
          <Link href="/admin/inquiries" className="text-sm text-amber-400 hover:underline">
            View all
          </Link>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="text-slate-400">
              <tr>
                <th className="pb-2 pr-4">Name</th>
                <th className="pb-2 pr-4">Phone</th>
                <th className="pb-2 pr-4">Service</th>
                <th className="pb-2">Date</th>
              </tr>
            </thead>
            <tbody>
              {data.recentInquiries.map((inquiry) => (
                <tr key={inquiry.id} className="border-t border-slate-800">
                  <td className="py-3 pr-4">{inquiry.name}</td>
                  <td className="py-3 pr-4">{inquiry.phone}</td>
                  <td className="py-3 pr-4">{inquiry.serviceName}</td>
                  <td className="py-3">{new Date(inquiry.createdAt).toLocaleString()}</td>
                </tr>
              ))}
              {data.recentInquiries.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-6 text-slate-500">
                    No inquiries yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-5">
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-2 text-3xl font-semibold text-amber-300">{value}</p>
    </div>
  );
}
