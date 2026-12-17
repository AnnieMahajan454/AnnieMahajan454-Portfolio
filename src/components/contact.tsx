import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiLocationMarker, HiMail, HiPhone } from "react-icons/hi";
import { PROFILE } from "../constants";
import { Reveal } from "./ui";

const Contact = () => (
  <section id="contact" className="scroll-mt-24 py-24">
    <Reveal>
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-violet-600/20 via-[#0d0d16] to-cyan-500/10 p-10 text-center sm:p-16">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-violet-500/20 blur-3xl" />
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-violet-300/80">06 · Contact</p>
        <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Let's build something useful together.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-neutral-400">
          I'm looking for AI engineering, data and technology roles for 2027. If you have an opening, or just want to talk about a project, my inbox is open.
        </p>

        <a
          href={`mailto:${PROFILE.email}`}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-neutral-900 transition hover:bg-violet-100"
        >
          <HiMail size={18} /> {PROFILE.email}
        </a>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-neutral-400">
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white">
            <FaLinkedin /> LinkedIn
          </a>
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white">
            <FaGithub /> GitHub
          </a>
          <a href={`tel:${PROFILE.phone.replace(/-/g, "")}`} className="inline-flex items-center gap-2 hover:text-white">
            <HiPhone /> {PROFILE.phone}
          </a>
          <span className="inline-flex items-center gap-2">
            <HiLocationMarker /> {PROFILE.location}
          </span>
        </div>
      </div>
    </Reveal>

    <footer className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-8 text-xs text-neutral-600 sm:flex-row">
      <p>© {new Date().getFullYear()} Annie Mahajan</p>
      <p>Built with React, TypeScript, Tailwind CSS and Framer Motion</p>
    </footer>
  </section>
);

export default Contact;
