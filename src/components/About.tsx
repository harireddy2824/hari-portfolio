import { BookOpen, Cpu, Layers, Heart } from 'lucide-react';
import { motion, type Variants } from 'motion/react';

export const About: React.FC = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section
      id="about"
      className="py-8 px-4 max-w-[1400px] mx-auto z-10 relative"
    >
      <div className="flex flex-col gap-2 mb-10 text-center md:text-left">
        <span className="text-xs font-display font-extrabold tracking-[3px] uppercase text-accent">
          WHO I AM
        </span>
        <h2 className="text-3xl sm:text-5xl font-display font-black text-slate-950 tracking-tight">
          About Me
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 items-stretch">
        
        {/* Left Panel: Translucent Glass Bio Box */}
        <motion.div
          className="glass-panel p-6 sm:p-8 rounded-3xl flex flex-col justify-between gap-6"
          whileHover={{ y: -2 }}
        >
          <div className="flex flex-col gap-5 text-slate-700 text-sm sm:text-base leading-relaxed">
            <p>
              I am <strong className="text-slate-950 font-bold font-display">Karri Naga Hari Kiran Reddy</strong>, currently pursuing a B.Tech degree in Computer Science Engineering with a specialization in Artificial Intelligence and Machine Learning. I enjoy turning ideas into polished web experiences by combining frontend development, backend technologies, AI, and UI/UX design.
            </p>
            <p>
              Before building a software product, I like to explore the experience first &mdash; creating layout grids, wireframes, and interactive prototypes in Figma. This helps me think through visual hierarchy, user flow, responsiveness, and usability before moving into development.
            </p>
          </div>

          {/* Refined Software Philosophy Card */}
          <div className="p-4 sm:p-5 rounded-2xl bg-purple-500/[0.04] border border-purple-500/15 flex items-start gap-4 shadow-sm backdrop-blur-sm">
            <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-600 shrink-0 mt-0.5">
              <Heart className="w-4 h-4 text-accent" />
            </div>
            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 font-display">My Software Philosophy</h4>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed italic">
                &ldquo;Developing software is not only about functional loops; it is about crafting accessible interfaces that feel human, responsive, and aesthetically balanced.&rdquo;
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: 3 Structured Cards */}
        <motion.div
          className="flex flex-col gap-5 justify-between"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {/* Card 1: EDUCATION HUB */}
          <motion.div
            variants={cardVariants}
            className="glass-panel p-5 sm:p-6 rounded-2xl flex items-start gap-4 hover:border-accent/30 transition-all duration-300"
            whileHover={{ y: -3 }}
          >
            <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/15 flex items-center justify-center text-accent shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-500 block tracking-widest">EDUCATION HUB</span>
              <h3 className="font-display font-extrabold text-sm sm:text-base text-slate-900 mt-1">
                B.Tech in CSE (AI &amp; ML)
              </h3>
              <p className="text-xs text-slate-500 mt-1 font-medium leading-relaxed">
                SASI Institute of Technology and Engineering, Tadepalligudem (2023&ndash;2027) &bull; <span className="text-accent font-bold">CGPA: 7.29</span>
              </p>
            </div>
          </motion.div>

          {/* Card 2: WORK EXPERIENCE */}
          <motion.div
            variants={cardVariants}
            className="glass-panel p-5 sm:p-6 rounded-2xl flex items-start gap-4 hover:border-accent-cyan/30 transition-all duration-300"
            whileHover={{ y: -3 }}
          >
            <div className="w-10 h-10 rounded-xl bg-accent-cyan/10 border border-accent-cyan/15 flex items-center justify-center text-accent-cyan shrink-0">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-500 block tracking-widest">WORK EXPERIENCE</span>
              <h3 className="font-display font-extrabold text-sm sm:text-base text-slate-900 mt-1">
                Generative AI Intern
              </h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Huebits Tech Pvt. Ltd. (June 2026 &ndash; July 2026) &bull; GenAI tools, prompt engineering, and AI workflows.
              </p>
            </div>
          </motion.div>

          {/* Card 3: WHAT I BRING */}
          <motion.div
            variants={cardVariants}
            className="glass-panel p-5 sm:p-6 rounded-2xl flex items-start gap-4 hover:border-accent-blue/30 transition-all duration-300"
            whileHover={{ y: -3 }}
          >
            <div className="w-10 h-10 rounded-xl bg-accent-blue/10 border border-accent-blue/15 flex items-center justify-center text-accent-blue shrink-0">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-500 block tracking-widest">WHAT I BRING</span>
              <h3 className="font-display font-extrabold text-sm sm:text-base text-slate-900 mt-1">
                Engineering + Design Thinking
              </h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                I combine frontend development, backend technologies, AI, and UI/UX thinking to turn ideas into usable digital products.
              </p>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

