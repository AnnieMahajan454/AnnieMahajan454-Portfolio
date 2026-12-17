import { EXPERIENCES } from "../constants";
import { Chip, Reveal, SectionHeading } from "./ui";

const Experience = () => (
  <section id="experience" className="scroll-mt-24 py-24">
    <SectionHeading eyebrow="04 · Experience" title="Internships & leadership." />
    <div className="relative">
      <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-violet-400/60 via-white/10 to-transparent sm:left-[calc(12rem+7px)]" />
      <div className="space-y-12">
        {EXPERIENCES.map((e, i) => (
          <Reveal key={e.role} delay={i * 0.05}>
            <div className="relative grid gap-3 pl-8 sm:grid-cols-[12rem_1fr] sm:gap-10 sm:pl-0">
              <span className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-violet-400 bg-[#07070c] sm:left-[12rem]" />
              <div className="sm:pr-6 sm:text-right">
                <p className="font-mono text-xs text-neutral-500">{e.period}</p>
                <p className="mt-1 text-xs text-neutral-600">{e.location}</p>
              </div>
              <div className="sm:pl-8">
                <h3 className="text-lg font-semibold text-white">{e.role}</h3>
                <p className="text-sm text-violet-300">{e.company}</p>
                <ul className="mt-4 space-y-2">
                  {e.points.map((pt) => (
                    <li key={pt.slice(0, 24)} className="flex gap-3 text-sm leading-relaxed text-neutral-400">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-neutral-500" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {e.tags.map((t) => (
                    <Chip key={t}>{t}</Chip>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
