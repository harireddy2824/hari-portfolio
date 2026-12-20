import { useState, useRef } from 'react';
import { Award, GraduationCap, Code, ShieldCheck, ChevronRight, ChevronLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Milestone {
  title: string;
  subtitle: string;
  date: string;
  desc: string;
  tags: string[];
  icon: React.ReactNode;
  year: string;
}

export const Timeline: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const milestones: Milestone[] = [
    {
      title: 'Academic Journey Beginnings',
      subtitle: 'Sasi Institute of Technology and Engineering',
      date: 'September 2023',
      desc: 'Started B.Tech in Computer Science Engineering (AI & ML) at SITE.',
      tags: ['B.Tech', 'CSE', 'AI & ML'],
      icon: <GraduationCap className="w-4 h-4 text-accent" />,
      year: '2023',
    },
    {
      title: 'Foundations of Programming',
      subtitle: 'First Year Curriculum',
      date: 'December 2023',
      desc: 'Learned C Programming fundamentals during first year, building foundational coding logic.',
      tags: ['C Language', 'Problem Solving'],
      icon: <Code className="w-4 h-4 text-accent-blue" />,
      year: '2023',
    },
    {
      title: 'Python Programming Basics',
      subtitle: 'Self-Learning & Academics',
      date: 'September 2024',
      desc: 'Completed Python basics to gain comfort with scripting, algorithms, and data structures.',
      tags: ['Python', 'Scripting'],
      icon: <Code className="w-4 h-4 text-accent-cyan" />,
      year: '2024',
    },
    {
      title: 'CCBP 4.0 Program Enrollment',
      subtitle: 'NxtWave Academy',
      date: 'December 2024',
      desc: 'Enrolled in NxtWave CCBP 4.0 Full Stack Development Smart Program to build professional web applications.',
      tags: ['Full Stack', 'CCBP 4.0'],
      icon: <ShieldCheck className="w-4 h-4 text-accent-pink" />,
      year: '2024',
    },
    {
      title: 'Web Foundations & Responsive UI',
      subtitle: 'CCBP 4.0 Hands-On Development',
      date: 'Jan 2025 – Apr 2025',
      desc: 'Learned HTML, CSS, Bootstrap, communication skills, and built responsive web interfaces.',
      tags: ['HTML', 'CSS', 'Bootstrap', 'Responsive'],
      icon: <Code className="w-4 h-4 text-accent-blue" />,
      year: '2025',
    },
    {
      title: 'Core Technical Internships',
      subtitle: 'Multiple Organizations',
      date: 'May 2025 – July 2025',
      desc: 'Completed three practical internships: UI/UX Internship at CodeSoft, UI/UX Internship at Tamizhan Skills, and Web Development Internship at InternPe.',
      tags: ['UI/UX', 'Web Dev', 'Internships'],
      icon: <Award className="w-4 h-4 text-accent-pink" />,
      year: '2025',
    },
    {
      title: 'Advanced JS, AI Projects & Workshops',
      subtitle: 'College & Self Development',
      date: 'Sep 2025 – Nov 2025',
      desc: 'Learned JavaScript, built AI-assisted projects, and attended PurpleLane workshops: MERN Full Stack (2 weeks) and Generative AI (2 weeks). Developed Face Attendance mini project for IEEE AI Arena.',
      tags: ['JavaScript', 'MERN', 'AI Projects', 'Workshops'],
      icon: <Code className="w-4 h-4 text-accent-cyan" />,
      year: '2025',
    },
    {
      title: 'Smart India Hackathon',
      subtitle: 'SIH Selection Rounds',
      date: 'December 2025',
      desc: 'Participated in Smart India Hackathon and successfully reached Round 2 at the college level.',
      tags: ['Hackathon', 'SIH', 'Round 2'],
      icon: <Award className="w-4 h-4 text-accent" />,
      year: '2025',
    },
    {
      title: 'Event Management & Leadership',
      subtitle: 'Anveshana Fest',
      date: 'February 2026',
      desc: 'Conducted Mindora event independently during Anveshana Fest as the Main Coordinator, showcasing leadership and organization skills.',
      tags: ['Coordination', 'Leadership', 'Management'],
      icon: <Award className="w-4 h-4 text-accent-pink" />,
      year: '2026',
    },
    {
      title: 'PRAKALP 2026 Hackathon',
      subtitle: 'Ramachandra College of Engineering',
      date: 'March 2026',
      desc: 'Participated in the offline PRAKALP 2026 Hackathon conducted by Ramachandra College of Engineering, Eluru.',
      tags: ['Offline Hackathon', 'Competitions'],
      icon: <Award className="w-4 h-4 text-accent" />,
      year: '2026',
    },
    {
      title: 'Adobe University Hackathon 2026',
      subtitle: 'Adobe / Competition',
      date: 'May 2026',
      desc: 'Selected for Round 2 in Adobe University Hackathon 2026.',
      tags: ['Hackathon', 'Adobe', 'Round 2'],
      icon: <Award className="w-4 h-4 text-accent-pink" />,
      year: '2026',
    },
    {
      title: 'Generative AI Internship',
      subtitle: 'Huebits Tech Pvt. Ltd.',
      date: 'June 2026 – July 2026',
      desc: 'Completed a 4-week Generative AI internship focused on GenAI concepts, prompt engineering, AI workflows, and GenAI-based application development.',
      tags: ['Generative AI', 'Prompt Engineering', 'GenAI Workflows'],
      icon: <Code className="w-4 h-4 text-accent" />,
      year: '2026',
    },
  ];

  const filteredMilestones = activeFilter === 'All' 
    ? milestones 
    : milestones.filter(m => m.year === activeFilter);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmt = 360;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmt : scrollAmt,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="experience"
      className="py-8 px-4 max-w-[1400px] mx-auto z-10 relative animate-fade-in"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6 border-b border-black/[0.06] pb-4">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-display font-extrabold tracking-[3px] uppercase text-accent">
            MY PATH
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-black text-slate-950 tracking-tight">
            Developer Journey
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-[500px]">
            Chronological milestones mapping academic stages, workshops, and hackathons.
          </p>
        </div>

        {/* Scroll Control & Filter Tools */}
        <div className="flex items-center gap-3 self-center md:self-end">
          <div className="flex gap-1.5 p-1 rounded-full bg-black/[0.03] border border-black/[0.05]">
            {['All', '2023', '2024', '2025', '2026'].map((year) => (
              <button
                key={year}
                onClick={() => setActiveFilter(year)}
                className={`py-1 px-3 rounded-full text-[10px] font-bold uppercase transition-all cursor-pointer ${
                  activeFilter === year
                    ? 'bg-accent text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-800'
                }`}
              >
                {year}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => scroll('left')}
              className="w-8 h-8 rounded-full border border-black/5 text-slate-500 hover:text-slate-800 flex items-center justify-center cursor-pointer hover:border-accent transition-colors"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-8 h-8 rounded-full border border-black/5 text-slate-500 hover:text-slate-800 flex items-center justify-center cursor-pointer hover:border-accent transition-colors"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Scroll Track Container with Right Gradient Overlay */}
      <div className="relative w-full overflow-hidden">
        {/* Subtle right gradient visual scroll hint */}
        <div className="absolute right-0 top-0 bottom-6 w-16 bg-gradient-to-l from-slate-50/80 via-white/40 to-transparent pointer-events-none z-10 hidden sm:block" />

        <div
          ref={scrollContainerRef}
          className="flex gap-5 overflow-x-auto justify-start pb-6 pt-1 w-full scroll-smooth scrollbar-thin scrollbar-thumb-purple-500/20 scrollbar-track-transparent snap-x snap-mandatory"
        >
          <AnimatePresence mode="popLayout">
            {filteredMilestones.map((ms) => (
              <motion.div
                key={ms.title}
                whileHover={{ y: -5, scale: 1.015 }}
                className="w-[280px] sm:w-[320px] min-w-[280px] sm:min-w-[320px] shrink-0 glass-panel rounded-3xl p-6 flex flex-col justify-between gap-5 relative overflow-hidden snap-start border border-white/70 bg-white/40 shadow-sm hover:shadow-[0_14px_35px_rgba(139,92,246,0.12)] hover:border-purple-500/40 hover:bg-white/70 cursor-pointer transition-all duration-300 group"
                layout
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Timeline horizontal accent line */}
                <div className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-accent via-accent-blue to-accent-pink opacity-25 group-hover:opacity-90 group-hover:h-[3px] transition-all duration-300" />

                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-accent tracking-widest uppercase group-hover:text-purple-600 transition-colors">
                      {ms.date}
                    </span>
                    <div className="w-8 h-8 rounded-xl bg-black/[0.04] border border-black/[0.06] flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-purple-500/10 group-hover:border-purple-500/20 transition-all duration-300">
                      {ms.icon}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display font-extrabold text-sm sm:text-base text-slate-900 group-hover:text-accent transition-colors duration-200">
                      {ms.title}
                    </h3>
                    <span className="text-[10px] font-bold text-slate-500 block mt-1.5 uppercase tracking-wider group-hover:text-slate-700 transition-colors">
                      {ms.subtitle}
                    </span>
                  </div>

                  <p className="text-[11px] leading-relaxed text-slate-500 font-medium group-hover:text-slate-600 transition-colors">
                    {ms.desc}
                  </p>
                </div>

                {/* Tag capsules */}
                <div className="flex flex-wrap gap-1.5 pt-2 mt-auto">
                  {ms.tags.map((tag) => (
                    <span
                      key={tag}
                      className="py-0.5 px-2 rounded-full text-[9px] font-bold bg-black/[0.03] text-slate-600 border border-black/[0.05] group-hover:border-purple-500/20 group-hover:bg-purple-500/5 group-hover:text-purple-700 transition-all duration-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};


