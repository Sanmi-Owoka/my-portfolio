"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { experience } from "@/data/profile";
import { Reveal } from "@/components/Reveal";

export function Experience() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 sm:px-10">
      <Reveal className="relative mb-14">
        <span className="pointer-events-none absolute -top-10 left-0 select-none font-display text-[7rem] font-bold leading-none text-line/70 sm:text-[9rem]">
          02
        </span>
        <p className="relative font-mono text-xs uppercase tracking-[0.2em] text-muted">
          Experience
        </p>
        <p className="relative mt-3 max-w-2xl font-display text-2xl text-foreground sm:text-3xl">
          Five years, four teams, one habit: make the unglamorous parts correct.
        </p>
      </Reveal>

      <div className="border-t border-line">
        {experience.map((job, i) => {
          const open = openIndex === i;
          return (
            <Reveal key={job.company} delay={i * 0.04}>
              <div className="border-b border-line">
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? null : i)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <span className="font-display text-xl text-foreground sm:text-2xl">
                      {job.company}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-accent">
                      {job.role}
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-5">
                    <span className="hidden font-mono text-[11px] uppercase tracking-[0.15em] text-muted sm:inline">
                      {job.period}
                    </span>
                    <motion.span
                      animate={{ rotate: open ? 45 : 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="font-display text-2xl text-accent"
                    >
                      +
                    </motion.span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 pl-0 sm:pl-0">
                        <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted sm:hidden">
                          {job.period}
                        </span>
                        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:mt-0">
                          {job.summary}
                        </p>
                        <ul className="mt-4 flex max-w-2xl flex-col gap-2">
                          {job.highlights.map((point) => (
                            <li key={point} className="flex gap-3 text-sm leading-relaxed text-foreground/85">
                              <span className="mt-[9px] h-px w-3 shrink-0 bg-accent/60" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                          {job.stack.join(" · ")}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
