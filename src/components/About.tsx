import { profile, skills } from "@/data/profile";
import { Reveal } from "@/components/Reveal";
import { Marquee } from "@/components/Marquee";

const allSkills = Array.from(new Set(Object.values(skills).flat()));

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 sm:px-10">
      <Reveal className="relative mb-10">
        <span className="pointer-events-none absolute -top-10 left-0 select-none font-display text-[7rem] font-bold leading-none text-line/70 sm:text-[9rem]">
          01
        </span>
        <p className="relative font-mono text-xs uppercase tracking-[0.2em] text-muted">
          About
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <p className="max-w-3xl text-balance font-display text-2xl leading-snug text-foreground sm:text-3xl lg:text-4xl">
          {profile.bio}
        </p>
      </Reveal>

      <Reveal delay={0.15} className="mt-14">
        <Marquee items={allSkills} />
      </Reveal>
    </section>
  );
}
