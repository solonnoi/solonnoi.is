import { useEffect, useState } from "react";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Terminal from "@/components/Terminal";
import DroneGame from "@/components/DroneGame";
import SignalGame from "@/components/SignalGame";
import Play from "@/components/Play";

const Index = () => {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [gameOpen, setGameOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);

  // Easter egg: press ` (backtick) anywhere to toggle the hidden terminal.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target?.isContentEditable;
      if (e.key === "`" && !typing && !gameOpen && !quizOpen) {
        e.preventDefault();
        setTerminalOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [gameOpen, quizOpen]);

  return (
    <div className="min-h-screen text-[var(--text-primary)]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-[var(--accent-foreground)]"
      >
        Skip to content
      </a>

      <Nav />

      <main id="main">
        <span id="top" aria-hidden="true" />
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Education />
        <Skills />
        <Play onStart={() => setQuizOpen(true)} />
        <Contact />
      </main>

      <Footer onOpenTerminal={() => setTerminalOpen(true)} />

      <Terminal
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onLaunchGame={() => {
          setTerminalOpen(false);
          setGameOpen(true);
        }}
        onLaunchQuiz={() => {
          setTerminalOpen(false);
          setQuizOpen(true);
        }}
      />
      <DroneGame open={gameOpen} onClose={() => setGameOpen(false)} />
      <SignalGame open={quizOpen} onClose={() => setQuizOpen(false)} />
    </div>
  );
};

export default Index;
