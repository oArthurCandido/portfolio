"use client";

import React from "react";
import Link from "next/link";

const LangToggle = ({ lang, label }: { lang: string; label: string }) => {
  return (
    <nav
      aria-label={label}
      className="flex items-center text-[13px] font-semibold tracking-wider"
    >
      {(["pt", "en"] as const).map((locale, i) => (
        <React.Fragment key={locale}>
          {i > 0 && (
            <span aria-hidden="true" className="text-ink-faint">
              /
            </span>
          )}
          <Link
            href={`/${locale}`}
            hrefLang={locale === "pt" ? "pt-BR" : "en"}
            aria-current={lang === locale ? "true" : undefined}
            className={`flex min-h-11 min-w-11 items-center justify-center px-1 uppercase ${
              lang === locale ? "text-accent" : "text-ink-faint hover:text-ink"
            }`}
          >
            {locale}
          </Link>
        </React.Fragment>
      ))}
    </nav>
  );
};

export default LangToggle;
