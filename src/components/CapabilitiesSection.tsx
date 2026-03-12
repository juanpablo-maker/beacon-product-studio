"use client";

import { useLanguage } from "@/context/LanguageContext";

const cardKeys = ["card1", "card2", "card3"] as const;

const icons = {
  card1: (
    <svg className="h-8 w-8 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden>
      <path
        d="M8 6h12l4 4v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20 6v4h4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  card2: (
    <svg className="h-8 w-8 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden>
      <circle cx="16" cy="16" r="4" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M16 6v2M16 24v2M6 16h2M24 16h2M9.17 9.17l1.42 1.42M21.41 21.41l1.42 1.42M9.17 22.83l1.42-1.42M21.41 10.59l1.42-1.42"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  ),
  card3: (
    <svg className="h-8 w-8 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden>
      <path
        d="M6 16l4 4 10-10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
};

export function CapabilitiesSection() {
  const { t, translations } = useLanguage();
  const cap = translations.capabilities;

  return (
    <section
      id="capacidades"
      className="border-b border-[var(--border)] bg-[var(--section)] py-14 md:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="max-w-[65ch]">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--primary)] sm:text-3xl">
            {t("capabilities.title")}
          </h2>
          <p className="mt-5 text-base leading-[1.7] text-[var(--secondary)] lg:text-lg">
            {t("capabilities.intro")}
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-8">
          {cardKeys.map((key) => (
            <article key={key} className="card-base flex flex-col p-6 lg:p-8">
              <div className="mb-4 text-[var(--accent)]" aria-hidden>
                {icons[key]}
              </div>
              <h3 className="text-lg font-semibold text-[var(--primary)] lg:text-xl">
                {cap[key].title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-[1.65] text-[var(--secondary)] lg:text-base">
                {cap[key].description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
