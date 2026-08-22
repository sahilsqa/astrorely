"use client";

import { useMemo, useState } from "react";
import { CalendlyButton } from "@/components/CalendlyButton";
import { PractitionerChips } from "@/components/PractitionerChips";
import { ServiceIcon } from "@/components/ServiceIcon";
import { parsePractitioners, practitionerToSlug } from "@/lib/content";
import { formatInr } from "@/lib/format";
import type { Locale } from "@/lib/site-config";

export type CatalogAstrologer = {
  slug: string;
  nameEn: string;
  nameHi: string;
};

export type CatalogService = {
  id: string;
  nameEn: string;
  nameHi: string;
  descEn: string;
  descHi: string;
  priceInr: number;
  practitioners: string;
};

export type CatalogCategory = {
  id: string;
  icon: string;
  titleEn: string;
  titleHi: string;
  subtitleEn: string;
  subtitleHi: string;
  practitioners: string;
  services: CatalogService[];
};

export function ServicesCatalog({
  locale,
  categories,
  astrologers,
  calendlyUrl,
}: {
  locale: Locale;
  categories: CatalogCategory[];
  astrologers: CatalogAstrologer[];
  calendlyUrl: string;
}) {
  const isHi = locale === "hi";
  const [selected, setSelected] = useState("all");

  const filtered = useMemo(() => {
    if (selected === "all") return categories;

    return categories
      .map((category) => ({
        ...category,
        services: category.services.filter((service) => {
          const who = service.practitioners || category.practitioners;
          return parsePractitioners(who)
            .map(practitionerToSlug)
            .includes(selected);
        }),
      }))
      .filter((category) => category.services.length > 0);
  }, [categories, selected]);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <FilterChip
          active={selected === "all"}
          onClick={() => setSelected("all")}
          label={isHi ? "सभी सेवाएँ" : "All services"}
        />
        {astrologers.map((astrologer) => (
          <FilterChip
            key={astrologer.slug}
            active={selected === astrologer.slug}
            onClick={() => setSelected(astrologer.slug)}
            label={isHi ? astrologer.nameHi : astrologer.nameEn}
          />
        ))}
      </div>

      <nav className="mt-6 flex flex-wrap gap-3 text-sm" aria-label={isHi ? "सेवा श्रेणियाँ" : "Service categories"}>
        {filtered.map((category) => (
          <a
            key={category.id}
            href={`#${category.id}`}
            className="text-gold-400 hover:underline"
          >
            {isHi ? category.titleHi : category.titleEn}
          </a>
        ))}
      </nav>

      <div className="mt-12 space-y-16">
        {filtered.map((cat, index) => (
          <section key={cat.id} id={cat.id}>
            <div className="flex items-start gap-4">
              <span className="font-display text-3xl font-bold text-gold-500/25">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <div className="flex items-center gap-3">
                  <ServiceIcon type={cat.icon} />
                  <h2 className="font-display text-2xl font-semibold text-cream">
                    {isHi ? cat.titleHi : cat.titleEn}
                  </h2>
                </div>
                <p className="text-subheading mt-1 text-sm">
                  {isHi ? cat.subtitleHi : cat.subtitleEn}
                </p>
                <PractitionerChips
                  value={cat.practitioners}
                  locale={locale}
                />
              </div>
            </div>

            <div className="mt-8 space-y-4">
              {cat.services.map((item) => (
                <div key={item.id} className="glass-panel rounded-xl p-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-lg font-medium text-cream">
                        {isHi ? item.nameHi : item.nameEn}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-cream-muted">
                        {isHi ? item.descHi : item.descEn}
                      </p>
                      <PractitionerChips
                        value={item.practitioners || cat.practitioners}
                        locale={locale}
                      />
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-3">
                      <p className="font-display text-xl font-semibold text-gold-400">
                        {formatInr(item.priceInr)}
                      </p>
                      <CalendlyButton
                        url={calendlyUrl}
                        label={isHi ? "बुक करें" : "Book"}
                        variant="secondary"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
        active
          ? "border-gold-400 bg-gold-500/15 text-gold-400"
          : "border-gold-500/20 text-cream-muted hover:border-gold-400 hover:text-gold-400"
      }`}
    >
      {label}
    </button>
  );
}
