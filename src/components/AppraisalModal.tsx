import React, { useState } from 'react';
import { X, ShieldCheck, Mail, Phone, Landmark, AlignLeft, BedDouble, ChevronRight } from 'lucide-react';
import { TYPES } from '../data/listings';

interface AppraisalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (newAppraisal: { address: string; name: string; email: string; phone: string; type: string; beds: number }) => void;
}

export default function AppraisalModal({ isOpen, onClose, onSuccess }: AppraisalModalProps) {
  const [address, setAddress] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [type, setType] = useState('Estate');
  const [beds, setBeds] = useState(4);
  const [notes, setNotes] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!address.trim() || !name.trim() || !email.trim() || !phone.trim()) {
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      onSuccess({
        address,
        name,
        email,
        phone,
        type,
        beds,
      });
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  const handleReset = () => {
    setAddress('');
    setName('');
    setEmail('');
    setPhone('');
    setType('Estate');
    setBeds(4);
    setNotes('');
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      id="appraisal-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md animate-fade-in"
      style={{ backgroundColor: 'var(--bg-overlay)' }}
    >
      <div
        id="appraisal-modal-box"
        className="relative w-full max-w-2xl theme-bg-surface border rounded theme-shadow-elevated p-6 md:p-10 max-h-[90vh] overflow-y-auto"
        style={{ borderColor: 'var(--brass-border-alpha-strong)', color: 'var(--text-primary)' }}
      >
        {/* Close Button */}
        <button
          onClick={handleReset}
          className="absolute top-6 right-6 theme-text-muted hover:theme-text-heading transition-colors p-1 rounded cursor-pointer focus:outline-none"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-10 animate-fade-in flex flex-col items-center">
            <div className="w-16 h-16 bg-brass-400/10 border border-brass-500 text-brass-400 flex items-center justify-center rounded-full mb-6">
              ✓
            </div>
            <h2 className="font-serif text-2xl md:text-3xl theme-text-heading tracking-wide">
              Valuation Request Logged
            </h2>
            <p className="text-sm theme-text-muted mt-3 max-w-md mx-auto leading-relaxed font-light">
              Your confidential property appraisal parameters have been registered under private security seal. A principal partner will evaluate the suburb database metrics and correspond shortly.
            </p>
            <div className="h-[1px] w-24 my-8" style={{ backgroundColor: 'var(--border-primary)' }} />
            <button
              onClick={handleReset}
              className="px-6 py-3 bg-brass-500 hover:bg-brass-400 text-neutral-950 text-xs font-sans font-bold tracking-widest uppercase transition-colors rounded-sm cursor-pointer focus:outline-none"
            >
              Return to Catalogues
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Landmark className="w-5 h-5 text-brass-400" />
                <span className="font-mono text-[9px] uppercase tracking-[0.35em] text-brass-400 font-bold">Confidential Filing</span>
              </div>
              <h2 className="font-serif text-2xl md:text-3xl theme-text-heading tracking-tight leading-tight">
                Prestige Appraisal Registration
              </h2>
              <p className="text-xs theme-text-muted mt-2 font-light">
                Provide comprehensive structural details of your sovereign property below. Handled under strict discretion guidelines.
              </p>
            </div>

            <div className="h-[1px]" style={{ backgroundColor: 'var(--border-primary)' }} />

            {/* Form Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[8.5px] uppercase tracking-widest theme-text-faint">Holder FullName</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Charles Moreau"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 theme-bg-input border theme-border-input focus:border-brass-500 theme-text-heading font-sans text-xs focus:outline-none rounded placeholder-[var(--text-faint)]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[8.5px] uppercase tracking-widest theme-text-faint">Sovereign Phone</label>
                <input
                  type="tel"
                  required
                  placeholder="e.g., +61 491 555 782"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 theme-bg-input border theme-border-input focus:border-brass-500 theme-text-heading font-sans text-xs focus:outline-none rounded placeholder-[var(--text-faint)]"
                />
              </div>

              <div className="flex flex-col gap-1.5 md:col-span-2">
                <label className="font-mono text-[8.5px] uppercase tracking-widest theme-text-faint">Secure Email</label>
                <input
                  type="email"
                  required
                  placeholder="e.g., charles@moreau.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 theme-bg-input border theme-border-input focus:border-brass-500 theme-text-heading font-sans text-xs focus:outline-none rounded placeholder-[var(--text-faint)]"
                />
              </div>

              <div className="flex flex-col gap-1.5 md:col-span-2">
                <label className="font-mono text-[8.5px] uppercase tracking-widest theme-text-faint">Absolute Property Address</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., 24 Wolseley Crescent, Point Piper NSW"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-4 py-3 theme-bg-input border theme-border-input focus:border-brass-500 theme-text-heading font-sans text-xs focus:outline-none rounded placeholder-[var(--text-faint)]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[8.5px] uppercase tracking-widest theme-text-faint">Asset Category</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full px-4 py-3 theme-bg-input border theme-border-input focus:border-brass-500 theme-text-secondary font-sans text-xs focus:outline-none rounded cursor-pointer"
                >
                  {TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[8.5px] uppercase tracking-widest theme-text-faint flex items-center gap-1">
                  <BedDouble className="w-3 h-3 theme-text-faint" />
                  Suite / Bedroom Count
                </label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  required
                  value={beds}
                  onChange={(e) => setBeds(parseInt(e.target.value))}
                  className="w-full px-4 py-3 theme-bg-input border theme-border-input focus:border-brass-500 theme-text-heading font-sans text-xs focus:outline-none rounded"
                />
              </div>

              <div className="flex flex-col gap-1.5 md:col-span-2">
                <label className="font-mono text-[8.5px] uppercase tracking-widest theme-text-faint flex items-center gap-1">
                  <AlignLeft className="w-3 h-3 theme-text-faint" />
                  Advisory Notes
                </label>
                <textarea
                  placeholder="Include architectural specifications, historic heritage details, or off-market placement instructions..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 theme-bg-input border theme-border-input focus:border-brass-500 theme-text-heading font-sans text-xs focus:outline-none rounded placeholder-[var(--text-faint)] resize-none"
                />
              </div>
            </div>

            <div className="h-[1px] mt-2" style={{ backgroundColor: 'var(--border-primary)' }} />

            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 theme-text-faint font-mono text-[9px] uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4 text-brass-500" />
                <span>Encrypted secure channel</span>
              </div>
              <div className="flex gap-3 w-full md:w-auto">
                <button
                  type="button"
                  onClick={handleReset}
                  className="flex-1 md:flex-none px-6 py-3 border theme-border hover:border-[var(--text-muted)] theme-text-secondary text-xs font-sans tracking-widest uppercase transition-colors rounded-sm cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 md:flex-none px-8 py-3 bg-brass-500 hover:bg-brass-400 text-neutral-950 font-sans font-bold text-xs uppercase tracking-widest transition-colors rounded-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? "Submitting File..." : "Authenticate File"}
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
