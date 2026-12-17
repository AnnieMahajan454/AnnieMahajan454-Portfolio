import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { HiArrowRight, HiExternalLink, HiStar } from "react-icons/hi";
import { Category, PROJECTS, Project } from "../constants";
import { Chip, SectionHeading } from "./ui";

const FILTERS: ("All" | Category)[] = ["All", "AI & LLM", "Data Engineering", "Backend", "Analytics"];

const Flow = ({ steps }: { steps: string[] }) => (
  <div className="flex flex-wrap items-center gap-1.5">
    {steps.map((s, i) => (
      <span key={s} className="flex items-center gap-1.5">
        <span className="rounded-md border border-white/10 bg-[#0b0b13] px-2.5 py-1 font-mono text-[11px] text-neutral-300">{s}</span>
        {i < steps.length - 1 && <HiArrowRight className="text-violet-400/70" size={12} />}
      </span>
    ))}
  </div>
);

const ProjectCard = ({ p, index }: { p: Project; index: number }) => {
  const featured = index < 2 && !!p.image;
  return (
    <motion.article
      id={p.id}
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.4 }}
      className={`scroll-mt-28 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] ${featured ? "lg:col-span-2" : ""}`}
    >
      <div className={featured ? "grid lg:grid-cols-[1.05fr_1fr]" : ""}>
        {p.image && (
          <div className={`relative overflow-hidden ${p.imageBg === "light" ? "bg-white" : "bg-[#0b0b13]"} ${featured ? "lg:order-2 lg:min-h-[420px]" : ""}`}>
            <img
              src={p.image}
              alt={`${p.title} screenshot`}
              loading="lazy"
              className={`w-full ${p.imageFit === "contain" ? "object-contain p-4" : "object-cover object-top"} ${featured ? "h-72 lg:absolute lg:inset-0 lg:h-full" : "h-56"}`}
            />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
          </div>
        )}

        <div className="flex flex-col p-6 sm:p-8">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            {p.categories.map((c) => (
              <Chip key={c} tone="accent">
                {c}
              </Chip>
            ))}
            {p.live && (
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Live
              </span>
            )}
            {p.badge && (
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/25 bg-amber-400/10 px-3 py-1 text-xs font-medium text-amber-200">
                <HiStar /> {p.badge}
              </span>
            )}
          </div>

          <h3 className="text-2xl font-semibold tracking-tight text-white">{p.title}</h3>
          <p className="mt-2 text-neutral-400">{p.tagline}</p>

          <div className="mt-6">
            <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-neutral-500">Architecture</p>
            <Flow steps={p.flow} />
          </div>

          <div className="mt-6">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-neutral-500">How I built it</p>
            <ul className="space-y-2.5">
              {p.built.map((b) => (
                <li key={b.slice(0, 24)} className="flex gap-3 text-sm leading-relaxed text-neutral-300">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-violet-400 to-cyan-300" />
                  {b}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3">
            {p.results.map((r) => (
              <div key={r.label} className="rounded-xl border border-white/10 bg-[#0b0b13] p-3">
                <p className="text-lg font-semibold text-white">{r.value}</p>
                <p className="mt-0.5 text-[11px] leading-snug text-neutral-500">{r.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {p.stack.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-3 pt-1">
            {p.live && (
              <a
                href={p.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-neutral-900 transition hover:bg-violet-100"
              >
                <HiExternalLink /> Live demo
              </a>
            )}
            <a
              href={p.code}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white transition hover:border-white/30 hover:bg-white/5"
            >
              <FaGithub /> Source code
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

const Projects = () => {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const list = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(filter));

  return (
    <section id="projects" className="scroll-mt-24 py-24">
      <SectionHeading
        eyebrow="03 · Projects"
        title="Selected work, with the implementation behind it."
        sub="Each project shows the architecture, the engineering decisions and the results measured in its repository. Three of them are live."
      />

      <div className="mb-8 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-2 text-sm transition ${
              filter === f ? "bg-white text-neutral-900" : "border border-white/10 text-neutral-400 hover:border-white/25 hover:text-white"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-6 lg:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <ProjectCard key={p.id} p={p} index={filter === "All" ? i : 99} />
          ))}
        </AnimatePresence>
      </motion.div>

      <div className="mt-10 text-center">
        <a
          href="https://github.com/AnnieMahajan454?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-neutral-400 transition hover:text-white"
        >
          <FaGithub /> More on GitHub <HiArrowRight />
        </a>
      </div>
    </section>
  );
};

export default Projects;
