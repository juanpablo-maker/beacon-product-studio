"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export function CTASection() {
  const { t } = useLanguage();

  return (
    <section className="relative border-b border-[var(--border)] bg-[var(--section)] py-14 md:py-16 lg:py-20 before:absolute before:inset-0 before:bg-[var(--highlight)]/12 before:pointer-events-none">
      <div className="relative z-10 mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="mx-auto max-w-[65ch] text-center">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--primary)] sm:text-3xl">
            {t("cta.title")}
          </h2>
          <p className="mt-6 text-base leading-[1.7] text-[var(--secondary)] lg:text-lg">
            {t("cta.text")}
          </p>
          <div className="mt-10">
            <Link href="/contacto" className="btn-primary">
              {t("cta.button")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
