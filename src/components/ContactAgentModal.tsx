import React, { useState } from 'react';
import { X, ShieldCheck, Send, KeyRound } from 'lucide-react';
import { Agent } from '../types';

interface ContactAgentModalProps {
  isOpen: boolean;
  onClose: () => void;
  agent: Agent | null;
}

export default function ContactAgentModal({ isOpen, onClose, agent }: ContactAgentModalProps) {
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen || !agent) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !userEmail.trim() || !userPhone.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      // Save broker inquiries to local storage
      const existingInquiries = JSON.parse(localStorage.getItem('aurelia_inquiries') || '[]');
      const newInquiry = {
        id: crypto.randomUUID(),
        agentId: agent.id,
        agentName: agent.name,
        clientName: userName,
        clientEmail: userEmail,
        clientPhone: userPhone,
        message,
        timestamp: new Date().toISOString()
      };
      existingInquiries.push(newInquiry);
      localStorage.setItem('aurelia_inquiries', JSON.stringify(existingInquiries));

      setIsSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  const handleReset = () => {
    setUserName('');
    setUserEmail('');
    setUserPhone('');
    setMessage('');
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      id="contact-agent-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md animate-fade-in"
      style={{ backgroundColor: 'var(--bg-overlay-heavy)' }}
    >
      <div
        id="contact-agent-modal-box"
        className="relative w-full max-w-lg theme-bg-surface border rounded p-6 md:p-8 max-h-[90vh] overflow-y-auto"
        style={{ borderColor: 'var(--brass-border-alpha-strong)', color: 'var(--text-primary)' }}
      >
        {/* Close Button */}
        <button
          onClick={handleReset}
          className="absolute top-6 right-6 theme-text-muted hover:theme-text-heading transition-colors p-1 rounded cursor-pointer focus:outline-none"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8 animate-fade-in">
            <div className="w-16 h-16 bg-brass-400/10 border border-brass-500 text-brass-400 flex items-center justify-center rounded-full mx-auto mb-6">
              ✓
            </div>
            <h3 className="font-serif text-xl theme-text-heading tracking-wide uppercase">Inquiry Transmitted</h3>
            <p className="text-xs theme-text-muted mt-3 leading-relaxed font-light">
              Your message has been catalogued and routed onto {agent.name}&apos;s direct priority tray. A private briefing will be dispatched shortly.
            </p>
            <button
              onClick={handleReset}
              className="mt-8 px-6 py-2.5 bg-brass-500 hover:bg-brass-400 text-neutral-950 font-sans tracking-widest text-xs uppercase transition-colors"
            >
              Close Desk
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <div className="flex items-center gap-1.5 mb-2">
                <KeyRound className="w-4 h-4 text-brass-400" />
                <span className="font-mono text-[9px] uppercase tracking-widest text-brass-400 font-bold">Direct Correspondence</span>
              </div>
              <h3 className="font-serif text-xl theme-text-heading tracking-wide">
                Consult with {agent.name}
              </h3>
              <p className="text-xs theme-text-muted mt-1 font-sans">
                {agent.title} &bull; {agent.experience.split(' ')[0]}
              </p>
            </div>

            <div className="flex items-center gap-3.5 p-3.5 border rounded" style={{ borderColor: 'var(--border-primary)', backgroundColor: 'var(--bg-elevated)' }}>
              <img
                src={agent.image}
                alt={agent.name}
                className="w-10 h-10 rounded-full object-cover border border-brass-600/20"
              />
              <div className="text-xs">
                <span className="block theme-text-secondary font-semibold">{agent.name}</span>
                <span className="block theme-text-faint text-[10px] font-mono">{agent.email}</span>
              </div>
            </div>

            {/* Inputs */}
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label className="font-mono text-[8px] uppercase tracking-widest theme-text-faint">FullName</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Genevieve Moreau"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full px-4 py-2.5 theme-bg-input border theme-border-input focus:border-brass-500 theme-text-heading font-sans text-xs focus:outline-none rounded placeholder-[var(--text-faint)]"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-mono text-[8px] uppercase tracking-widest theme-text-faint">Telephone Line</label>
                <input
                  type="tel"
                  required
                  placeholder="e.g., +61 491 555 782"
                  value={userPhone}
                  onChange={(e) => setUserPhone(e.target.value)}
                  className="w-full px-4 py-2.5 theme-bg-input border theme-border-input focus:border-brass-500 theme-text-heading font-sans text-xs focus:outline-none rounded placeholder-[var(--text-faint)]"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-mono text-[8px] uppercase tracking-widest theme-text-faint">Secure Email</label>
                <input
                  type="email"
                  required
                  placeholder="e.g., genevieve@moreau.com"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  className="w-full px-4 py-2.5 theme-bg-input border theme-border-input focus:border-brass-500 theme-text-heading font-sans text-xs focus:outline-none rounded placeholder-[var(--text-faint)]"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-mono text-[8px] uppercase tracking-widest theme-text-faint">Discreet message</label>
                <textarea
                  placeholder="Ask a question about layout specifications, materials, or arrange a private off-market calendar tour window..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-2.5 theme-bg-input border theme-border-input focus:border-brass-500 theme-text-heading font-sans text-xs focus:outline-none rounded resize-none placeholder-[var(--text-faint)]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 bg-brass-500 hover:bg-brass-400 text-neutral-950 font-sans font-bold text-xs uppercase tracking-widest transition-colors rounded-sm flex items-center justify-center gap-2"
            >
              {isSubmitting ? "Routing..." : "Transmit Private Message"}
              <Send className="w-3.5 h-3.5" />
            </button>

            <div className="flex items-center gap-1 justify-center py-0.5 font-mono text-[8px] theme-text-faint uppercase tracking-widest">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Full advisory non-disclosure agreement applies</span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
