"use client";

import { useLanguage } from "@/context/LanguageContext";

const serviceKeys = [
  "web",
  "ecommerce",
  "mobile",
  "custom",
  "cloud",
  "ai",
  "openFinance",
  "support",
] as const;

const icons: Record<(typeof serviceKeys)[number], React.ReactNode> = {
  web: (
    <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3" y="4" width="18" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 9h18M9 4v16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  ecommerce: (
    <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4H6z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 6h18M16 10a2 2 0 11-4 0 2 2 0 014 0z" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  mobile: (
    <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="5" y="2" width="14" height="20" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 18h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  custom: (
    <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  cloud: (
    <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M18 10h-1.26A4 4 0 109 16h9a3 3 0 100-6z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  ai: (
    <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  openFinance: (
    <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  support: (
    <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

export function ServicesSection() {
  const { t, translations } = useLanguage();
  const services = translations.services;

  return (
    <section
      id="servicios"
      className="border-b border-[var(--border)] bg-[var(--background)] py-14 md:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <header className="max-w-[600px]">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--accent)]">
            {t("services.eyebrow")}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[var(--primary)] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
            {t("services.title")}
          </h2>
          <p className="mt-5 text-base leading-[1.65] text-[var(--secondary)] lg:text-lg">
            {t("services.intro")}
          </p>
        </header>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-5">
          {serviceKeys.map((key) => (
            <article
              key={key}
              className="group flex flex-col rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-[0_1px_2px_rgba(31,41,51,0.04)] transition-all duration-200 hover:border-[var(--accent)]/25 hover:shadow-[0_6px_20px_rgba(31,41,51,0.06)] lg:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="text-[var(--accent)]" aria-hidden>
                  {icons[key]}
                </div>
              </div>
              <h3 className="mt-3 text-base font-semibold text-[var(--primary)] lg:text-lg">
                {services[key].title}
              </h3>
              <p className="mt-1.5 flex-1 text-sm leading-[1.55] text-[var(--secondary)]">
                {services[key].description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
