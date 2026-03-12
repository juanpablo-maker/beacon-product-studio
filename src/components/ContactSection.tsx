"use client";

import { useLanguage } from "@/context/LanguageContext";
import { CONTACT } from "@/lib/constants";

const inputClass =
  "mt-3 block w-full rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-3.5 text-base text-[var(--primary)] placeholder:text-[var(--secondary)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/20 transition-colors duration-200";

export function ContactSection() {
  const { t } = useLanguage();

  return (
    <section
      id="contacto"
      className="scroll-mt-24 border-b border-[var(--border)] bg-[var(--background)] py-14 md:py-16 lg:py-20"
      aria-label="Formulario de contacto"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="max-w-[65ch]">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--primary)] sm:text-3xl">
            {t("contact.title")}
          </h2>
          <p className="mt-5 text-base leading-[1.7] text-[var(--secondary)] lg:text-lg">
            {t("contact.text")}
          </p>
          <div className="mt-6 flex flex-col gap-2">
            <a
              href={`mailto:${CONTACT.email}`}
              className="link-underline font-medium text-[var(--accent)] hover:text-[var(--accent-hover)]"
            >
              {CONTACT.email}
            </a>
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline font-medium text-[var(--accent)] hover:text-[var(--accent-hover)]"
            >
              {CONTACT.phone}
            </a>
          </div>
          <p className="mt-4 text-sm text-[var(--secondary)]">
            {t("contact.responseTime")}
          </p>
        </div>

        <div className="mt-12 border-t border-[var(--border)] pt-12 lg:mt-16 lg:pt-16">
        <form
          className="mx-auto max-w-xl"
          onSubmit={(e) => e.preventDefault()}
          noValidate
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-sm font-medium text-[var(--primary)]"
              >
                {t("contact.form.name")}
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                autoComplete="name"
                className={inputClass}
                placeholder={t("contact.form.name")}
              />
            </div>
            <div>
              <label
                htmlFor="contact-email"
                className="block text-sm font-medium text-[var(--primary)]"
              >
                {t("contact.form.email")}
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                required
                autoComplete="email"
                className={inputClass}
                placeholder={t("contact.form.email")}
              />
            </div>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-company"
                className="block text-sm font-medium text-[var(--primary)]"
              >
                {t("contact.form.company")}
              </label>
              <input
                id="contact-company"
                type="text"
                name="company"
                autoComplete="organization"
                className={inputClass}
                placeholder={t("contact.form.company")}
              />
            </div>
            <div>
              <label
                htmlFor="contact-project-type"
                className="block text-sm font-medium text-[var(--primary)]"
              >
                {t("contact.form.projectType")}
              </label>
              <input
                id="contact-project-type"
                type="text"
                name="projectType"
                className={inputClass}
                placeholder={t("contact.form.projectType")}
              />
            </div>
          </div>
          <div className="mt-6">
            <label
              htmlFor="contact-message"
              className="block text-sm font-medium text-[var(--primary)]"
            >
              {t("contact.form.message")}
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              className={inputClass}
              placeholder={t("contact.form.message")}
            />
          </div>
          <div className="mt-8">
            <button type="submit" className="btn-primary">
              {t("contact.form.submit")}
            </button>
          </div>
        </form>
        </div>
      </div>
    </section>
  );
}
