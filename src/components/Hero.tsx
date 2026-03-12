"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      className="relative overflow-hidden border-b border-[var(--border)] bg-[#F7F4F1] pt-4 pb-10 md:pt-6 md:pb-12 lg:pt-8 lg:pb-14"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-6 px-6 lg:grid-cols-[55%_45%] lg:items-center lg:gap-8 lg:px-10">
        {/* Left column: headline, description, CTAs */}
        <div className="order-1 flex flex-col lg:order-1">
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-[#CFA37A]">
            {t("hero.eyebrow")}
          </p>
          <h1
            className="font-hero-headline mb-4 text-[36px] font-medium leading-[1.2] tracking-[-0.02em] text-[#1F2933] lg:text-[52px]"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            {t("hero.headline")}
          </h1>
          <p
            className="font-hero-desc mb-5 max-w-[520px] text-base leading-[1.55] text-[#6B7280] lg:text-lg"
            style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
          >
            {t("hero.subheadline")}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center rounded-[999px] bg-[#CFA37A] px-[26px] py-[14px] text-base font-medium text-white shadow-[0_2px_8px_rgba(207,163,122,0.25)] transition-colors hover:bg-[#B97C56]"
            >
              {t("hero.primaryCta")}
            </Link>
            <Link
              href="#servicios"
              className="ml-4 font-medium text-[#CFA37A] transition-colors hover:text-[#B97C56]"
            >
              {t("hero.secondaryCta")} →
            </Link>
          </div>
        </div>

        {/* Right column: lighthouse illustration — order last on mobile */}
        <div className="order-2 relative flex min-h-[160px] items-center justify-center py-4 lg:order-2 lg:min-h-[260px] lg:py-0">
          <LighthouseVisual />
        </div>
      </div>
    </section>
  );
}

/**
 * Minimalist lighthouse illustration: silhouette, warm glow, sand dune shapes.
 * SVG + gradients only — atmospheric and premium.
 */
function LighthouseVisual() {
  return (
    <div
      className="relative h-full w-full max-w-[320px] lg:max-w-[400px]"
      aria-hidden
    >
      {/* Outer soft radial glow — #EED7BF → #CFA37A */}
      <div
        className="absolute left-1/2 top-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 lg:h-[280px] lg:w-[280px]"
        style={{
          background:
            "radial-gradient(ellipse 70% 70% at 50% 50%, #EED7BF 0%, rgba(207, 163, 122, 0.4) 45%, transparent 70%)",
        }}
      />
      {/* Inner warmer glow around lighthouse */}
      <div
        className="absolute left-1/2 top-1/2 h-[120px] w-[100px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-50"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 50% 50%, rgba(238, 215, 191, 0.9) 0%, rgba(207, 163, 122, 0.3) 60%, transparent 100%)",
        }}
      />

      {/* Sand dune shapes — smooth curves at base */}
      <svg
        className="absolute bottom-0 left-0 w-full opacity-60"
        viewBox="0 0 400 120"
        fill="none"
      >
        <path
          d="M0 120 Q80 60 160 90 T320 70 T400 100 V120 H0 Z"
          fill="url(#dune1)"
        />
        <path
          d="M0 120 Q100 80 200 95 T400 85 V120 H0 Z"
          fill="url(#dune2)"
        />
        <defs>
          <linearGradient id="dune1" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#EED7BF" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#CFA37A" stopOpacity="0.25" />
          </linearGradient>
          <linearGradient id="dune2" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#EED7BF" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#CFA37A" stopOpacity="0.15" />
          </linearGradient>
        </defs>
      </svg>

      {/* Lighthouse — straight, symmetric tapered silhouette */}
      <svg
        className="absolute left-1/2 top-1/2 h-[160px] w-[48px] -translate-x-1/2 -translate-y-[55%] lg:h-[200px] lg:w-[56px]"
        viewBox="0 0 56 200"
        fill="none"
      >
        <defs>
          <linearGradient id="tower-shade" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,252,248,0.98)" />
            <stop offset="50%" stopColor="rgba(255,250,245,0.99)" />
            <stop offset="100%" stopColor="rgba(252,248,242,0.98)" />
          </linearGradient>
          <linearGradient id="dome-shade" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="rgba(238,230,220,0.95)" />
            <stop offset="100%" stopColor="rgba(255,252,248,0.98)" />
          </linearGradient>
        </defs>
        {/* Main tower — symmetric: center x=28, left 12/18/20/22, right 44/38/36/34 */}
        <path
          d="M12 200 L12 172 L18 54 L20 50 L22 50 L22 26 Q28 6 34 26 L34 50 L36 50 L38 54 L44 172 L44 200 Z"
          fill="url(#tower-shade)"
          stroke="rgba(207,163,122,0.18)"
          strokeWidth="0.6"
        />
        {/* Gallery band under lantern */}
        <path
          d="M20 50 L22 48 L34 48 L36 50 L36 52 L20 52 Z"
          fill="rgba(255,250,245,0.99)"
          stroke="rgba(207,163,122,0.22)"
          strokeWidth="0.5"
        />
        {/* Lantern windows */}
        <path d="M24 42 L24 28 Q28 24 32 28 L32 42 Z" fill="rgba(238,215,191,0.5)" stroke="rgba(207,163,122,0.2)" strokeWidth="0.4" />
        <circle cx="28" cy="35" r="2.5" fill="rgba(255,248,240,0.9)" />
        {/* Dome cap */}
        <path
          d="M22 26 Q28 6 34 26"
          fill="url(#dome-shade)"
          stroke="rgba(207,163,122,0.2)"
          strokeWidth="0.5"
        />
        {/* Light source at tip — the lamp guiding the ship */}
        <circle cx="28" cy="14" r="4" fill="rgba(255,252,248,0.98)" opacity="0.95" />
        <circle cx="28" cy="14" r="2.5" fill="#FFFBF7" />
        <ellipse cx="28" cy="18" rx="6" ry="2" fill="rgba(238,215,191,0.6)" />
        {/* Horizontal stripes */}
        <rect x="14" y="118" width="28" height="3" rx="0.5" fill="rgba(207,163,122,0.2)" />
        <rect x="14" y="138" width="28" height="3" rx="0.5" fill="rgba(207,163,122,0.2)" />
        <rect x="14" y="158" width="28" height="3" rx="0.5" fill="rgba(207,163,122,0.2)" />
        {/* Door — arched, centered */}
        <path
          d="M24 200 L24 172 Q28 164 32 172 L32 200 Z"
          fill="rgba(207,163,122,0.28)"
          stroke="rgba(207,163,122,0.35)"
          strokeWidth="0.5"
        />
        <circle cx="28" cy="182" r="1" fill="rgba(185,124,86,0.5)" />
      </svg>
    </div>
  );
}
