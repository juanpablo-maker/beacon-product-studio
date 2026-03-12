"use client";

import { useLanguage } from "@/context/LanguageContext";

const steps = ["step1", "step2", "step3", "step4"] as const;

export function ProcessSection() {
  const { t, translations } = useLanguage();
  const process = translations.process;

  return (
    <section
      id="proceso"
      className="border-b border-[var(--border)] bg-[var(--background)] py-14 md:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--primary)] sm:text-3xl">
          {t("process.title")}
        </h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-10">
          {steps.map((key) => (
            <div key={key} className="relative">
              <span className="text-3xl font-semibold tabular-nums text-[var(--accent)]/50">
                {process[key].number}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-[var(--primary)]">
                {process[key].title}
              </h3>
              <p className="mt-2 max-w-[40ch] text-sm leading-[1.65] text-[var(--secondary)]">
                {process[key].description}
              </p>
              {key !== "step4" && (
                <div className="absolute -right-5 top-6 hidden h-px w-10 bg-[var(--border)] lg:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
