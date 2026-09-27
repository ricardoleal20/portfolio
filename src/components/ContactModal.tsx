import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Send, Check, Copy, Phone } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [subject, setSubject] = useState('Technical Leadership / Architecture Role');
  const [sent, setSent] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:ricardo.lealpz@gmail.com?subject=${encodeURIComponent(
      `[Portfolio Inquiry - ${subject}] from ${name}`
    )}&body=${encodeURIComponent(
      `From: ${name} (${email})\nTopic: ${subject}\n\nMessage:\n${message}`
    )}`;
    window.location.href = mailtoUrl;
    setSent(true);
    setTimeout(() => {
      setSent(false);
      onClose();
    }, 2000);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('ricardo.lealpz@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-lg bg-surface border border-white/15 rounded-3xl overflow-hidden shadow-2xl z-10 my-auto flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-stroke bg-surface/90">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs text-[#89AACC] font-mono uppercase tracking-wider">
                Direct Contact
              </span>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-surface border border-stroke flex items-center justify-center text-muted hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
            <div>
              <h2 className="text-2xl sm:text-3xl font-display italic text-text-primary">
                Contact Ricardo M. Leal
              </h2>
              <p className="text-xs text-muted mt-1 leading-relaxed">
                Connect regarding technical leadership, distributed system architecture, or research inquiries.
              </p>
            </div>

            {/* Quick copy bar */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-black/40 border border-stroke text-xs font-mono">
              <span className="text-text-primary">ricardo.lealpz@gmail.com</span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="text-[#89AACC] hover:text-white flex items-center gap-1 transition-colors"
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-[11px] font-mono text-muted uppercase tracking-wider mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Sarah Jenkins"
                  className="w-full bg-black/30 border border-stroke rounded-xl px-4 py-2.5 text-sm text-text-primary focus:border-[#4E85BF] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono text-muted uppercase tracking-wider mb-1.5">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full bg-black/30 border border-stroke rounded-xl px-4 py-2.5 text-sm text-text-primary focus:border-[#4E85BF] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono text-muted uppercase tracking-wider mb-1.5">
                  Topic
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-black/30 border border-stroke rounded-xl px-4 py-2.5 text-sm text-text-primary focus:border-[#4E85BF] focus:outline-none transition-colors"
                >
                  <option value="Technical Leadership Role" className="bg-[#121212]">Technical Leadership Role</option>
                  <option value="Software Architecture Consulting" className="bg-[#121212]">Software Architecture Consulting</option>
                  <option value="Distributed Systems / Temporal" className="bg-[#121212]">Distributed Systems / Temporal</option>
                  <option value="ChopFlow / Open Source Collaboration" className="bg-[#121212]">ChopFlow / Open Source Collaboration</option>
                  <option value="Research & Publications" className="bg-[#121212]">Research & Publications</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-mono text-muted uppercase tracking-wider mb-1.5">
                  Message
                </label>
                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your project, team opportunity, or inquiry..."
                  className="w-full bg-black/30 border border-stroke rounded-xl px-4 py-2.5 text-sm text-text-primary focus:border-[#4E85BF] focus:outline-none transition-colors resize-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={sent}
              className="w-full relative group rounded-xl p-[1px] transition-transform duration-200 hover:scale-[1.02] shadow-lg"
            >
              <span className="absolute inset-0 rounded-xl accent-gradient" />
              <span className="relative flex items-center justify-center gap-2 rounded-xl bg-text-primary text-bg font-medium px-6 py-3 text-sm transition-all group-hover:bg-white">
                {sent ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>Launching Email Client...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send via Email Client</span>
                  </>
                )}
              </span>
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
