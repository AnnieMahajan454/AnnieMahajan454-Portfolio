import { Analytics } from "@vercel/analytics/react";
import Navbar from "./components/navbar";
import Hero from "./components/hero";
import About from "./components/about";
import Skills from "./components/skills";
import Projects from "./components/projects";
import Experience from "./components/experience";
import Research from "./components/research";
import Contact from "./components/contact";

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#07070c] text-neutral-300 antialiased selection:bg-violet-400/30 selection:text-white">
      {/* background: soft glows + faint grid */}
      <div className="pointer-events-none fixed inset-0 -z-0">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[120px]" />
        <div className="absolute top-[40%] -right-40 h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      </div>

      <Navbar />
      <main className="relative mx-auto max-w-6xl px-6">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Research />
        <Contact />
      </main>
      <Analytics />
    </div>
  );
}

export default App;
