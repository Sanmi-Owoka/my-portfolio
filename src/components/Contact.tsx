"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/Reveal";
import { MagneticLink } from "@/components/MagneticLink";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-28 sm:px-10">
      <Reveal className="relative">
        <span className="pointer-events-none absolute -top-10 left-0 select-none font-display text-[7rem] font-bold leading-none text-line/70 sm:text-[9rem]">
          04
        </span>
        <p className="relative font-mono text-xs uppercase tracking-[0.2em] text-muted">
          Contact
        </p>

        <p className="relative mt-4 max-w-2xl text-balance font-display text-3xl leading-tight text-foreground sm:text-5xl">
          Open to new backend roles. Email is the fastest way to reach me.
        </p>

        <motion.div whileHover="hover" initial="rest" className="relative mt-10 inline-block">
          <MagneticLink
            href={profile.links.email}
            strength={0.3}
            className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full bg-foreground px-7 py-4 font-mono text-sm uppercase tracking-[0.15em] text-background"
          >
            <motion.span
              variants={{ rest: { y: "100%" }, hover: { y: "0%" } }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 bg-accent"
            />
            <span className="relative z-10">{profile.email}</span>
            <motion.span
              variants={{ rest: { x: 0 }, hover: { x: 4 } }}
              className="relative z-10"
            >
              →
            </motion.span>
          </MagneticLink>
        </motion.div>
      </Reveal>
    </section>
  );
}
