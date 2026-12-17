import { HiBadgeCheck, HiDocumentText, HiExternalLink, HiStar } from "react-icons/hi";
import { CERTIFICATIONS, PUBLICATION, RECOGNITION } from "../constants";
import { Reveal, SectionHeading } from "./ui";

const Research = () => (
  <section id="research" className="scroll-mt-24 py-24">
    <SectionHeading eyebrow="05 · Research & recognition" title="Publication, awards and certifications." />

    <Reveal>
      <a
        href={PUBLICATION.link}
        target="_blank"
        rel="noopener noreferrer"
        className="group block rounded-3xl border border-white/10 bg-gradient-to-br from-violet-500/10 via-transparent to-cyan-400/5 p-8 transition hover:border-violet-400/30"
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-violet-500/15 text-violet-200">
            <HiDocumentText size={24} />
          </span>
          <div className="flex-1">
            <p className="font-mono text-xs uppercase tracking-wider text-violet-300">
              {PUBLICATION.role} · {PUBLICATION.venue}
            </p>
            <h3 className="mt-2 text-xl font-semibold leading-snug text-white">{PUBLICATION.title}</h3>
            <p className="mt-3 text-sm text-neutral-400">{PUBLICATION.note}</p>
            <p className="mt-4 inline-flex items-center gap-1.5 text-sm text-cyan-300 group-hover:underline">
              Read on IEEE Xplore <HiExternalLink />
            </p>
          </div>
        </div>
      </a>
    </Reveal>

    <div className="mt-6 grid gap-6 lg:grid-cols-2">
      <Reveal delay={0.05}>
        <div className="h-full rounded-3xl border border-white/10 bg-white/[0.03] p-7">
          <p className="mb-5 flex items-center gap-2 font-medium text-white">
            <HiStar className="text-amber-300" /> Recognition
          </p>
          <ul className="space-y-4">
            {RECOGNITION.map((r) => (
              <li key={r.title} className="flex flex-col border-b border-white/5 pb-4 last:border-0 last:pb-0">
                <span className="text-sm font-medium text-neutral-200">{r.title}</span>
                <span className="text-sm text-neutral-500">{r.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="h-full rounded-3xl border border-white/10 bg-white/[0.03] p-7">
          <p className="mb-5 flex items-center gap-2 font-medium text-white">
            <HiBadgeCheck className="text-cyan-300" /> Certifications
          </p>
          <ul className="space-y-4">
            {CERTIFICATIONS.map((c) => (
              <li key={c.title} className="flex items-center justify-between gap-4 border-b border-white/5 pb-4 last:border-0 last:pb-0">
                <span className="text-sm text-neutral-200">{c.title}</span>
                {c.year && <span className="font-mono text-xs text-neutral-500">{c.year}</span>}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </div>
  </section>
);

export default Research;
