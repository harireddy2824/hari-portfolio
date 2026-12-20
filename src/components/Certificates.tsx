import { useState } from 'react';
import { ExternalLink, Award, X, FolderOpen, ArrowRight, ShieldCheck, BookOpen, Layers } from 'lucide-react';
import { motion, AnimatePresence, type Variants } from 'motion/react';

interface Certificate {
  id: string;
  title: string;
  platform: string;
  year: string;
  status: string;
  desc: string;
  url: string;
  icon: React.ReactNode;
  badgeBg: string;
}

export const Certificates: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  const certificates: Certificate[] = [
    {
      id: 'cert-1',
      title: 'Microsoft Certified: AI Agent Builder Associate',
      platform: 'Microsoft',
      year: '2026',
      status: 'Verified',
      desc: 'Official Microsoft Certification validating expertise in designing, building, and deploying autonomous AI agents and intelligent workflow solutions.',
      url: 'https://drive.google.com/drive/folders/1C_X84oWtBTVcjfcpOMenF8B-L4LNk5yz?usp=sharing',
      icon: <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />,
      badgeBg: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-700',
    },
    {
      id: 'cert-2',
      title: 'Introduction to Internet of Things',
      platform: 'NPTEL | Score: 75%',
      year: '2025',
      status: 'Score: 75%',
      desc: 'NPTEL certification covering IoT architecture, sensor networks, cloud telemetry protocols, and embedded system integration.',
      url: 'https://drive.google.com/drive/folders/1-2XABgPCBQso8HBMIKafK_PRnYtBs5pe?usp=sharing',
      icon: <BookOpen className="w-3.5 h-3.5 text-accent" />,
      badgeBg: 'bg-purple-500/10 border-purple-500/20 text-purple-700',
    },
    {
      id: 'cert-3',
      title: 'Generative AI Certification',
      platform: 'Huebits / PurpleLane',
      year: '2026',
      status: 'Intensive',
      desc: 'Hands-on Generative AI certification covering GenAI concepts, prompt engineering techniques, LLM orchestration, and AI-powered application building.',
      url: 'https://drive.google.com/drive/folders/1t8VAoNEAw_eaR7KUnnb65odGIe_uwXne?usp=sharing',
      icon: <Layers className="w-3.5 h-3.5 text-accent-cyan" />,
      badgeBg: 'bg-cyan-500/10 border-cyan-500/20 text-cyan-700',
    },
    {
      id: 'cert-4',
      title: 'Machine Learning & AI Internship',
      platform: 'Tamizhan Skills',
      year: '2025',
      status: 'Completed',
      desc: 'Practical Machine Learning internship credential focusing on data preprocessing, feature engineering, model training, and predictive evaluation.',
      url: 'https://drive.google.com/drive/folders/1JIo8rhAib-Bo2wlL3JMpRyicl0-YSMq-?usp=sharing',
      icon: <Award className="w-3.5 h-3.5 text-accent-pink" />,
      badgeBg: 'bg-pink-500/10 border-pink-500/20 text-pink-700',
    },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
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
    <section id="certifications" className="w-full h-full relative scroll-mt-24">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-40px' }}
        className="glass-panel rounded-3xl p-7 sm:p-8 border border-white/70 shadow-[0_15px_40px_rgba(0,0,0,0.04)] flex flex-col justify-start gap-7 relative overflow-hidden h-full"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-black/[0.06] pb-4">
          <div className="flex flex-col gap-1 text-left">
            <span className="text-xs font-display font-extrabold tracking-[3px] uppercase text-accent">
              CERTIFICATIONS
            </span>
            <h2 className="text-2xl sm:text-4xl font-display font-black text-slate-950 tracking-tight">
              Certificates
            </h2>
          </div>
        </div>

        {/* 4 Compact Cards in a 2x2 Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
          {certificates.map((cert) => (
            <motion.div
              key={cert.id}
              onClick={() => setSelectedCert(cert)}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel p-4 rounded-2xl cursor-pointer border border-white/60 shadow-[0_4px_16px_rgba(0,0,0,0.03)] hover:border-purple-500/30 hover:shadow-[0_10px_25px_rgba(139,92,246,0.1)] transition-all duration-300 flex flex-col justify-between gap-3.5 group bg-white/40 min-h-[135px] sm:min-h-[140px]"
            >
              {/* Top Row: Icon & Status Badge */}
              <div className="flex items-center justify-between">
                <div className="w-7 h-7 rounded-lg bg-slate-950/[0.03] border border-slate-950/[0.06] flex items-center justify-center shrink-0">
                  {cert.icon}
                </div>
                <span className={`py-0.5 px-2.5 rounded-full text-[9px] font-extrabold border ${cert.badgeBg}`}>
                  {cert.status}
                </span>
              </div>

              {/* Title & Platform */}
              <div className="flex flex-col gap-0.5">
                <h3 className="font-display font-black text-xs sm:text-sm text-slate-900 leading-tight group-hover:text-accent transition-colors line-clamp-2">
                  {cert.title}
                </h3>
                <p className="text-[10px] sm:text-xs text-slate-500 font-medium truncate">
                  {cert.platform}
                </p>
              </div>

              {/* Bottom Row */}
              <div className="flex items-center justify-between pt-2 border-t border-black/[0.05] text-[9.5px]">
                <span className="font-extrabold uppercase text-slate-400">
                  {cert.year}
                </span>
                <div className="flex items-center gap-1 font-bold text-accent group-hover:text-accent-blue transition-colors">
                  <FolderOpen className="w-3 h-3" />
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Glass Dialog Modal Overlay */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Modal backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCert(null)}
              className="absolute inset-0 bg-[#0f172a]/58 backdrop-blur-md"
            />

            {/* Modal container card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="w-full max-w-[550px] p-6 sm:p-8 rounded-3xl relative overflow-hidden z-10 bg-[rgba(245,243,255,0.94)] backdrop-blur-[24px] border border-white/80 shadow-[0_25px_60px_rgba(15,23,42,0.18)] flex flex-col gap-6"
            >
              {/* Top row */}
              <div className="flex items-start justify-between pb-4 border-b border-[#0f172a]/10">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#0f172a]/[0.04] border border-[#0f172a]/[0.06] flex items-center justify-center shrink-0">
                    {selectedCert.icon}
                  </div>
                  <div>
                    <h3 className="font-display font-black text-base sm:text-lg text-[#0f172a] leading-tight">
                      {selectedCert.title}
                    </h3>
                    <p className="text-xs text-[#64748b] mt-0.5 font-medium">{selectedCert.platform}</p>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedCert(null)}
                  className="w-8 h-8 rounded-full bg-[#f8fafc] border border-[#0f172a]/10 text-[#0f172a] hover:bg-[#f1f5f9] flex items-center justify-center cursor-pointer transition-colors"
                  aria-label="Close details"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Description & Badge */}
              <div className="flex flex-col gap-4 text-xs sm:text-sm leading-relaxed font-medium">
                <p className="text-[#334155]">{selectedCert.desc}</p>
                <div className="flex items-center gap-2 py-2 px-3.5 rounded-xl bg-[#8b5cf6]/[0.08] border border-[#8b5cf6]/20 text-[10px] text-[#7c3aed] max-w-fit uppercase font-extrabold">
                  <Award className="w-3.5 h-3.5 text-[#8b5cf6]" />
                  Verified Completion: {selectedCert.year}
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-3 pt-4 border-t border-[#0f172a]/10">
                <a
                  href={selectedCert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-6 rounded-full text-xs font-bold uppercase tracking-wider bg-[#7c3aed] text-white hover:bg-[#6d28d9] hover:-translate-y-0.5 shadow-md shadow-purple-500/20 transition-all flex items-center gap-2 cursor-pointer"
                >
                  Verify Credentials <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  onClick={() => setSelectedCert(null)}
                  className="py-3 px-6 rounded-full text-xs font-bold uppercase tracking-wider bg-[#f8fafc] border border-[#0f172a]/10 text-[#0f172a] hover:bg-[#f1f5f9] transition-all cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
