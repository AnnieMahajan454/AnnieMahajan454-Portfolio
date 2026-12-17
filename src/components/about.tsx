import { HiAcademicCap, HiCheckCircle } from "react-icons/hi";
import { ABOUT, FOCUS } from "../constants";
import { Reveal, SectionHeading } from "./ui";

const About = () => (
  <section id="about" className="scroll-mt-24 py-24">
    <SectionHeading eyebrow="01 · About" title="Engineer first, with an eye on the business problem." />
    <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
      <Reveal className="space-y-5 text-lg leading-relaxed text-neutral-400">
        {ABOUT.map((p) => (
          <p key={p.slice(0, 20)}>{p}</p>
        ))}
      </Reveal>

      <Reveal delay={0.1} className="space-y-5">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <div className="mb-4 flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-500/15 text-violet-300">
              <HiAcademicCap size={22} />
            </span>
            <div>
              <p className="font-medium text-white">Vellore Institute of Technology</p>
              <p className="text-sm text-neutral-500">B.Tech CSE (AI & Robotics) · 2023 – 2027</p>
            </div>
          </div>
          <p className="text-sm text-neutral-400">CGPA 8.48 / 10</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <p className="mb-4 font-mono text-xs uppercase tracking-wider text-neutral-500">What I work on</p>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {FOCUS.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-neutral-300">
                <HiCheckCircle className="mt-0.5 shrink-0 text-cyan-300" /> {f}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </div>
  </section>
);

export default About;
