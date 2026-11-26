import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Strengths from "./components/Strengths";
import Weaknesses from "./components/Weaknesses";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import ParticleBackground from "./components/ParticleBackground";
import SectionTransition from "./components/SectionTransition";

function App() {
  return (
    <div className="relative isolate min-h-screen overflow-x-clip bg-[#0b1120] text-white">
      <ParticleBackground />

      <Navbar />

      <main className="relative z-10">
        <SectionTransition><Hero /></SectionTransition>
        <SectionTransition><About /></SectionTransition>
        <SectionTransition><Strengths /></SectionTransition>
        <SectionTransition><Weaknesses /></SectionTransition>
        <SectionTransition><Experience /></SectionTransition>
        <SectionTransition><Projects /></SectionTransition>
        <SectionTransition><Contact /></SectionTransition>
      </main>

      <footer className="relative z-10 border-t border-slate-800 py-6 text-center text-sm text-slate-500">
        © 2026 Juan Santa. Desarrollado con React & TypeScript.
      </footer>
    </div>
  );
}

export default App;
