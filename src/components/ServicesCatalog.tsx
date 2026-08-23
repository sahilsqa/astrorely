"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AstrologerPhoto } from "@/components/AstrologerPhoto";
import { CalendlyButton } from "@/components/CalendlyButton";
import { PractitionerChips } from "@/components/PractitionerChips";
import { ServiceIcon } from "@/components/ServiceIcon";
import {
  hourSlots,
  isLeadAstrologer,
  parsePractitioners,
  practitionerToSlug,
} from "@/lib/content";
import { formatInr } from "@/lib/format";
import { localePath } from "@/lib/i18n";
import type { Locale } from "@/lib/site-config";

export type CatalogAstrologer = {
  slug: string;
  nameEn: string;
  nameHi: string;
  titleEn?: string;
  titleHi?: string;
  photo?: string;
  calendlyUrl?: string;
  hoursEn?: string;
  hoursHi?: string;
  bioEn?: string;
  bioHi?: string;
};

export type CatalogService = {
  id: string;
  slug?: string;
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
  whatsapp,
}: {
  locale: Locale;
  categories: CatalogCategory[];
  astrologers: CatalogAstrologer[];
  calendlyUrl: string;
  whatsapp?: string;
}) {
  const isHi = locale === "hi";
  const [selected, setSelected] = useState("all");

  const astrologerMap = useMemo(() => {
    return new Map(astrologers.map((astrologer) => [astrologer.slug, astrologer]));
  }, [astrologers]);

  const activeAstrologer = useMemo(() => {
    if (selected === "all") return null;
    return astrologerMap.get(selected) ?? null;
  }, [selected, astrologerMap]);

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

  const totalServicesCount = useMemo(() => {
    return filtered.reduce((acc, cat) => acc + cat.services.length, 0);
  }, [filtered]);

  return (
    <div>
      {/* Astrologer Filter Chips */}
      <div className="flex flex-wrap items-center gap-2">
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

      {/* Active Astrologer Highlight Banner */}
      {activeAstrologer ? (
        <div className="glass-panel mt-6 rounded-2xl p-6 transition-all">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              {activeAstrologer.photo ? (
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-gold-500/40 bg-cosmic-900">
                  <AstrologerPhoto
                    src={activeAstrologer.photo}
                    alt={isHi ? activeAstrologer.nameHi : activeAstrologer.nameEn}
                    width={64}
                    height={64}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              ) : null}
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-xl font-semibold text-cream sm:text-2xl">
                    {isHi ? activeAstrologer.nameHi : activeAstrologer.nameEn}
                  </h2>
                  {isLeadAstrologer(activeAstrologer.slug) ? (
                    <Link
                      href={localePath(locale, `/astrologers/${activeAstrologer.slug}`)}
                      className="text-xs text-gold-400 hover:underline"
                    >
                      {isHi ? "प्रोफ़ाइल देखें →" : "View profile →"}
                    </Link>
                  ) : null}
                </div>
                <p className="text-xs text-gold-400">
                  {isHi ? activeAstrologer.titleHi : activeAstrologer.titleEn}
                </p>
                {(activeAstrologer.hoursHi || activeAstrologer.hoursEn) ? (
                  <p className="mt-1 text-xs text-cream-muted">
                    🕒 {isHi ? activeAstrologer.hoursHi : activeAstrologer.hoursEn}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <CalendlyButton
                url={activeAstrologer.calendlyUrl || calendlyUrl}
                label={
                  isHi
                    ? `${activeAstrologer.nameHi} से स्लॉट बुक करें`
                    : `Book slot with ${activeAstrologer.nameEn}`
                }
              />
            </div>
          </div>
          <p className="mt-4 border-t border-gold-500/10 pt-3 text-xs text-cream-muted/80">
            {isHi
              ? `नीचे ${activeAstrologer.nameHi} द्वारा दी जाने वाली सभी ${totalServicesCount} सेवाएँ दिखाई जा रही हैं:`
              : `Showing all ${totalServicesCount} consultations offered by ${activeAstrologer.nameEn}:`}
          </p>
        </div>
      ) : null}

      {/* Category Navigation Anchors */}
      <nav
        className="mt-6 flex flex-wrap gap-3 text-sm"
        aria-label={isHi ? "सेवा श्रेणियाँ" : "Service categories"}
      >
        {filtered.map((category) => (
          <a
            key={category.id}
            href={`#${category.id}`}
            className="rounded-lg border border-gold-500/15 bg-cosmic-900/40 px-3 py-1 text-xs text-gold-400 transition-colors hover:border-gold-500/40 hover:bg-gold-500/10 sm:text-sm"
          >
            {isHi ? category.titleHi : category.titleEn}
          </a>
        ))}
      </nav>

      {/* Category Sections & Service Cards */}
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

            <div className="mt-8 space-y-5">
              {cat.services.map((item) => {
                const itemPractitionersRaw = item.practitioners || cat.practitioners || "";
                const practitionerNames = parsePractitioners(itemPractitionersRaw);
                const practitionerObjects = practitionerNames.map((name) => {
                  const slug = practitionerToSlug(name);
                  const found = astrologerMap.get(slug);
                  return {
                    name,
                    slug,
                    nameEn: found?.nameEn || name,
                    nameHi: found?.nameHi || name,
                    calendlyUrl: found?.calendlyUrl || calendlyUrl,
                    photo: found?.photo,
                  };
                });

                const isSinglePractitioner = practitionerObjects.length === 1;

                return (
                  <div
                    key={item.id}
                    className="glass-panel rounded-2xl p-6 transition-all hover:border-gold-500/40"
                  >
                    <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                      {/* Left: Service Details & Practitioner Badges */}
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-xl font-medium text-cream">
                            {isHi ? item.nameHi : item.nameEn}
                          </h3>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-cream-muted">
                          {isHi ? item.descHi : item.descEn}
                        </p>

                        <div className="mt-4">
                          <PractitionerChips
                            value={itemPractitionersRaw}
                            locale={locale}
                          />
                        </div>
                      </div>

                      {/* Right: Price & Individual Booking Actions */}
                      <div className="flex shrink-0 flex-col items-start gap-3 md:items-end">
                        <p className="font-display text-2xl font-semibold text-gold-400">
                          {formatInr(item.priceInr)}
                        </p>

                        {/* If filtered by astrologer, book directly with them */}
                        {activeAstrologer ? (
                          <CalendlyButton
                            url={activeAstrologer.calendlyUrl || calendlyUrl}
                            label={
                              isHi
                                ? `${activeAstrologer.nameHi} से बुक करें`
                                : `Book with ${activeAstrologer.nameEn}`
                            }
                          />
                        ) : isSinglePractitioner ? (
                          /* If only 1 astrologer offers this service */
                          <CalendlyButton
                            url={practitionerObjects[0]?.calendlyUrl || calendlyUrl}
                            label={
                              isHi
                                ? `${practitionerObjects[0]?.nameHi} से बुक करें`
                                : `Book with ${practitionerObjects[0]?.nameEn}`
                            }
                          />
                        ) : (
                          /* If multiple astrologers offer it, display one-click book buttons for each */
                          <div className="flex flex-wrap gap-2 md:justify-end">
                            {practitionerObjects.map((p) => (
                              <CalendlyButton
                                key={p.slug}
                                url={p.calendlyUrl}
                                variant="secondary"
                                label={
                                  isHi
                                    ? `${p.nameHi} से बुक`
                                    : `Book ${p.nameEn}`
                                }
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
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
      className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-all ${
        active
          ? "border-gold-400 bg-gold-500/20 text-gold-300 shadow-md shadow-gold-500/10"
          : "border-gold-500/20 bg-cosmic-900/30 text-cream-muted hover:border-gold-400 hover:text-gold-400"
      }`}
    >
      {label}
    </button>
  );
}
