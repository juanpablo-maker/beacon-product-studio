"use client";

import { useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";

export function LangAttribute() {
  const { locale } = useLanguage();
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale === "es" ? "es" : "en";
    }
  }, [locale]);
  return null;
}
