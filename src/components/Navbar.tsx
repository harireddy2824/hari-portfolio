import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X, FileText } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onNavClick?: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    document.documentElement.classList.remove('dark');
    document.body.classList.remove('dark');
    localStorage.removeItem('site-theme');

    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'ABOUT', href: '#about' },
    { name: 'SKILLS', href: '#skills' },
    { name: 'PROJECTS', href: '#projects' },
    { name: 'JOURNEY', href: '#experience' },
    { name: 'CERTIFICATIONS', href: '#certifications' },
    { name: 'CONTACT', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const targetId = href.replace('#', '');
      if (onNavClick) {
        onNavClick(targetId);
      }
      const element = document.getElementById(targetId);
      if (element) {
        const lenis = (window as any).__lenis;
        if (lenis) {
          lenis.scrollTo(element, { offset: -90 });
        } else {
          element.scrollIntoView({ behavior: 'smooth' });
        }
        window.history.pushState(null, '', href);
      }
    }
  };

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 w-[92%] md:w-auto max-w-fit z-50 transition-all duration-300">
      {/* Subtle purple ambient glow behind the navbar */}
      <div className="absolute inset-0 -z-10 rounded-full bg-purple-500/15 blur-xl pointer-events-none" />

      <motion.div
        whileHover={{ scale: 1.018 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className={`w-full md:w-auto rounded-full px-3.5 py-1.5 flex items-center justify-between md:justify-start gap-1 sm:gap-3 border border-white/60 transition-all duration-300 ${isScrolled
          ? 'bg-white/70 backdrop-blur-[28px] hover:backdrop-blur-[32px] [backdrop-filter:blur(28px)_saturate(160%)] shadow-[0_10px_30px_rgba(0,0,0,0.06),inset_0_1px_0_0_rgba(255,255,255,0.9)] hover:shadow-[0_14px_38px_rgba(139,92,246,0.12)]'
          : 'bg-white/60 backdrop-blur-[20px] hover:backdrop-blur-[28px] [backdrop-filter:blur(20px)_saturate(140%)] shadow-[0_6px_24px_rgba(0,0,0,0.04),inset_0_1px_0_0_rgba(255,255,255,0.8)] hover:shadow-[0_12px_32px_rgba(139,92,246,0.1)]'
          }`}
      >
        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-0.5 lg:gap-1 relative">
          {navLinks.map((link) => {
            const sectionId = link.href.replace('#', '');
            const isActive = activeSection === sectionId;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`font-sans text-[10.5px] font-bold tracking-wider py-1 px-2.5 rounded-full relative transition-colors duration-200 ${isActive
                  ? 'text-accent font-extrabold'
                  : 'text-slate-600 hover:text-accent hover:bg-purple-500/10'
                  }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavPill"
                    className="absolute inset-0 bg-purple-500/10 border border-purple-500/20 rounded-full shadow-[0_0_12px_rgba(139,92,246,0.15)] -z-10"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Separator line between nav and resume CTA on desktop */}
        <span className="hidden md:block w-[1px] h-4 bg-slate-300/50 my-auto" />

        {/* Desktop Resume CTA */}
        <div className="hidden md:flex items-center">
          <a
            href="/Naga_Hari_Kiran_Reddy_Resume.pdf"
            download="Naga_Hari_Kiran_Reddy_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-1 rounded-full text-[11px] font-bold tracking-wider text-white bg-gradient-to-r from-accent to-accent-blue shadow-sm hover:shadow-purple-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center gap-1.5"
          >
            <FileText className="w-3 h-3" />
            RESUME
          </a>
        </div>

        {/* Mobile Navbar Header */}
        <div className="flex md:hidden items-center justify-between w-full gap-3">
          <a
            href="/Naga_Hari_Kiran_Reddy_Resume.pdf"
            download="Naga_Hari_Kiran_Reddy_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 rounded-full text-[11px] font-bold tracking-wider text-white bg-gradient-to-r from-accent to-accent-blue shadow-sm flex items-center gap-1.5"
          >
            <FileText className="w-3 h-3" />
            RESUME
          </a>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer border border-white/60 bg-white/50 text-slate-700 hover:bg-white/80 transition-all duration-200"
            aria-label="Toggle mobile menu"
          >
            {isOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Mobile glassmorphism nav panel */}
        {isOpen && (
          <nav className="absolute top-[120%] left-0 w-full bg-white/80 backdrop-blur-[24px] [backdrop-filter:blur(24px)_saturate(150%)] border border-white/80 p-2.5 rounded-[22px] shadow-[0_16px_36px_rgba(0,0,0,0.08)] flex flex-col gap-1 md:hidden animate-fade-in z-50">
            {navLinks.map((link) => {
              const sectionId = link.href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    setIsOpen(false);
                    handleNavClick(e, link.href);
                  }}
                  className={`font-sans text-xs font-bold uppercase tracking-wider py-2 px-3 rounded-lg transition-all duration-200 relative ${isActive
                    ? 'text-accent font-extrabold'
                    : 'text-slate-700 hover:bg-white/50 hover:text-accent'
                    }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeMobileNavPill"
                      className="absolute inset-0 bg-purple-500/10 border border-purple-500/20 rounded-lg -z-10"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  {link.name}
                </a>
              );
            })}
          </nav>
        )}
      </motion.div>
    </header>
  );
};


