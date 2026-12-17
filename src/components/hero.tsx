import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiArrowRight, HiLocationMarker } from "react-icons/hi";
import profilepic from "../assets/pic-b.jpeg";
import { PROFILE, STATS } from "../constants";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

const Hero = () => (
  <section id="home" className="relative pt-32 pb-20 sm:pt-40">
    <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
      <div>
        <motion.div {...fade(0)} className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          {PROFILE.status}
        </motion.div>

        <motion.p {...fade(0.05)} className="mb-3 font-mono text-sm text-violet-300">
          Hi, I'm {PROFILE.name} · {PROFILE.role}
        </motion.p>

        <motion.h1 {...fade(0.1)} className="text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
          I build{" "}
          <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
            AI agents and data systems
          </span>{" "}
          that work outside the notebook.
        </motion.h1>

        <motion.p {...fade(0.2)} className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-400">
          {PROFILE.intro}
        </motion.p>

        <motion.div {...fade(0.3)} className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-violet-500/25 transition hover:shadow-violet-500/40"
          >
            View my work
            <HiArrowRight className="transition group-hover:translate-x-0.5" />
          </a>
          <a href="#contact" className="rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition hover:border-white/30 hover:bg-white/5">
            Contact me
          </a>
          <div className="ml-1 flex items-center gap-4 text-neutral-400">
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-white">
              <FaGithub size={22} />
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-white">
              <FaLinkedin size={22} />
            </a>
          </div>
        </motion.div>

        <motion.p {...fade(0.35)} className="mt-6 flex items-center gap-1.5 text-sm text-neutral-500">
          <HiLocationMarker /> {PROFILE.location}
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative mx-auto w-full max-w-sm"
      >
        <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-violet-600/30 via-fuchsia-500/10 to-cyan-400/30 blur-2xl" />
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-2">
          <img src={profilepic} alt="Annie Mahajan" className="aspect-[4/4.3] w-full rounded-[1.6rem] object-cover" />
        </div>
        <div className="absolute -bottom-5 left-3 sm:-left-5 rounded-2xl border border-white/10 bg-[#0d0d16]/90 px-4 py-3 shadow-xl backdrop-blur">
          <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">Currently building</p>
          <p className="text-sm font-medium text-white">Agentic AI · RAG · Data platforms</p>
        </div>
      </motion.div>
    </div>

    <motion.div {...fade(0.45)} className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-4">
      {STATS.map((s) => (
        <div key={s.label} className="bg-[#0b0b13] px-6 py-6 text-center">
          <p className="text-3xl font-semibold text-white">{s.value}</p>
          <p className="mt-1 text-sm text-neutral-500">{s.label}</p>
        </div>
      ))}
    </motion.div>
  </section>
);

export default Hero;
