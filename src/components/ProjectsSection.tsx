"use client";

import { useLanguage } from "@/context/LanguageContext";

const projectKeys = ["people", "openFinance", "platforms"] as const;

export function ProjectsSection() {
  const { t, translations } = useLanguage();
  const projects = translations.projects;

  return (
    <section
      id="proyectos"
      className="border-b border-[var(--border)] bg-[var(--section)] py-14 md:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="max-w-[65ch]">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--primary)] sm:text-3xl">
            {t("projects.title")}
          </h2>
          <p className="mt-5 text-base leading-[1.7] text-[var(--secondary)] lg:text-lg">
            {t("projects.intro")}
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3 lg:mt-16 lg:gap-8">
          {projectKeys.map((key) => (
            <article key={key} className="card-base flex min-h-0 flex-col p-6 lg:p-8">
              <span className="text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
                {projects[key].category}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-[var(--primary)] lg:text-xl">
                {projects[key].title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-[1.65] text-[var(--secondary)]">
                {projects[key].description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
