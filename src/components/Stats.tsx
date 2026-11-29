"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { motion } from "framer-motion";
import { Reveal } from "@/components/Reveal";

const stats = [
  { prefix: "", value: 5, suffix: "+", label: "Years of Experience" },
  { prefix: "#", value: 3, suffix: "", label: "Contributor Rank of 60+ Engineers" },
  { prefix: "", value: 1000, suffix: "+", label: "Commits Across 13 Repositories", format: true },
  { prefix: "", value: 7, suffix: "", label: "Production Platforms Shipped" },
];

function CountUp({
  value,
  prefix,
  suffix,
  format,
  delay = 0,
}: {
  value: number;
  prefix: string;
  suffix: string;
  format?: boolean;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduceMotion = useReducedMotion();
  const count = useMotionValue(reduceMotion ? value : 0);
  const rounded = useTransform(count, (v) =>
    format ? Math.round(v).toLocaleString("en-US") : String(Math.round(v)),
  );

  useEffect(() => {
    if (!inView || reduceMotion) return;
    const controls = animate(count, value, {
      duration: 1.4,
      delay,
      ease: [0.16, 1, 0.3, 1],
    });
    return () => controls.stop();
  }, [inView, reduceMotion, value, count, delay]);

  return (
    <span ref={ref}>
      {prefix}
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section className="mx-auto max-w-6xl px-6 sm:px-10">
      <Reveal className="grid grid-cols-2 border-t border-b border-line sm:grid-cols-4">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`px-4 py-8 sm:px-6 ${i % 2 === 1 ? "border-l" : ""} ${
              i >= 2 ? "border-t sm:border-t-0" : ""
            } ${i >= 1 ? "sm:border-l" : ""} border-line`}
          >
            <p className="font-display text-3xl text-accent sm:text-4xl">
              <CountUp
                value={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
                format={stat.format}
                delay={i * 0.15}
              />
            </p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
              {stat.label}
            </p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
