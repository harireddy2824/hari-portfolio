import React from 'react';
import { motion, type Variants } from 'motion/react';
import { Sparkles, ArrowUpRight, Download, Github, Linkedin, Code2, Palette, Cpu } from 'lucide-react';

export const Hero: React.FC = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-[85vh] lg:min-h-[88vh] flex flex-col justify-center pt-24 sm:pt-28 pb-12 px-4 sm:px-6 lg:px-8 z-10 overflow-hidden"
    >
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-8 lg:gap-10 items-center">
        
        {/* LEFT COLUMN: Identity & Personal Introduction (~59% width) */}
        <motion.div
          className="flex flex-col gap-5 sm:gap-6 text-left z-10"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Welcome Badge */}
          <motion.div variants={itemVariants} className="flex items-center">
            <div className="inline-flex items-center gap-2 py-1.5 px-3.5 rounded-full bg-white/70 border border-white/80 shadow-[0_2px_10px_rgba(0,0,0,0.03)] backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-accent" />
              <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-widest text-slate-700">
                WELCOME TO MY DIGITAL WORKSPACE
              </span>
            </div>
          </motion.div>

          {/* Name Typography (Strictly 2 Visual Lines on Desktop) */}
          <motion.div variants={itemVariants} className="flex flex-col gap-1">
            <h1 className="font-display font-black text-3xl sm:text-5xl md:text-6xl lg:text-[58px] xl:text-[64px] leading-[1.0] tracking-tight uppercase">
              <span className="block text-slate-950 sm:whitespace-nowrap">
                KARRI NAGA HARI
              </span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-accent via-accent-blue to-accent-cyan sm:whitespace-nowrap">
                KIRAN REDDY
              </span>
            </h1>
          </motion.div>

          {/* Primary Brand Line */}
          <motion.div variants={itemVariants}>
            <p className="text-base sm:text-xl lg:text-2xl font-display font-black tracking-[0.18em] uppercase flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="text-accent">AI</span>
              <span className="text-slate-300 font-light">&times;</span>
              <span className="text-accent-blue">ENGINEERING</span>
              <span className="text-slate-300 font-light">&times;</span>
              <span className="text-accent-cyan">DESIGN</span>
            </p>
          </motion.div>

          {/* Role Line */}
          <motion.div variants={itemVariants}>
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-slate-500">
              Frontend Developer &nbsp;&bull;&nbsp; AI-Assisted Development &nbsp;&bull;&nbsp; MERN &amp; GenAI
            </p>
          </motion.div>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-sm sm:text-base leading-relaxed text-slate-600 font-sans font-normal max-w-[600px]"
          >
            I build intelligent web experiences combining modern engineering, AI, and thoughtful product design.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href="#projects"
              className="px-6 py-3.5 rounded-full text-xs font-extrabold tracking-wider uppercase text-white bg-gradient-to-r from-accent to-accent-blue shadow-lg shadow-purple-500/25 hover:shadow-purple-500/35 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 flex items-center gap-2"
            >
              VIEW PROJECTS
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href="/Naga_Hari_Kiran_Reddy_Resume.pdf"
              download="Naga_Hari_Kiran_Reddy_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-full text-xs font-extrabold tracking-wider uppercase text-slate-800 bg-white/60 border border-white/90 shadow-sm backdrop-blur-md hover:bg-white/90 hover:border-slate-300 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 flex items-center gap-2"
            >
              <Download className="w-3.5 h-3.5 text-accent" />
              DOWNLOAD RESUME
            </a>
          </motion.div>

          {/* Social Links with Divider */}
          <motion.div variants={itemVariants} className="flex flex-col gap-3 pt-4 border-t border-slate-900/[0.06] max-w-[420px]">
            <div className="flex items-center gap-4 text-xs font-bold text-slate-600">
              <a
                href="https://github.com/harireddy2824"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-accent transition-colors duration-200"
              >
                <Github className="w-4 h-4 text-slate-700" />
                <span>GitHub</span>
              </a>
              <span className="text-slate-300 font-light">&bull;</span>
              <a
                href="https://linkedin.com/in/harireddy-developer"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-accent-blue transition-colors duration-200"
              >
                <Linkedin className="w-4 h-4 text-slate-700" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT COLUMN: Abstract AI x Engineering x Design Visual System (~41% width, shifted 3-5% inward) */}
        <motion.div
          className="relative w-full aspect-square max-w-[480px] lg:max-w-none mx-auto lg:-translate-x-6 flex items-center justify-center min-h-[400px] sm:min-h-[460px]"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Unified Large Soft Radial Ambient Glow (Lavender/Purple/Light Blue) */}
          <div className="absolute inset-0 -z-10 rounded-full bg-gradient-to-tr from-purple-400/22 via-indigo-400/18 to-sky-300/15 blur-[100px] pointer-events-none" />

          {/* Technical Dot Grid Background Texture */}
          <div
            className="absolute inset-4 -z-10 opacity-30 rounded-3xl pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(circle, rgba(139, 92, 246, 0.25) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          {/* Faint Background Typography Texture */}
          <div className="absolute inset-0 -z-10 select-none pointer-events-none font-display font-black uppercase text-slate-950/[0.05] tracking-tight">
            <span className="absolute top-2 right-6 text-6xl sm:text-7xl font-black">AI</span>
            <span className="absolute top-1/2 left-0 -translate-y-1/2 text-6xl sm:text-7xl font-black">BUILD</span>
            <span className="absolute bottom-6 right-4 text-6xl sm:text-7xl font-black">DESIGN</span>
          </div>

          {/* Orbital / Network SVG Rings and Connecting Lines */}
          <svg className="absolute inset-0 w-full h-full -z-10 pointer-events-none overflow-visible" viewBox="0 0 500 500">
            {/* Outer Orbit Path */}
            <circle
              cx="250"
              cy="250"
              r="190"
              fill="none"
              stroke="rgba(139, 92, 246, 0.12)"
              strokeWidth="1.5"
              strokeDasharray="4 6"
            />
            {/* Inner Ring */}
            <circle
              cx="250"
              cy="250"
              r="130"
              fill="none"
              stroke="rgba(99, 102, 241, 0.15)"
              strokeWidth="1"
            />
            
            {/* Curved Connection Path: AI -> BUILD -> DESIGN */}
            <path
              d="M 330 130 Q 250 200 190 250 T 330 380"
              fill="none"
              stroke="url(#purpleGradientPath)"
              strokeWidth="2"
              strokeDasharray="6 4"
            />

            <defs>
              <linearGradient id="purpleGradientPath" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.6" />
                <stop offset="50%" stopColor="#6366f1" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.6" />
              </linearGradient>
            </defs>

            {/* Glowing Connection Nodes */}
            <circle cx="330" cy="130" r="5" fill="#8b5cf6" className="animate-pulse" />
            <circle cx="190" cy="250" r="6" fill="#6366f1" />
            <circle cx="330" cy="380" r="5" fill="#06b6d4" className="animate-pulse" />

            <circle cx="210" cy="150" r="3" fill="#8b5cf6" opacity="0.6" />
            <circle cx="370" cy="230" r="4" fill="#06b6d4" opacity="0.7" />
            <circle cx="150" cy="340" r="3" fill="#6366f1" opacity="0.5" />
          </svg>

          {/* CENTRAL NETWORK OF GLASS CARDS */}
          <div className="relative w-full h-full flex flex-col justify-between p-4 sm:p-6">

            {/* CARD 1: AI (Upper Area) */}
            <motion.div
              className="self-end mr-2 sm:mr-6 w-[200px] sm:w-[220px] rounded-2xl p-4 bg-white/60 backdrop-blur-[24px] [backdrop-filter:blur(24px)_saturate(150%)] border border-white/80 shadow-[0_12px_32px_rgba(139,92,246,0.08),inset_0_1px_0_0_rgba(255,255,255,0.9)] flex items-center gap-3.5"
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-accent shrink-0">
                <Cpu className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black text-sm text-slate-900 tracking-wider uppercase">AI</span>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">GENAI / ML</span>
                <span className="w-6 h-0.5 bg-accent/40 rounded-full mt-1.5" />
              </div>
            </motion.div>

            {/* CARD 2: BUILD (Center Area - Main Prominent Card) */}
            <motion.div
              className="self-start ml-2 sm:ml-6 w-[220px] sm:w-[250px] rounded-2xl p-4 sm:p-5 bg-white/70 backdrop-blur-[28px] [backdrop-filter:blur(28px)_saturate(160%)] border border-white/90 shadow-[0_16px_40px_rgba(99,102,241,0.12),inset_0_1px_0_0_rgba(255,255,255,0.95)] flex items-center gap-4 z-10"
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            >
              <div className="w-11 h-11 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-accent-blue shrink-0">
                <Code2 className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black text-base text-slate-900 tracking-wider uppercase">BUILD</span>
                <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mt-0.5">REACT &bull; NODE</span>
                <span className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider">MONGODB</span>
                <span className="w-8 h-0.5 bg-accent-blue/50 rounded-full mt-1.5" />
              </div>
            </motion.div>

            {/* CARD 3: DESIGN (Lower Area) */}
            <motion.div
              className="self-end mr-4 sm:mr-10 w-[200px] sm:w-[230px] rounded-2xl p-4 bg-white/60 backdrop-blur-[24px] [backdrop-filter:blur(24px)_saturate(150%)] border border-white/80 shadow-[0_12px_32px_rgba(6,182,212,0.08),inset_0_1px_0_0_rgba(255,255,255,0.9)] flex items-center gap-3.5"
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            >
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-accent-cyan shrink-0">
                <Palette className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black text-sm text-slate-900 tracking-wider uppercase">DESIGN</span>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">FIGMA &bull; UI/UX</span>
                <span className="w-6 h-0.5 bg-accent-cyan/40 rounded-full mt-1.5" />
              </div>
            </motion.div>

            {/* STATUS BADGE: CURRENT FOCUS (Bottom-Right Area) */}
            <motion.div
              className="self-center mt-2 inline-flex items-center gap-2 py-1.5 px-3.5 rounded-full bg-white/80 border border-white/90 shadow-[0_4px_16px_rgba(0,0,0,0.04)] backdrop-blur-md"
              animate={{ opacity: [0.85, 1, 0.85] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-700">
                BUILDING WITH AI
              </span>
            </motion.div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};
