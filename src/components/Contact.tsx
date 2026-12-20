import { useState } from 'react';
import { Mail, Linkedin, MapPin, ArrowUpRight, Send } from 'lucide-react';
import { motion, type Variants } from 'motion/react';

export const Contact: React.FC = () => {
  const [statusMsg, setStatusMsg] = useState('');
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSending(true);
    setStatusMsg('Sending message...');

    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.append('from_name', formData.get('name') as string);

    // Obfuscate endpoint
    const endpoint = ['ht', 'tps://', 'api.', 'web3forms', '.com/s', 'ubmit'].join('');

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setStatusMsg('Message sent — I will reply soon!');
        form.reset();
        setTimeout(() => setStatusMsg(''), 5000);
      } else {
        setStatusMsg('Failed to send. Try again later.');
      }
    } catch {
      setStatusMsg('Failed to send. Try again later.');
    } finally {
      setIsSending(false);
    }
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: 0.1,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section id="contact" className="w-full h-full relative scroll-mt-24">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-40px' }}
        className="glass-panel rounded-3xl p-5 sm:p-7 border border-white/70 shadow-[0_15px_40px_rgba(0,0,0,0.04)] h-full flex flex-col justify-between gap-5 relative overflow-hidden"
      >
        {/* Header */}
        <div className="flex flex-col gap-1 text-left border-b border-black/[0.06] pb-3.5 z-10">
          <span className="text-[11px] font-display font-extrabold tracking-[3px] uppercase text-accent">
            LET'S CONNECT
          </span>
          <h2 className="text-2xl sm:text-4xl font-display font-black text-slate-950 tracking-tight">
            Get In Touch
          </h2>
          <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
            "I'm always open to discussing new opportunities, collaborations, or interesting projects."
          </p>
        </div>

        {/* Contact Info List */}
        <div className="flex flex-col gap-2.5 z-10">
          {/* Email */}
          <a
            href="mailto:harireddykarri28@gmail.com"
            className="p-3 rounded-2xl bg-black/[0.02] border border-black/[0.05] hover:border-purple-500/30 hover:bg-purple-500/5 transition-all duration-200 group flex items-center gap-3"
          >
            <div className="w-7 h-7 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-600 shrink-0">
              <Mail className="w-3.5 h-3.5" />
            </div>
            <div className="min-w-0">
              <span className="text-[8.5px] font-extrabold uppercase tracking-wider text-slate-400 block">Email</span>
              <span className="text-xs font-bold text-slate-800 truncate block group-hover:text-accent transition-colors">
                harireddykarri28@gmail.com
              </span>
            </div>
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com/in/harireddy-developer"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-2xl bg-black/[0.02] border border-black/[0.05] hover:border-accent-blue/30 hover:bg-accent-blue/5 transition-all duration-200 group flex items-center gap-3"
          >
            <div className="w-7 h-7 rounded-xl bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center text-accent-blue shrink-0">
              <Linkedin className="w-3.5 h-3.5" />
            </div>
            <div className="min-w-0">
              <span className="text-[8.5px] font-extrabold uppercase tracking-wider text-slate-400 block">LinkedIn</span>
              <span className="text-xs font-bold text-slate-800 truncate block group-hover:text-accent-blue transition-colors">
                /harireddy-developer
              </span>
            </div>
          </a>

          {/* Location */}
          <div className="p-3 rounded-2xl bg-black/[0.02] border border-black/[0.05] flex items-center gap-3">
            <div className="w-7 h-7 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-600 shrink-0">
              <MapPin className="w-3.5 h-3.5" />
            </div>
            <div className="min-w-0">
              <span className="text-[8.5px] font-extrabold uppercase tracking-wider text-slate-400 block">Location</span>
              <span className="text-xs font-bold text-slate-800 truncate block">
                India
              </span>
            </div>
          </div>
        </div>

        {/* Compact Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-3 z-10 pt-1">
          <input type="hidden" name="access_key" value="86d58565-e175-4b89-a035-15f0a50baa39" />
          <input type="hidden" name="subject" value="New Contact from Portfolio" />
          <input type="hidden" name="redirect" value="https://web3forms.com/success" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              minLength={2}
              className="p-3 rounded-xl glass-input outline-none text-xs border border-black/[0.06] bg-white/60 focus:bg-white"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              className="p-3 rounded-xl glass-input outline-none text-xs border border-black/[0.06] bg-white/60 focus:bg-white"
            />
          </div>

          <textarea
            name="message"
            rows={2}
            placeholder="Write your message..."
            required
            minLength={10}
            className="p-3 rounded-xl glass-input outline-none text-xs resize-none border border-black/[0.06] bg-white/60 focus:bg-white"
          />

          <div className="flex items-center justify-between gap-3 pt-1">
            <button
              type="submit"
              disabled={isSending}
              className="py-2.5 px-5 rounded-full text-[11px] font-bold tracking-wider uppercase text-white bg-gradient-to-r from-accent to-accent-blue shadow-md hover:shadow-purple-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <Send className="w-3 h-3" /> LET'S TALK <ArrowUpRight className="w-3 h-3" />
            </button>

            {statusMsg && (
              <span className="text-[10px] font-bold text-accent animate-pulse" aria-live="polite">
                {statusMsg}
              </span>
            )}
          </div>
        </form>

        {/* Compact Purple/Blue Glassmorphism Orbital Visual (tucked bottom-right) */}
        <div className="absolute -bottom-10 -right-10 w-44 h-44 rounded-full pointer-events-none z-0">
          <div className="absolute inset-0 rounded-full bg-purple-500/15 blur-2xl" />
          <div className="absolute inset-2 rounded-full border border-purple-500/20 [animation:spin_20s_linear_infinite]" />
          <div className="absolute inset-6 rounded-full border border-cyan-400/20 border-dashed [animation:spin_15s_linear_infinite_reverse]" />
          <motion.div
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-10 rounded-full bg-gradient-to-br from-white/70 via-purple-100/40 to-cyan-100/30 backdrop-blur-md border border-white/80 flex items-center justify-center"
          >
            <div className="w-5 h-5 rounded-full bg-accent/80 blur-xs" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};


