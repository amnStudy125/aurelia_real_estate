import { useState, useEffect } from 'react';
import { Landmark, CalendarDays, Coins, ShieldCheck, ClipboardCheck, ArrowRight, Trash2 } from 'lucide-react';
import { AppraisalRequest } from '../types';

interface AppraisalsRegistryProps {
  onNavigateHome: () => void;
  onOpenAppraisalModal: () => void;
  onNavigateToListing: (id: string) => void;
}

export default function AppraisalsRegistry({ onNavigateHome, onOpenAppraisalModal, onNavigateToListing }: AppraisalsRegistryProps) {
  const [appraisals, setAppraisals] = useState<AppraisalRequest[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);

  const loadData = () => {
    // Load appraisals
    const storedAppraisals = JSON.parse(localStorage.getItem('aurelia_appraisals') || '[]');
    setAppraisals(storedAppraisals);

    // Load bookings
    const storedBookings = JSON.parse(localStorage.getItem('aurelia_bookings') || '[]');
    setBookings(storedBookings);
  };

  useEffect(() => {
    loadData();

    // Set up popstate/change tracking
    window.addEventListener('appraisalCountChanged', loadData);
    return () => window.removeEventListener('appraisalCountChanged', loadData);
  }, []);

  const deleteAppraisal = (id: string) => {
    const updated = appraisals.filter(item => item.id !== id);
    localStorage.setItem('aurelia_appraisals', JSON.stringify(updated));
    setAppraisals(updated);
    window.dispatchEvent(new Event('appraisalCountChanged'));
  };

  const deleteBooking = (id: string) => {
    const updated = bookings.filter(item => item.id !== id);
    localStorage.setItem('aurelia_bookings', JSON.stringify(updated));
    setBookings(updated);
    window.dispatchEvent(new Event('appraisalCountChanged'));
  };

  return (
    <div id="appraisals-registry-page" className="theme-bg-page min-h-screen theme-text-primary pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Title Block */}
        <div className="mb-12 border-b pb-10 flex flex-col md:flex-row md:items-end justify-between gap-6" style={{ borderColor: 'var(--border-subtle)' }}>
          <div>
            <span className="font-mono text-[9px] uppercase tracking-[0.43em] text-brass-400 block mb-2 font-bold animate-fade-in">
              Secure Desk
            </span>
            <h1 className="font-serif text-4xl md:text-6xl theme-text-heading font-light tracking-tight">
              Aurelia <span className="italic text-brass-200">Portfolio Hub</span>
            </h1>
          </div>
          <button
            onClick={onNavigateHome}
            className="text-2xs font-mono text-brass-400 hover:text-brass-300 uppercase tracking-widest underline cursor-pointer focus:outline-none"
          >
            ← Back to Home Salon
          </button>
        </div>

        {/* Outer Split Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left panel: Valuation Requests list (7 cols) */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between mb-8 border-b pb-3" style={{ borderColor: 'var(--border-subtle)' }}>
              <h2 className="font-serif text-xl md:text-2xl theme-text-secondary flex items-center gap-2">
                <Coins className="w-5 h-5 text-brass-400" />
                Appraisal Audit Audits
              </h2>
              <span className="font-mono text-[9px] uppercase tracking-widest theme-text-faint">
                {appraisals.length} Covenants Lodged
              </span>
            </div>

            {appraisals.length === 0 ? (
              <div className="border border-dashed p-10 text-center rounded mb-8" style={{ borderColor: 'var(--border-primary)', backgroundColor: 'var(--bg-surface)' }}>
                <p className="text-sm theme-text-muted leading-relaxed font-light">
                  No property metrics have been logged for valuation yet. Click below to file an appraisal request.
                </p>
                <button
                  onClick={onOpenAppraisalModal}
                  className="mt-6 px-5 py-2.5 theme-bg-surface border hover:border-brass-400 text-brass-300 font-sans text-xs uppercase tracking-widest transition-colors rounded-sm cursor-pointer"
                  style={{ borderColor: 'var(--brass-border-alpha-strong)' }}
                >
                  File Appraisal Form
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-6 mb-8 animate-fade-in">
                {appraisals.map((app) => (
                  <div
                    key={app.id}
                    className="p-6 theme-bg-card border theme-border hover:border-brass-600/30 rounded relative group transition-colors"
                  >
                    {/* Delete button */}
                    <button
                      onClick={() => deleteAppraisal(app.id)}
                      className="absolute top-6 right-6 opacity-40 hover:opacity-100 hover:text-red-400 transition-opacity p-1.5 border theme-border rounded cursor-pointer"
                      style={{ backgroundColor: 'var(--bg-elevated)' }}
                      title="Revoke request"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>

                    <span className="block font-mono text-[9px] uppercase tracking-widest text-brass-400 mb-1 font-semibold">
                      ID: VAL-{app.id.slice(0, 8).toUpperCase()}
                    </span>
                    
                    <h3 className="font-serif text-xl theme-text-heading mb-2 leading-tight">
                      {app.propertyAddress}
                    </h3>

                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 font-mono text-[10px] theme-text-muted mt-4 pt-4 border-t" style={{ borderColor: 'var(--border-primary)' }}>
                      <div>
                        <span className="block theme-text-faint uppercase tracking-widest text-[8px]">Category</span>
                        <span className="theme-text-secondary">{app.propertyType}</span>
                      </div>
                      <div>
                        <span className="block theme-text-faint uppercase tracking-widest text-[8px]">Bed suites</span>
                        <span className="theme-text-secondary">{app.beds} Beds</span>
                      </div>
                      <div>
                        <span className="block theme-text-faint uppercase tracking-widest text-[8px]">Status</span>
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-brass-400/10 text-brass-300 border border-brass-400/20 font-bold text-[8.5px]">
                          <ClipboardCheck className="w-2.5 h-2.5" />
                          Authenticated {app.status}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 text-xs font-sans theme-text-muted font-light border-t pt-3" style={{ borderColor: 'var(--border-primary)' }}>
                      <span className="theme-text-faint">Contact details logged:</span> {app.name} &bull; {app.email} &bull; {app.phone}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right panel: Booked Tours list (5 cols) */}
          <div className="lg:col-span-5">
            <div className="flex items-center justify-between mb-8 border-b pb-3" style={{ borderColor: 'var(--border-subtle)' }}>
              <h2 className="font-serif text-xl md:text-2xl theme-text-secondary flex items-center gap-2">
                <CalendarDays className="w-5 h-5 text-brass-400" />
                Tour Admittances
              </h2>
              <span className="font-mono text-[9px] uppercase tracking-widest theme-text-faint">
                {bookings.length} Schedulers
              </span>
            </div>

            {bookings.length === 0 ? (
              <div className="border border-dashed p-10 text-center rounded" style={{ borderColor: 'var(--border-primary)', backgroundColor: 'var(--bg-surface)' }}>
                <p className="text-sm theme-text-muted leading-relaxed font-light">
                  No tour entry tickets have been booked yet. Explore our listings to secure attendance badges.
                </p>
                <button
                  onClick={onNavigateHome}
                  className="mt-6 px-5 py-2.5 theme-bg-surface border hover:border-brass-400 text-brass-300 font-sans text-xs uppercase tracking-widest transition-colors rounded-sm cursor-pointer"
                  style={{ borderColor: 'var(--brass-border-alpha-strong)' }}
                >
                  Explore Collections
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-6 animate-fade-in">
                {bookings.map((b) => (
                  <div
                    key={b.id}
                    className="p-6 theme-bg-card border theme-border hover:border-brass-600/30 rounded relative group transition-colors"
                  >
                    {/* Delete button */}
                    <button
                      onClick={() => deleteBooking(b.id)}
                      className="absolute top-6 right-6 opacity-40 hover:opacity-100 hover:text-red-400 transition-opacity p-1.5 border theme-border rounded cursor-pointer"
                      style={{ backgroundColor: 'var(--bg-elevated)' }}
                      title="Cancel reservation"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>

                    <span className="block font-mono text-[9px] uppercase tracking-widest text-brass-400 mb-1 font-semibold">
                      TICKET ID: {b.id.slice(0, 8).toUpperCase()}
                    </span>
                    
                    <button
                      onClick={() => onNavigateToListing(b.propertyId)}
                      className="font-serif text-lg theme-text-heading hover:text-brass-300 transition-colors text-left font-semibold block mb-0.5 leading-tight"
                    >
                      {b.propertyTitle}
                    </button>
                    <span className="block font-mono text-[9.5px] uppercase tracking-widest theme-text-faint">
                      {b.suburb}
                    </span>

                    <div className="mt-4 p-3 border rounded flex flex-col gap-1" style={{ borderColor: 'var(--border-primary)', backgroundColor: 'var(--bg-elevated)' }}>
                      <span className="font-mono text-[8px] uppercase tracking-widest theme-text-muted">Scheduled Admittance:</span>
                      <span className="text-xs font-sans theme-text-heading font-medium">{b.date}</span>
                      <span className="font-mono text-[10px] text-brass-400 font-semibold">{b.time}</span>
                    </div>

                    <div className="mt-4 border-t pt-3 flex items-center justify-between text-xs font-sans theme-text-muted font-light" style={{ borderColor: 'var(--border-primary)' }}>
                      <span>Admitted Client: <strong className="theme-text-secondary">{b.clientName}</strong></span>
                      <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-green-500/10 text-green-400 border border-green-550/20 text-[9.5px] font-mono uppercase font-bold">
                        ✓ Approved
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Global Security Warning Card */}
        <div className="mt-16 p-6 border rounded flex flex-col md:flex-row md:items-center justify-between gap-6 max-w-7xl mx-auto" style={{ borderColor: 'var(--brass-border-alpha)', backgroundColor: 'var(--bg-card)' }}>
          <div className="flex items-start md:items-center gap-4">
            <div className="p-3 bg-brass-400/15 border border-brass-500/20 rounded">
              <ShieldCheck className="w-5 h-5 text-brass-400" />
            </div>
            <div>
              <h4 className="font-serif text-base theme-text-secondary">Discretion Covenant & Encryption Protocol</h4>
              <p className="text-xs theme-text-muted leading-relaxed font-light mt-0.5">
                All logged valuation files and tour entries are locked onto local cookies sandbox cache. No corporate logs are indexing secondary digital parameters.
              </p>
            </div>
          </div>
          <button
            onClick={onOpenAppraisalModal}
            className="px-6 py-3 bg-brass-500 hover:bg-brass-400 text-neutral-950 text-xs font-sans font-bold tracking-widest uppercase transition-colors rounded-sm whitespace-nowrap cursor-pointer text-center"
          >
            File New Appraisal Request
          </button>
        </div>

      </div>
    </div>
  );
}
