"use client";

import { useLanguage } from "@/context/LanguageContext";

const cardKeys = ["card1", "card2", "card3", "card4"] as const;

const icons: Record<(typeof cardKeys)[number], React.ReactNode> = {
  card1: (
    <svg className="h-7 w-7 shrink-0" viewBox="0 0 28 28" fill="none" aria-hidden>
      <path d="M14 4v6l4 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="14" cy="14" r="8" stroke="currentColor" strokeWidth="1.5" />
      <path d="M14 10v4l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  card2: (
    <svg className="h-7 w-7 shrink-0" viewBox="0 0 28 28" fill="none" aria-hidden>
      <path d="M8 20V8l6 6 6-6v12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 22h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  card3: (
    <svg className="h-7 w-7 shrink-0" viewBox="0 0 28 28" fill="none" aria-hidden>
      <path d="M6 14h16M14 6v16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="14" cy="14" r="3" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  card4: (
    <svg className="h-7 w-7 shrink-0" viewBox="0 0 28 28" fill="none" aria-hidden>
      <path d="M8 10h12M8 14h12M8 18h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M6 6v16h4V6H6z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

export function WhyBeaconSection() {
  const { t, translations } = useLanguage();
  const why = translations.whyBeacon;

  return (
    <section className="border-b border-[var(--border)] bg-[var(--section)] py-14 md:py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="text-center lg:max-w-[720px] lg:mx-auto">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--accent)]">
            {t("whyBeacon.eyebrow")}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[var(--primary)] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
            {t("whyBeacon.title")}
          </h2>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6">
          {cardKeys.map((key) => (
            <article
              key={key}
              className="group relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-[0_1px_2px_rgba(31,41,51,0.04)] transition-all duration-200 hover:border-[var(--accent)]/20 hover:shadow-[0_8px_24px_rgba(31,41,51,0.08)]"
            >
              <span
                className="absolute left-0 top-0 h-full w-[3px] bg-[var(--accent)] opacity-0 transition-opacity duration-200 group-hover:opacity-60"
                aria-hidden
              />
              <div className="text-[var(--accent)]" aria-hidden>
                {icons[key]}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[var(--primary)]">
                {why[key].title}
              </h3>
              <p className="mt-2 text-sm leading-[1.6] text-[var(--secondary)]">
                {why[key].description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
