"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { SITE } from "@/lib/constants";

const navLinks = [
  { key: "home", href: "/" },
  { key: "services", href: "/#servicios" },
  { key: "process", href: "/#proceso" },
  { key: "work", href: "/#proyectos" },
  { key: "contact", href: "/contacto" },
] as const;

export function Navbar() {
  const { t, locale, setLocale } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-colors duration-200 ${
        scrolled
          ? "border-[var(--border)] bg-[var(--background)]/95 backdrop-blur-sm"
          : "border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-6 py-4 lg:py-5 lg:px-10" aria-label="Main navigation">
        <Link
          href="/"
          className="text-base font-semibold tracking-tight text-[var(--primary)] md:text-lg"
        >
          {SITE.name}
        </Link>

        <div className="hidden items-center gap-8 md:flex lg:gap-10">
          {navLinks.map(({ key, href }) => (
            <Link
              key={key}
              href={href}
              className="link-underline text-sm font-medium text-[var(--secondary)] hover:text-[var(--primary)]"
            >
              {t(`nav.${key}`)}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4 lg:gap-6">
          <div className="hidden items-center gap-0.5 md:flex">
            <button
              type="button"
              onClick={() => setLocale("es")}
              className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors duration-150 ${
                locale === "es"
                  ? "bg-[var(--highlight)]/50 text-[var(--primary)]"
                  : "text-[var(--secondary)] hover:text-[var(--primary)]"
              }`}
              aria-label="Español"
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors duration-150 ${
                locale === "en"
                  ? "bg-[var(--highlight)]/50 text-[var(--primary)]"
                  : "text-[var(--secondary)] hover:text-[var(--primary)]"
              }`}
              aria-label="English"
            >
              EN
            </button>
          </div>

          <Link href="/contacto" className="btn-primary hidden md:inline-flex">
            {t("nav.cta")}
          </Link>

          <button
            type="button"
            className="flex flex-col gap-1.5 rounded-lg p-2.5 text-[var(--primary)] md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label="Menú"
          >
            <span
              className={`h-0.5 w-5 bg-current transition-transform ${
                mobileOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-5 bg-current transition-opacity ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-5 bg-current transition-transform ${
                mobileOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="border-t border-[var(--border)] bg-[var(--card)]/98 px-6 py-5 backdrop-blur-sm md:hidden" aria-label="Mobile menu">
          <div className="flex flex-col gap-5">
            {navLinks.map(({ key, href }) => (
              <Link
                key={key}
                href={href}
                className="link-underline text-sm font-medium text-[var(--secondary)] hover:text-[var(--primary)]"
                onClick={() => setMobileOpen(false)}
              >
                {t(`nav.${key}`)}
              </Link>
            ))}
            <div className="flex gap-1 pt-2">
              <button
                type="button"
                onClick={() => setLocale("es")}
                className={`rounded-full px-3 py-1.5 text-sm font-medium ${
                  locale === "es"
                    ? "bg-[var(--highlight)]/50 text-[var(--primary)]"
                    : "text-[var(--secondary)]"
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`rounded-full px-3 py-1.5 text-sm font-medium ${
                  locale === "en"
                    ? "bg-[var(--highlight)]/50 text-[var(--primary)]"
                    : "text-[var(--secondary)]"
                }`}
              >
                EN
              </button>
            </div>
            <Link
              href="/contacto"
              className="btn-primary mt-2 inline-flex md:hidden"
              onClick={() => setMobileOpen(false)}
            >
              {t("nav.cta")}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
