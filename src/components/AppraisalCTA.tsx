import React, { useState } from 'react';
import { Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

interface AppraisalCTAProps {
  onSuccess: (newAppraisal: { address: string; name: string; email: string; phone: string }) => void;
  onOpenAppraisalModal: () => void;
}

export default function AppraisalCTA({ onSuccess, onOpenAppraisalModal }: AppraisalCTAProps) {
  const [address, setAddress] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!address.trim() || !email.trim()) {
      // Direct validation
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      onSuccess({
        address,
        name: "Valued Client",
        email,
        phone: "Not Provided",
      });
      setIsSubmitting(false);
      setSubmitted(true);
      setAddress('');
      setEmail('');
      // Auto reset success message after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    }, 1200);
  };

  return (
    <section id="charcoal-appraisal-cta" className="theme-bg-surface border-y py-20 px-6 md:px-12 relative overflow-hidden" style={{ borderColor: 'var(--brass-border-alpha-strong)' }}>
      {/* Absolute brass visual sidebars */}
      <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-brass-500" />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Narrative columns (7 cols) */}
        <div className="lg:col-span-6 xl:col-span-7">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-brass-400" />
            <span className="font-mono text-[9px] uppercase tracking-[0.35em] text-brass-400 font-bold">
              Capital Valuation Audit
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl theme-text-heading tracking-tight leading-[1.1] font-light">
            Assess the Caliber of Your <span className="italic text-brass-200">Residential Equity</span>
          </h2>
          <p className="mt-4 font-sans theme-text-secondary text-xs md:text-sm tracking-wide leading-relaxed max-w-xl">
            A meticulous, private market appraisal is the first absolute foundation of a sovereign asset portfolio. Cooperate with Aurelia Estates for an off-market analytical valuation report of your property.
          </p>
          <div className="flex items-center gap-2 mt-6 theme-text-muted text-xs font-mono tracking-wider">
            <ShieldCheck className="w-4 h-4 text-brass-500" />
            <span>Guaranteed absolute digital discretion & confidentiality.</span>
          </div>
        </div>

        {/* Action Form Column (5 cols) */}
        <div className="lg:col-span-6 xl:col-span-5 border p-6 md:p-8 rounded backdrop-blur theme-shadow-elevated" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-primary)' }}>
          {submitted ? (
            <div className="text-center py-6 animate-fade-in">
              <div className="w-12 h-12 bg-brass-500/10 border border-brass-500 text-brass-400 flex items-center justify-center rounded-full mx-auto mb-4">
                ✓
              </div>
              <h3 className="font-serif text-lg theme-text-heading uppercase tracking-wider">Evaluation Structured</h3>
              <p className="text-xs theme-text-muted mt-2 max-w-sm mx-auto leading-relaxed">
                Your credentials have been authenticated. Our Principal Advisors will make secure contact via telephone or encrypted email to align scheduling within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <h3 className="font-serif text-lg theme-text-secondary tracking-wide">Discreet Evaluation Request</h3>
              
              <div className="flex flex-col gap-1">
                <label className="font-mono text-[8px] uppercase tracking-widest theme-text-faint">Property Location Address</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., 24 Wolseley Crescent, Point Piper"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-4 py-3 theme-bg-input border theme-border-input focus:border-brass-500 theme-text-heading font-sans text-xs focus:outline-none transition-colors rounded placeholder-[var(--text-faint)]"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-mono text-[8px] uppercase tracking-widest theme-text-faint">Primary Contact Email</label>
                <input
                  type="email"
                  required
                  placeholder="e.g., alexander@vance.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 theme-bg-input border theme-border-input focus:border-brass-500 theme-text-heading font-sans text-xs focus:outline-none transition-colors rounded placeholder-[var(--text-faint)]"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-brass-500 hover:bg-brass-400 text-neutral-950 font-sans font-bold text-xs uppercase tracking-widest transition-all duration-300 rounded flex items-center justify-center gap-2 cursor-pointer focus:outline-none"
              >
                {isSubmitting ? "Processing Registry..." : "Initiate Audit"}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <div className="text-center mt-2">
                <button
                  type="button"
                  onClick={onOpenAppraisalModal}
                  className="text-2xs font-mono text-brass-400 hover:text-brass-300 underline uppercase tracking-widest cursor-pointer focus:outline-none"
                >
                  Or enter advanced property specs
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
