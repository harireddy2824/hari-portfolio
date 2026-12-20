import { motion } from 'motion/react';

interface AITool {
  name: string;
  desc: string;
  svgPath: React.ReactNode;
}

export const AIWorkspace: React.FC = () => {
  const tools: AITool[] = [
    {
      name: 'ChatGPT',
      desc: 'Generative assistance & debugging',
      svgPath: <svg xmlns="http://www.w3.org/2000/svg" shape-rendering="geometricPrecision" text-rendering="geometricPrecision" image-rendering="optimizeQuality" fill-rule="evenodd" clip-rule="evenodd" viewBox="0 0 512 509.639"><path fill="#ffffffff" d="M115.612 0h280.775C459.974 0 512 52.026 512 115.612v278.415c0 63.587-52.026 115.613-115.613 115.613H115.612C52.026 509.64 0 457.614 0 394.027V115.612C0 52.026 52.026 0 115.612 0z"/><path fill-rule="nonzero" d="M412.037 221.764a90.834 90.834 0 004.648-28.67 90.79 90.79 0 00-12.443-45.87c-16.37-28.496-46.738-46.089-79.605-46.089-6.466 0-12.943.683-19.264 2.04a90.765 90.765 0 00-67.881-30.515h-.576c-.059.002-.149.002-.216.002-39.807 0-75.108 25.686-87.346 63.554-25.626 5.239-47.748 21.31-60.682 44.03a91.873 91.873 0 00-12.407 46.077 91.833 91.833 0 0023.694 61.553 90.802 90.802 0 00-4.649 28.67 90.804 90.804 0 0012.442 45.87c16.369 28.504 46.74 46.087 79.61 46.087a91.81 91.81 0 0019.253-2.04 90.783 90.783 0 0067.887 30.516h.576l.234-.001c39.829 0 75.119-25.686 87.357-63.588 25.626-5.242 47.748-21.312 60.682-44.033a91.718 91.718 0 0012.383-46.035 91.83 91.83 0 00-23.693-61.553l-.004-.005zM275.102 413.161h-.094a68.146 68.146 0 01-43.611-15.8 56.936 56.936 0 002.155-1.221l72.54-41.901a11.799 11.799 0 005.962-10.251V241.651l30.661 17.704c.326.163.55.479.596.84v84.693c-.042 37.653-30.554 68.198-68.21 68.273h.001zm-146.689-62.649a68.128 68.128 0 01-9.152-34.085c0-3.904.341-7.817 1.005-11.663.539.323 1.48.897 2.155 1.285l72.54 41.901a11.832 11.832 0 0011.918-.002l88.563-51.137v35.408a1.1 1.1 0 01-.438.94l-73.33 42.339a68.43 68.43 0 01-34.11 9.12 68.359 68.359 0 01-59.15-34.11l-.001.004zm-19.083-158.36a68.044 68.044 0 0135.538-29.934c0 .625-.036 1.731-.036 2.5v83.801l-.001.07a11.79 11.79 0 005.954 10.242l88.564 51.13-30.661 17.704a1.096 1.096 0 01-1.034.093l-73.337-42.375a68.36 68.36 0 01-34.095-59.143 68.412 68.412 0 019.112-34.085l-.004-.003zm251.907 58.621l-88.563-51.137 30.661-17.697a1.097 1.097 0 011.034-.094l73.337 42.339c21.109 12.195 34.132 34.746 34.132 59.132 0 28.604-17.849 54.199-44.686 64.078v-86.308c.004-.032.004-.065.004-.096 0-4.219-2.261-8.119-5.919-10.217zm30.518-45.93c-.539-.331-1.48-.898-2.155-1.286l-72.54-41.901a11.842 11.842 0 00-5.958-1.611c-2.092 0-4.15.558-5.957 1.611l-88.564 51.137v-35.408l-.001-.061a1.1 1.1 0 01.44-.88l73.33-42.303a68.301 68.301 0 0134.108-9.129c37.704 0 68.281 30.577 68.281 68.281a68.69 68.69 0 01-.984 11.545v.005zm-191.843 63.109l-30.668-17.704a1.09 1.09 0 01-.596-.84v-84.692c.016-37.685 30.593-68.236 68.281-68.236a68.332 68.332 0 0143.689 15.804 63.09 63.09 0 00-2.155 1.222l-72.54 41.9a11.794 11.794 0 00-5.961 10.248v.068l-.05 102.23zm16.655-35.91l39.445-22.782 39.444 22.767v45.55l-39.444 22.767-39.445-22.767v-45.535z"/></svg> },
    {
      name: 'Gemini',
      desc: 'Coding search & Google AI tools',
      svgPath: <path d="M12 3v18M3 12h18M12 3c0 4.5 4.5 9 9 9M12 3C12 7.5 7.5 12 3 12M12 21c0-4.5 4.5-9 9-9M12 21c0-4.5-4.5-9-9-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    },
    {
      name: 'Amazon Q',
      desc: 'Cloud & AWS coding assistant',
      svgPath: <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="M16 16l6 6M12 8v3M9 11h6"/></g>
    },
    {
      name: 'Claude',
      desc: 'Refactoring, structure & architecture',
      svgPath: <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 22h20L12 2z"/><circle cx="12" cy="13" r="3"/></g>
    },
    {
      name: 'Perplexity',
      desc: 'Real-time tech search & documentation',
      svgPath: <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 12a4 4 0 1 1 8 0 4 4 0 1 1-8 0"/></g>
    },
    {
      name: 'Grok',
      desc: 'X integration & quick data lookup',
      svgPath: <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9 17l6-10M8 7h2M14 17h2"/></g>
    },
    {
      name: 'Cursor',
      desc: 'Intelligent code completion & editing',
      svgPath: <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"/><path d="M13 13l6 6"/></g>
    },
    {
      name: 'GitHub Copilot',
      desc: 'Boilerplate code & quick functions',
      svgPath: <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 0 1 10 10c0 5.52-4.48 10-10 10A10 10 0 0 1 2 12c0-5.52 4.48-10 10-10z"/><path d="M12 6c-3.3 0-6 2.7-6 6s2.7 6 6 6 6-2.7 6-6-2.7-6-6-6z"/></g>
    },
    {
      name: 'Lovable',
      desc: 'Full stack visual web prototyping',
      svgPath: <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    },
    {
      name: 'Bolt',
      desc: 'Sandbox web dev & rapid builds',
      svgPath: <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    },
    {
      name: 'Firebase Studio',
      desc: 'Database configurations & hosting tools',
      svgPath: <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M5 3l14 9-14 9V3z"/><path d="M19 12H5"/></g>
    },
    {
      name: 'v0 by Vercel',
      desc: 'Generative UI & copy paste components',
      svgPath: <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></g>
    }
  ];

  return (
    <section
      id="ai-workspace"
      className="py-8 w-full z-10 relative animate-fade-in"
    >
      <div className="flex flex-col gap-2 mb-6 text-center md:text-left border-b border-black/[0.06] pb-4">
        <span className="text-xs font-display font-extrabold tracking-[3px] uppercase text-accent">
          My Workflow
        </span>
        <h2 className="text-3xl sm:text-5xl font-display font-black text-slate-950 tracking-tight">
          AI Workspace
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-[600px] mx-auto md:mx-0">
          Highlighting my AI ecosystem, coding agents, and generative developer workflows.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {tools.map((tool, idx) => (
          <motion.div
            key={idx}
            className="glass-panel p-5 rounded-2xl flex flex-col justify-between gap-4 group hover:border-accent-blue/30 hover:shadow-[0_8px_30px_rgba(99,102,241,0.06)]"
            whileHover={{ y: -3 }}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-black/[0.04] border border-black/[0.06] flex items-center justify-center text-accent group-hover:text-accent-blue group-hover:scale-105 transition-all duration-300">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none" stroke="currentColor">
                  {tool.svgPath}
                </svg>
              </div>
              <h3 className="font-display font-extrabold text-sm text-slate-900 group-hover:text-accent-blue transition-colors">
                {tool.name}
              </h3>
            </div>

            <p className="text-[11px] text-slate-500 leading-normal font-medium">
              {tool.desc}
            </p>

            <div className="text-[9px] uppercase font-bold text-accent tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
              Ecosystem Node
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
