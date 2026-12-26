import React from "react";

const Footer = ({
  dictionary,
}: {
  dictionary: { rights: string; location: string };
}) => {
  const year = new Date().getFullYear();
  return (
    <footer className="mx-auto flex w-full max-w-[1120px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-8 text-[13px] text-ink-faint sm:px-8 lg:px-12">
      <p>
        © {year} Arthur Candido. {dictionary.rights}
      </p>
      <p>{dictionary.location}</p>
      <p className="flex items-center gap-1">
        <a
          href="https://github.com/oArthurCandido"
          target="_blank"
          rel="noreferrer"
          className="flex min-h-11 items-center px-2 font-semibold text-ink-soft hover:text-accent"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/arthurcandido/"
          target="_blank"
          rel="noreferrer"
          className="flex min-h-11 items-center px-2 font-semibold text-ink-soft hover:text-accent"
        >
          LinkedIn
        </a>
      </p>
    </footer>
  );
};

export default Footer;
