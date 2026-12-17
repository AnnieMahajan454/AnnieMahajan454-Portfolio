import { motion } from "framer-motion";
import type { ReactNode } from "react";

export const Reveal = ({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

export const SectionHeading = ({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) => (
  <Reveal className="mb-12 max-w-2xl">
    <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-violet-300/80">{eyebrow}</p>
    <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
    {sub && <p className="mt-4 text-base leading-relaxed text-neutral-400">{sub}</p>}
  </Reveal>
);

export const Chip = ({ children, tone = "default" }: { children: ReactNode; tone?: "default" | "accent" }) => (
  <span
    className={
      tone === "accent"
        ? "rounded-full border border-violet-400/30 bg-violet-400/10 px-3 py-1 text-xs font-medium text-violet-200"
        : "rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-neutral-300"
    }
  >
    {children}
  </span>
);
