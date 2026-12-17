import type { IconType } from "react-icons";
import { HiChartBar, HiChip, HiCode, HiCube, HiDatabase, HiServer, HiSparkles } from "react-icons/hi";
import { PROJECTS, SKILL_GROUPS, SkillGroup } from "../constants";
import { Reveal, SectionHeading } from "./ui";

const ICONS: Record<SkillGroup["icon"], IconType> = {
  ai: HiSparkles,
  ml: HiChip,
  data: HiDatabase,
  backend: HiServer,
  devops: HiCube,
  bi: HiChartBar,
  code: HiCode,
};

const titleOf = (id: string) => PROJECTS.find((p) => p.id === id)?.title.split(":")[0] ?? id;

const Skills = () => (
  <section id="skills" className="scroll-mt-24 py-24">
    <SectionHeading
      eyebrow="02 · Skills"
      title="Skills, and where I've used them."
      sub="Every group links to the projects where I implemented it, so you can check the code instead of taking a list on trust."
    />
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {SKILL_GROUPS.map((g, i) => {
        const Icon = ICONS[g.icon];
        return (
          <Reveal key={g.title} delay={(i % 3) * 0.06} className={i === SKILL_GROUPS.length - 1 && SKILL_GROUPS.length % 3 === 1 ? "sm:col-span-2 lg:col-span-3" : ""}>
            <div className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-violet-400/30 hover:bg-white/[0.05]">
              <div className="mb-4 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-400/10 text-violet-200">
                  <Icon size={20} />
                </span>
                <h3 className="font-semibold text-white">{g.title}</h3>
              </div>
              <div className="mb-5 flex flex-wrap gap-2">
                {g.skills.map((s) => (
                  <span key={s} className="rounded-md bg-white/[0.06] px-2.5 py-1 text-xs text-neutral-300">
                    {s}
                  </span>
                ))}
              </div>
              <div className="mt-auto border-t border-white/5 pt-4">
                <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-neutral-500">Implemented in</p>
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  {g.usedIn.map((id) => (
                    <a key={id} href={`#${id}`} className="text-xs text-cyan-300 underline-offset-4 hover:underline">
                      {titleOf(id)} →
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  </section>
);

export default Skills;
