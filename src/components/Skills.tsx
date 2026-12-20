import React from 'react';
import { motion, type Variants } from 'motion/react';
import { Code2, Server, Database, GitBranch, PenTool, Sparkles } from 'lucide-react';

interface SkillCategory {
  num: string;
  title: string;
  icon: React.ReactNode;
  skills: string[];
  proficiency: string;
  proficiencyVal: number;
  badgeBg: string;
  colorClass: string;
  hoverGlow: string;
}

export const Skills: React.FC = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.05,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.45,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const topCategories: SkillCategory[] = [
    {
      num: '01',
      title: 'FRONTEND ARCHITECTURE',
      icon: <Code2 className="w-4 h-4 text-cyan-600" />,
      skills: ['HTML5 & CSS3', 'JavaScript (ES6+)', 'React.js', 'Tailwind CSS', 'Bootstrap'],
      proficiency: '95%',
      proficiencyVal: 95,
      badgeBg: 'bg-cyan-500/10 border-cyan-500/20 text-cyan-700',
      colorClass: 'text-cyan-600',
      hoverGlow: 'hover:border-cyan-500/30 hover:shadow-[0_10px_28px_rgba(6,182,212,0.1)]',
    },
    {
      num: '02',
      title: 'BACKEND SERVICES',
      icon: <Server className="w-4 h-4 text-purple-600" />,
      skills: ['Node.js', 'Express.js', 'Python', 'REST APIs'],
      proficiency: '90%',
      proficiencyVal: 90,
      badgeBg: 'bg-purple-500/10 border-purple-500/20 text-purple-700',
      colorClass: 'text-purple-600',
      hoverGlow: 'hover:border-purple-500/30 hover:shadow-[0_10px_28px_rgba(139,92,246,0.1)]',
    },
    {
      num: '03',
      title: 'DATABASES & SYSTEMS',
      icon: <Database className="w-4 h-4 text-emerald-600" />,
      skills: ['MongoDB', 'SQL', 'Database Design', 'Data Modeling'],
      proficiency: '85%',
      proficiencyVal: 85,
      badgeBg: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-700',
      colorClass: 'text-emerald-600',
      hoverGlow: 'hover:border-emerald-500/30 hover:shadow-[0_10px_28px_rgba(16,185,129,0.1)]',
    },
    {
      num: '04',
      title: 'DEVELOPER TOOLFLOW',
      icon: <GitBranch className="w-4 h-4 text-amber-600" />,
      skills: ['Git', 'GitHub', 'VS Code', 'Vite', 'NPM'],
      proficiency: '90%',
      proficiencyVal: 90,
      badgeBg: 'bg-amber-500/10 border-amber-500/20 text-amber-700',
      colorClass: 'text-amber-600',
      hoverGlow: 'hover:border-amber-500/30 hover:shadow-[0_10px_28px_rgba(245,158,11,0.1)]',
    },
  ];

  const bottomCategories: SkillCategory[] = [
    {
      num: '05',
      title: 'UI/UX PROTOTYPING',
      icon: <PenTool className="w-4 h-4 text-pink-600" />,
      skills: ['Figma', 'Wireframing', 'Responsive Layouts', 'Design Systems', 'Prototyping'],
      proficiency: '90%',
      proficiencyVal: 90,
      badgeBg: 'bg-pink-500/10 border-pink-500/20 text-pink-700',
      colorClass: 'text-pink-600',
      hoverGlow: 'hover:border-pink-500/30 hover:shadow-[0_10px_28px_rgba(236,72,153,0.1)]',
    },
    {
      num: '06',
      title: 'INTELLIGENT SYSTEMS',
      icon: <Sparkles className="w-4 h-4 text-indigo-600" />,
      skills: ['Generative AI', 'Prompt Engineering', 'AI API Integration', 'Google Gemini API', 'Machine Learning'],
      proficiency: '90%',
      proficiencyVal: 90,
      badgeBg: 'bg-indigo-500/10 border-indigo-500/20 text-indigo-700',
      colorClass: 'text-indigo-600',
      hoverGlow: 'hover:border-indigo-500/30 hover:shadow-[0_10px_28px_rgba(99,102,241,0.1)]',
    },
  ];

  const renderCard = (cat: SkillCategory, isWider: boolean = false) => (
    <motion.div
      key={cat.num}
      variants={cardVariants}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className={`glass-panel p-5 sm:p-6 rounded-2xl sm:rounded-3xl flex flex-col justify-between gap-4 relative overflow-hidden transition-all duration-300 group shadow-[0_6px_20px_rgba(0,0,0,0.03)] ${cat.hoverGlow}`}
    >
      {/* Top Header Row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center border transition-transform duration-300 group-hover:scale-105 ${cat.badgeBg}`}>
            {cat.icon}
          </div>
          <span className="font-display font-black text-[11px] tracking-widest text-slate-400">
            {cat.num}
          </span>
        </div>

        {/* Compact Circular SVG Proficiency Indicator */}
        <div className="flex items-center gap-1.5 py-1 px-2.5 rounded-full bg-slate-950/[0.03] border border-slate-950/[0.06] text-slate-700 shrink-0">
          <div className="relative w-3.5 h-3.5 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="9" className="stroke-slate-200" strokeWidth="3" fill="none" />
              <circle
                cx="12"
                cy="12"
                r="9"
                className={`stroke-current ${cat.colorClass}`}
                strokeWidth="3.5"
                fill="none"
                strokeDasharray="56.5"
                strokeDashoffset={56.5 * (1 - cat.proficiencyVal / 100)}
                strokeLinecap="round"
              />
            </svg>
          </div>
          <span className="font-display font-black text-[10.5px] text-slate-800 tracking-tight">
            {cat.proficiency}
          </span>
        </div>
      </div>

      {/* Category Title */}
      <div>
        <h3 className="font-display font-black text-xs sm:text-sm uppercase tracking-wider text-slate-900 leading-tight">
          {cat.title}
        </h3>
      </div>

      {/* Compact Skill Labels */}
      <div className="flex flex-wrap gap-1.5 pt-1">
        {cat.skills.map((skill, sIdx) => (
          <span
            key={sIdx}
            className={`py-1 px-2.5 rounded-lg text-[10.5px] font-bold tracking-tight transition-colors ${
              isWider 
                ? 'bg-slate-950/[0.035] text-slate-700 border border-slate-950/[0.05] group-hover:bg-white group-hover:shadow-xs' 
                : 'bg-slate-950/[0.03] text-slate-600 border border-slate-950/[0.04]'
            }`}
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );

  return (
    <section
      id="skills"
      className="py-6 px-4 max-w-[1400px] mx-auto z-10 relative"
    >
      {/* Decorative subtle background dots */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(#8b5cf6_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.03] pointer-events-none rounded-3xl" />

      {/* Section Header */}
      <div className="flex flex-col gap-2 mb-8 text-left">
        <span className="text-xs font-display font-extrabold tracking-[3px] uppercase text-accent">
          MY TOOLKIT
        </span>
        <h2 className="text-3xl sm:text-5xl font-display font-black text-slate-950 tracking-tight">
          What I Build With
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-xl leading-relaxed">
          Technologies and tools I use to build intelligent, scalable, and user-focused digital products.
        </p>
      </div>

      {/* Bento Main Grid Container */}
      <motion.div
        className="flex flex-col gap-5"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-40px' }}
      >
        {/* TOP ROW: 4 Compact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {topCategories.map((cat) => renderCard(cat, false))}
        </div>

        {/* BOTTOM ROW: 2 Wider Cards Centered */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto w-full">
          {bottomCategories.map((cat) => renderCard(cat, true))}
        </div>
      </motion.div>
    </section>
  );
};

