import { getDictionary } from "@/lib/get-dictionary";
import { Locale } from "@/lib/i18n-config";

const WHATSAPP_URL =
  "https://api.whatsapp.com/send?phone=5512992546899&text=" +
  encodeURIComponent("Olá, Arthur! Vim do seu site e quero saber mais.");

const PROJECT_LINKS = [
  [{ kind: "visit", href: "https://health.arthurcandido.dev" }],
  [
    { kind: "visit", href: "https://www.debiscandido.com.br" },
    { kind: "repository", href: "https://github.com/oArthurCandido/debis-site" },
  ],
  [
    { kind: "demo", href: "https://nex-to-do.vercel.app/" },
    { kind: "repository", href: "https://github.com/oArthurCandido/NexToDo" },
  ],
] as const;

function ProjectThumb({ index }: { index: number }) {
  if (index === 0) {
    const bars = [35, 55, 48, 72, 64, 88];
    return (
      <svg viewBox="0 0 300 110" aria-hidden="true" className="h-full w-full">
        <rect width="300" height="110" className="fill-thumb-a" />
        {bars.map((h, i) => (
          <rect
            key={i}
            x={28 + i * 42}
            y={110 - 14 - h}
            width="26"
            height={h}
            rx="3"
            fill={i > 3 ? "#3f6631" : i > 1 ? "#7ba06a" : "#9db98f"}
          />
        ))}
      </svg>
    );
  }
  if (index === 1) {
    const wave = [28, 62, 88, 44, 70, 36, 58, 80, 40, 64];
    return (
      <svg viewBox="0 0 300 110" aria-hidden="true" className="h-full w-full">
        <rect width="300" height="110" className="fill-thumb-b" />
        {wave.map((h, i) => (
          <rect
            key={i}
            x={24 + i * 27}
            y={(110 - h) / 2}
            width="13"
            height={h}
            rx="6"
            fill={i === 2 ? "#8a3f14" : i % 2 ? "#b3541e" : "#d29a6b"}
          />
        ))}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 300 110" aria-hidden="true" className="h-full w-full">
      <rect width="300" height="110" className="fill-thumb-c" />
      {[210, 150, 186, 120].map((w, i) => (
        <g key={i}>
          <rect x="24" y={18 + i * 22} width="12" height="12" rx="3" fill="none" stroke="#8a8271" strokeWidth="2" />
          {i < 2 && (
            <path
              d={`M27 ${24 + i * 22} l3 3 l5 -6`}
              fill="none"
              stroke="#b3541e"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          )}
          <rect x="48" y={20 + i * 22} width={w} height="8" rx="4" fill={i % 2 ? "#cfc8b2" : "#b8b09a"} />
        </g>
      ))}
    </svg>
  );
}

export default async function Home(
  props: {
    params: Promise<{ lang: Locale }>;
  }
) {
  const params = await props.params;
  const dictionary = await getDictionary(params.lang);
  const { hero, case: caseStudy, projects, about, contact } = dictionary;

  return (
    <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-8 lg:px-12">
      {/* Hero */}
      <section className="pb-10 pt-12 sm:pt-16">
        <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-accent">
          {hero.kicker}
        </p>
        <h1 className="max-w-[880px] font-display text-[40px] font-normal leading-[1.05] tracking-[-0.01em] sm:text-6xl lg:text-[66px]">
          {hero.titleA}
          <em className="italic text-accent">{hero.titleEm}</em>
          {hero.titleB}
        </h1>
        <p className="mt-6 max-w-[640px] text-[17px] leading-relaxed text-ink-soft sm:text-[19px]">
          {hero.sub}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#case"
            className="flex min-h-12 items-center rounded-full bg-ink px-6 text-sm font-semibold text-paper hover:bg-accent hover:text-white"
          >
            {hero.ctaCase}
          </a>
          <a
            href={contact.cvPath}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-12 items-center rounded-full border border-ink px-6 text-sm font-semibold hover:border-accent hover:text-accent"
          >
            {hero.ctaCv}
          </a>
        </div>
        <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-2 border-t border-line pt-5 text-[13px] text-ink-faint">
          {hero.meta.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      {/* Case */}
      <section
        id="case"
        aria-labelledby="case-title"
        className="grid scroll-mt-6 gap-8 border-y-2 border-ink py-10 sm:py-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14"
      >
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-accent">
            {caseStudy.label}
          </p>
          <h2
            id="case-title"
            className="font-display text-[30px] font-normal leading-[1.15] sm:text-4xl"
          >
            {caseStudy.title}
          </h2>
        </div>
        <div>
          <p className="text-[16.5px] leading-relaxed text-ink-soft">
            {caseStudy.body}
          </p>
          <ul className="mt-6 space-y-2">
            {caseStudy.layers.map((layer) => (
              <li
                key={layer.name}
                className="border-l-2 border-accent py-1 pl-4 text-sm text-ink-soft"
              >
                <strong className="font-semibold text-ink">{layer.name}</strong>
                {" — "}
                {layer.desc}
              </li>
            ))}
          </ul>
          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-6">
            {caseStudy.stats.map((stat) => (
              <div key={stat.value + stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-4xl text-accent">{stat.value}</dd>
                <dd className="mt-1 max-w-[190px] text-[12.5px] leading-snug text-ink-faint">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" aria-labelledby="projects-title" className="scroll-mt-6 py-10 sm:py-12">
        <h2
          id="projects-title"
          className="mb-2 text-[13px] font-bold uppercase tracking-[0.18em]"
        >
          {projects.label}
        </h2>
        <div>
          {projects.items.map((project, i) => (
            <article
              key={project.title}
              className="grid gap-x-6 gap-y-4 border-t border-line py-7 sm:grid-cols-[52px_1fr] lg:grid-cols-[52px_1fr_300px_150px] lg:items-center"
            >
              <p aria-hidden="true" className="font-display text-[15px] italic text-accent">
                {String(i + 1).padStart(2, "0")}
              </p>
              <div>
                <h3 className="font-display text-2xl font-normal">{project.title}</h3>
                <p className="mt-1.5 max-w-[520px] text-[14.5px] leading-relaxed text-ink-soft">
                  {project.desc}
                </p>
                <p className="mt-3 flex flex-wrap gap-x-5">
                  {PROJECT_LINKS[i].map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex min-h-11 items-center text-sm font-semibold text-accent underline-offset-4 hover:underline"
                    >
                      {projects[link.kind]}
                      <span aria-hidden="true">&nbsp;↗</span>
                    </a>
                  ))}
                </p>
              </div>
              <div className="h-[110px] overflow-hidden rounded-sm sm:col-start-2 lg:col-start-auto lg:h-[92px]">
                <ProjectThumb index={i} />
              </div>
              <p className="text-xs leading-[1.9] text-ink-faint sm:col-start-2 lg:col-start-auto lg:text-right">
                {project.stack.split(" · ").map((tech) => (
                  <span key={tech} className="block">
                    {tech}
                  </span>
                ))}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        aria-labelledby="about-title"
        className="grid scroll-mt-6 gap-6 border-t-2 border-ink py-10 sm:py-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14"
      >
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-accent">
            {about.label}
          </p>
          <h2 id="about-title" className="font-display text-[30px] font-normal leading-[1.15] sm:text-4xl">
            {about.title}
          </h2>
        </div>
        <div className="space-y-4 text-[16.5px] leading-relaxed text-ink-soft">
          <p>{about.body1}</p>
          <p>{about.body2}</p>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        aria-labelledby="contact-title"
        className="mb-4 scroll-mt-6 rounded bg-panel px-6 py-9 text-panel-ink sm:px-9"
      >
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 id="contact-title" className="font-display text-3xl font-normal sm:text-4xl">
              {contact.title}
            </h2>
            <p className="mt-2 text-sm text-panel-soft">{contact.body}</p>
            <a
              href="mailto:oarthurcandido@gmail.com"
              className="mt-3 flex min-h-11 items-center text-[15px] font-semibold underline-offset-4 hover:underline"
            >
              oarthurcandido@gmail.com
            </a>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-12 items-center rounded-full bg-accent px-6 text-sm font-semibold text-white hover:opacity-90"
            >
              {contact.whatsapp}
            </a>
            <a
              href={contact.cvPath}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-12 items-center rounded-full border border-panel-soft px-6 text-sm font-semibold hover:border-panel-ink"
            >
              {contact.cv}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
