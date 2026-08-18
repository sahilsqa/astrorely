"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { formatInr } from "@/lib/format";
import { siteConfig } from "@/lib/site-config";

export interface PaymentServiceOption {
  id: string;
  nameEn: string;
  nameHi: string;
  priceInr: number;
}

interface PaymentModalProps {
  locale: "en" | "hi";
  services: PaymentServiceOption[];
  upiQrUrl: string;
  triggerLabel?: string;
}

export function PaymentSection({
  locale,
  services,
  upiQrUrl,
  triggerLabel,
}: PaymentModalProps) {
  const isHi = locale === "hi";
  const [selectedId, setSelectedId] = useState(services[0]?.id ?? "");
  const [open, setOpen] = useState(false);

  const selected = useMemo(
    () => services.find((service) => service.id === selectedId) ?? services[0],
    [selectedId, services]
  );

  if (!services.length) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center justify-center gap-2 rounded-full border border-gold-500/40 bg-gold-500/10 px-6 py-3 text-sm font-medium tracking-wide text-gold-400 transition-all hover:border-gold-400 hover:bg-gold-500/20"
      >
        {triggerLabel ?? (isHi ? "भुगतान करें" : "Make Payment")}
      </button>

      {open && selected && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4">
          <div className="glass-panel max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-semibold text-cream">
                  {isHi ? "UPI भुगतान" : "UPI Payment"}
                </h3>
                <p className="mt-1 text-sm text-cream-muted">
                  {isHi
                    ? "सेवा चुनें और QR कोड से भुगतान करें।"
                    : "Select a service and pay using the QR code."}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-cream-muted hover:text-cream"
                aria-label={isHi ? "बंद करें" : "Close"}
              >
                ✕
              </button>
            </div>

            <label className="mt-6 block space-y-2">
              <span className="text-sm text-cream-muted">
                {isHi ? "सेवा" : "Service"}
              </span>
              <select
                value={selectedId}
                onChange={(e) => setSelectedId(e.target.value)}
                className="form-input w-full rounded-lg border border-gold-500/20 px-4 py-3 text-sm text-cream outline-none focus:border-gold-500/50"
              >
                {services.map((service) => (
                  <option key={service.id} value={service.id}>
                    {isHi ? service.nameHi : service.nameEn}
                  </option>
                ))}
              </select>
            </label>

            <div className="mt-6 text-center">
              <p className="text-sm text-cream-muted">
                {isHi ? "देय राशि" : "Amount due"}
              </p>
              <p className="mt-1 font-display text-3xl font-semibold text-gold-400">
                {formatInr(selected.priceInr)}
              </p>
              <div className="mx-auto mt-4 flex h-64 w-44 items-center justify-center rounded-xl bg-white p-2">
                <Image
                  src={upiQrUrl}
                  alt={isHi ? "UPI QR कोड" : "UPI QR code"}
                  width={176}
                  height={240}
                  className="h-full w-full object-contain"
                />
              </div>
              <p className="mt-3 text-sm text-cream">{siteConfig.upiId}</p>
              <p className="mt-1 text-xs text-cream-muted">
                {isHi ? "PhonePe / UPI ID" : "PhonePe / UPI ID"}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
