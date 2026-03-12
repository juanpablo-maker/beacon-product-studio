"use client";

import { useLanguage } from "@/context/LanguageContext";

export function TrustSection() {
  const { t, translations } = useLanguage();
  const items = translations.trust.items;

  return (
    <section className="border-b border-[var(--border)] bg-[var(--background)] py-14 md:py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--primary)] sm:text-3xl">
          {t("trust.title")}
        </h2>
        <div className="mt-12 flex flex-wrap gap-3 lg:mt-16 lg:gap-4">
          {items.map((item, i) => (
            <span
              key={i}
              className="rounded-full border border-[var(--border)] bg-[var(--highlight)]/30 px-4 py-2 text-sm font-medium text-[var(--primary)]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
