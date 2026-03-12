"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { CONTACT, SITE } from "@/lib/constants";

const footerLinks = [
  { key: "home" as const, href: "#" },
  { key: "services" as const, href: "#servicios" },
  { key: "process" as const, href: "#proceso" },
];

export function Footer() {
  const { t, translations } = useLanguage();
  const footer = translations.footer;

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--section)] py-10 md:py-12 lg:py-14">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <p className="text-base font-semibold text-[var(--primary)]">
              {SITE.name}
            </p>
            <p className="text-sm text-[var(--secondary)]">
              {footer.description}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
              <a
                href={`mailto:${CONTACT.email}`}
                className="text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
              >
                {CONTACT.email}
              </a>
              <span className="text-[var(--border)]" aria-hidden>·</span>
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
              >
                {CONTACT.phone}
              </a>
            </div>
          </div>
          <nav
            className="flex flex-wrap gap-x-6 gap-y-1 sm:gap-x-8"
            aria-label="Footer navigation"
          >
            {footerLinks.map(({ key, href }) => (
              <Link
                key={key}
                href={href}
                className="text-sm text-[var(--secondary)] transition-colors hover:text-[var(--primary)]"
              >
                {footer.links[key]}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-8 border-t border-[var(--border)] pt-5">
          <p className="text-xs text-[var(--secondary)]">{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
