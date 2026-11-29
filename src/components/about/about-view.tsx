"use client";

import { motion } from "framer-motion";
import { courses, education, honors, languages, traits } from "@/data/profile";
import { siteCopy } from "@/data/site";
import { useLanguage } from "@/context/language-context";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";
import { GameLibrary } from "@/components/about/game-library";
import { TraitArt } from "@/components/about/trait-art";

const copy = {
  kicker: { zh: "About", en: "About" },
  title: { zh: "你好，我是 Yibei", en: "Hello, I'm Yibei" },
  lead: {
    zh: "设计出身，在做 AI 产品。喜欢游戏、互联网和一切新东西，也习惯自己动手把想法做出来。",
    en: "Trained in design, now working on AI products. I love games, the internet, and anything new, and I like building ideas myself."
  },
  education: { zh: "教育背景", en: "Education" },
  courses: { zh: "主修课程", en: "Courses" },
  languages: { zh: "语言", en: "Languages" },
  honors: { zh: "荣誉", en: "Honors" },
  contact: { zh: "联系我", en: "Get in touch" }
};

const grid = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
const item = {
  hidden: { opacity: 0, y: 20, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }
};

function jumpToSection(event: React.MouseEvent<HTMLAnchorElement>, id: string) {
  event.preventDefault();
  document.getElementById(id)?.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "start"
  });
  window.history.replaceState(null, "", `#${id}`);
}

export function AboutView() {
  const { t } = useLanguage();

  return (
    <div className="px-4 pb-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="pb-16 pt-20 sm:pt-28">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-xs uppercase tracking-[0.34em] text-white/36"
          >
            {t(copy.kicker)}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 18, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-5xl font-semibold tracking-tight text-white sm:text-7xl"
          >
            {t(copy.title)}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 max-w-2xl text-lg leading-9 text-white/62"
          >
            {t(copy.lead)}
          </motion.p>
        </header>

        <ol className="border-t border-white/[0.08]">
          {traits.map((trait, index) => (
            <li
              key={trait.title.en}
              className="grid items-center gap-8 border-b border-white/[0.08] py-12 sm:py-16 lg:grid-cols-2 lg:gap-20"
            >
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "group relative overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.02]",
                  index % 2 === 1 && "lg:order-2"
                )}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(255,255,255,0.09)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(circle_at_center,black,transparent_75%)]"
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute h-48 w-48 rounded-full blur-3xl transition-opacity duration-700 group-hover:opacity-100",
                    index % 2 === 0 ? "-left-10 -top-10 bg-glow/10" : "-bottom-10 -right-10 bg-[#ffb899]/10",
                    "opacity-60"
                  )}
                />
                <TraitArt kind={trait.art} className="relative mx-auto block aspect-[4/3] w-full max-w-[520px] p-4 sm:p-8" />
              </motion.div>

              <motion.div
                variants={grid}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.4 }}
                className={cn(index % 2 === 1 && "lg:order-1")}
              >
                <motion.p variants={item} className="text-sm tabular-nums text-white/32">
                  {String(index + 1).padStart(2, "0")}
                </motion.p>
                <motion.h2 variants={item} className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  {t(trait.title)}
                </motion.h2>
                <motion.ul variants={item} className="mt-6 flex flex-wrap gap-2">
                  {trait.tags.map((tag) => (
                    <li
                      key={tag.en}
                      className="rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-sm text-white/72"
                    >
                      {t(tag)}
                    </li>
                  ))}
                </motion.ul>
                {trait.jump && (
                  <motion.a
                    variants={item}
                    href={`#${trait.jump.id}`}
                    onClick={(event) => jumpToSection(event, trait.jump!.id)}
                    className="focus-ring group/jump mt-6 inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {t(trait.jump.label)}
                    <span aria-hidden="true" className="transition-transform duration-300 group-hover/jump:translate-y-0.5">↓</span>
                  </motion.a>
                )}
                {trait.links && (
                  <motion.div variants={item} className="mt-6 grid gap-2 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                    {trait.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="focus-ring group/link flex items-center justify-between gap-3 rounded-[12px] border border-white/10 bg-black/20 px-4 py-3 transition-colors hover:border-white/26 hover:bg-white/[0.05]"
                      >
                        <span className="min-w-0">
                          <span className="block truncate text-sm text-white/88">{link.name}</span>
                          <span className="mt-0.5 block text-xs text-white/44">{t(link.kind)}</span>
                        </span>
                        <span
                          aria-hidden="true"
                          className="shrink-0 text-white/40 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-white"
                        >
                          ↗
                        </span>
                      </a>
                    ))}
                  </motion.div>
                )}
              </motion.div>
            </li>
          ))}
        </ol>

        <div className="mt-28 grid gap-16 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <h2 id="education" className="scroll-mt-32 text-2xl font-medium text-white sm:text-3xl">{t(copy.education)}</h2>
            <ol className="mt-8 space-y-7 border-l border-white/10 pl-7">
              {education.map((entry) => (
                <li key={entry.period} className="relative">
                  <span className="absolute -left-[calc(1.75rem+5px)] top-2 h-[9px] w-[9px] rounded-full border border-glow/60 bg-ink" aria-hidden="true" />
                  <p className="text-xs tabular-nums text-white/40">{entry.period}</p>
                  <p className="mt-1.5 text-base text-white">{t(entry.school)}</p>
                  <p className="mt-1 text-sm text-white/56">{t(entry.degree)}</p>
                  {entry.note && <p className="mt-1 text-sm text-white/44">{t(entry.note)}</p>}
                </li>
              ))}
            </ol>
            <dl className="mt-10 space-y-4 text-sm leading-7">
              <div>
                <dt className="text-white/40">{t(copy.courses)}</dt>
                <dd className="mt-1 text-white/66">{t(courses)}</dd>
              </div>
              <div>
                <dt className="text-white/40">{t(copy.languages)}</dt>
                <dd className="mt-1 text-white/66">{t(languages)}</dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="text-2xl font-medium text-white sm:text-3xl">{t(copy.honors)}</h2>
            <ul className="mt-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {honors.map((honor) => (
                <li key={honor.en} className="py-4 text-sm leading-6 text-white/72 sm:text-[15px]">
                  {t(honor)}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <GameLibrary />

        <Reveal className="mt-28">
          <p className="text-sm text-white/44">{t(copy.contact)}</p>
          <a
            href={`mailto:${siteCopy.about.email}`}
            className="focus-ring mt-3 inline-flex rounded-full border border-white/12 px-5 py-3 text-sm text-white/80 transition-colors hover:border-white/28 hover:bg-white/[0.06] hover:text-white"
          >
            {siteCopy.about.email}
          </a>
        </Reveal>
      </div>
    </div>
  );
}
