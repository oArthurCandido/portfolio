import React from "react";
import Link from "next/link";
import ModeToggle from "./ui/ModeToggle";
import LangToggle from "./ui/LangToggle";

interface NavDictionary {
  case: string;
  projects: string;
  about: string;
  contact: string;
  language: string;
  theme: string;
}

function Header({
  dictionary,
  lang,
}: {
  dictionary: NavDictionary;
  lang: string;
}) {
  const links = [
    { href: "#case", label: dictionary.case },
    { href: "#projects", label: dictionary.projects },
    { href: "#about", label: dictionary.about },
    { href: "#contact", label: dictionary.contact },
  ];

  return (
    <header className="border-b-2 border-ink">
      <div className="mx-auto flex w-full max-w-[1120px] flex-wrap items-center justify-between gap-x-4 px-5 sm:px-8 lg:px-12">
        <Link
          href={`/${lang}`}
          className="flex min-h-11 items-center text-[15px] font-extrabold uppercase tracking-[0.14em]"
        >
          Arthur Candido
        </Link>
        <div className="flex items-center">
          <nav aria-label="Principal" className="mr-2 hidden items-center md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="flex min-h-11 items-center px-3 text-sm text-ink-soft hover:text-accent"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <LangToggle lang={lang} label={dictionary.language} />
          <ModeToggle label={dictionary.theme} />
        </div>
        <nav
          aria-label="Principal"
          className="flex w-full items-center justify-between border-t border-line md:hidden"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="flex min-h-11 items-center px-1 text-[13px] text-ink-soft hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Header;
