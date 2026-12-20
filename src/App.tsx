import { useEffect, useState, useRef } from 'react';
import Lenis from 'lenis';
import { Background } from './components/Background';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Timeline } from './components/Timeline';
import { Certificates } from './components/Certificates';
import { Contact } from './components/Contact';
import { Github, Linkedin, Mail } from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const isNavigatingRef = useRef(false);
  const navTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleNavSelect = (sectionId: string) => {
    setActiveSection(sectionId);
    isNavigatingRef.current = true;
    if (navTimeoutRef.current) {
      clearTimeout(navTimeoutRef.current);
    }
    navTimeoutRef.current = setTimeout(() => {
      isNavigatingRef.current = false;
    }, 900);
  };

  // Initialize Lenis smooth scroll with optimized responsive parameters
  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.9,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    (window as any).__lenis = lenis;

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };

    requestAnimationFrame(raf);

    return () => {
      delete (window as any).__lenis;
      lenis.destroy();
    };
  }, []);

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (isNavigatingRef.current) return;

      // Check if user is scrolled near bottom of page
      const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 120;

      if (isAtBottom) {
        setActiveSection('contact');
        return;
      }

      const sections = [
        'hero',
        'about',
        'skills',
        'projects',
        'experience',
        'certifications',
        'contact',
      ];
      let current = 'hero';

      const certEl = document.getElementById('certifications');
      const contactEl = document.getElementById('contact');
      const certRect = certEl?.getBoundingClientRect();
      const contactRect = contactEl?.getBoundingClientRect();

      const isSideBySide =
        certRect &&
        contactRect &&
        Math.abs(certRect.top - contactRect.top) < 20;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 220 && rect.bottom >= 120) {
            if (isSideBySide && (sectionId === 'certifications' || sectionId === 'contact')) {
              setActiveSection((prev) => {
                if (prev === 'certifications' || prev === 'contact') {
                  return prev;
                }
                return 'certifications';
              });
              return;
            }
            current = sectionId;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (navTimeoutRef.current) clearTimeout(navTimeoutRef.current);
    };
  }, []);

  return (
    <>
      {/* Dynamic Aurora Particle Canvas Background */}
      <Background />

      {/* Floating control bar */}
      <Navbar activeSection={activeSection} onNavClick={handleNavSelect} />

      <main className="w-full px-4 sm:px-6 md:px-8 py-10 max-w-full mx-auto z-10 relative overflow-visible flex flex-col gap-6">

        {/* Core Sections */}
        <Hero />

        <About />

        <Skills />

        <Projects />

        <Timeline />

        {/* Side-by-side Bento Row: Certifications (~60%) + Get In Touch (~40%) */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-6 max-w-[1400px] mx-auto w-full items-stretch my-2">
          <Certificates />
          <Contact />
        </div>

        {/* Dynamic footer copyright */}
        <footer className="w-full mt-8 pt-8 pb-10 text-center flex flex-col items-center gap-4 border-t border-black/[0.06]">
          <h3 className="font-display font-black text-2xl text-slate-950 leading-tight">
            Karri Naga Hari Kiran Reddy
          </h3>
          <div className="text-[10px] font-display font-extrabold text-accent uppercase tracking-[2px]">
            Full Stack Developer | UI/UX Designer
          </div>
          <p className="text-xs text-slate-600 max-w-[450px] leading-relaxed">
            I craft clean, fast, and modern web experiences. Passionate about frontend, backend, UI/UX, and building creative digital products.
          </p>

          <div className="flex items-center gap-3 mt-2">
            <a
              href="https://linkedin.com/in/harireddy-developer"
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn"
              className="w-10 h-10 rounded-full border border-black/5 text-slate-500 hover:text-slate-800 flex items-center justify-center bg-black/[0.03] hover:bg-accent-blue/20 hover:border-accent-blue/30 transition-all duration-300"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="mailto:harireddykarri28@gmail.com"
              title="Email"
              className="w-10 h-10 rounded-full border border-black/5 text-slate-500 hover:text-slate-800 flex items-center justify-center bg-black/[0.03] hover:bg-accent-blue/20 hover:border-accent-blue/30 transition-all duration-300"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/harireddy2824"
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub"
              className="w-10 h-10 rounded-full border border-black/5 text-slate-500 hover:text-slate-800 flex items-center justify-center bg-black/[0.03] hover:bg-accent-blue/20 hover:border-accent-blue/30 transition-all duration-300"
            >
              <Github className="w-4 h-4" />
            </a>
          </div>

          <div className="text-[10px] font-display font-extrabold text-slate-500 mt-4 tracking-wider uppercase">
            &copy; {new Date().getFullYear()} Hari Reddy &mdash; All Rights Reserved.
          </div>
        </footer>
      </main>
    </>
  );
}

export default App;
