"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { profile } from "@/data/profile";
import { withBasePath } from "@/lib/basePath";
import { MagneticLink } from "@/components/MagneticLink";

const wipe = {
  hidden: { clipPath: "inset(0 100% 0 0)" },
  show: (i: number) => ({
    clipPath: "inset(0 0% 0 0)",
    transition: { duration: 0.9, delay: 0.2 + i * 0.12, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -90]);
  const parallaxOpacity = useTransform(scrollYProgress, [0, 0.85], [1, reduceMotion ? 1 : 0.25]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative mx-auto max-w-6xl overflow-hidden px-6 pt-36 pb-28 sm:px-10 sm:pt-44"
    >
      <div className="grid-lines" />

      <motion.div style={{ y: parallaxY, opacity: parallaxOpacity }}>
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0}
          className="relative flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-50" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          Open to new roles — currently @ {profile.currentRole.company}
        </motion.p>

        <h1 className="relative mt-8 font-display text-[14vw] font-bold leading-[0.95] tracking-tight text-foreground sm:text-[6.5rem] lg:text-[7.5rem]">
          <motion.span variants={wipe} initial="hidden" animate="show" custom={0} className="block">
            Oluwasanmi
          </motion.span>
          <motion.span variants={wipe} initial="hidden" animate="show" custom={1} className="block text-accent">
            Owoka
          </motion.span>
        </h1>
      </motion.div>

      <div className="relative mt-10 grid gap-10 sm:grid-cols-[1fr_auto] sm:items-end">
        <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0.6} className="max-w-xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            Backend Engineer
          </p>
          <p className="mt-4 text-balance text-lg leading-relaxed text-muted sm:text-xl">
            {profile.tagline}
          </p>
          <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.1em] text-muted/70">
            Core Banking · Event-Driven Architecture · Multi-Tenant Platforms · Maker-Checker Systems
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.1em]">
            <MagneticLink
              href={withBasePath("/resume.pdf")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-full bg-foreground px-5 py-2.5 text-background"
            >
              Résumé
            </MagneticLink>
            <MagneticLink
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-full border border-line-strong px-5 py-2.5 text-foreground"
            >
              GitHub ↗
            </MagneticLink>
            <MagneticLink
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-full border border-line-strong px-5 py-2.5 text-foreground"
            >
              LinkedIn ↗
            </MagneticLink>
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.4}
          className="relative h-40 w-32 shrink-0 self-start justify-self-end sm:h-52 sm:w-40"
        >
          <div className="relative h-full w-full overflow-hidden rounded-sm">
            <Image
              src={withBasePath("/headshot.jpg")}
              alt={profile.name}
              fill
              sizes="200px"
              className="object-cover"
              priority
            />
          </div>
          {[
            "top-0 left-0 border-l-2 border-t-2",
            "top-0 right-0 border-r-2 border-t-2",
            "bottom-0 left-0 border-l-2 border-b-2",
            "bottom-0 right-0 border-r-2 border-b-2",
          ].map((pos) => (
            <span
              key={pos}
              className={`absolute h-4 w-4 border-accent ${pos} -m-1.5`}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
