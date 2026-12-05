import { KeyRound, ShieldCheck, Mail } from 'lucide-react';

interface EditorialSplitProps {
  onOpenAppraisalModal: () => void;
}

export default function EditorialSplit({ onOpenAppraisalModal }: EditorialSplitProps) {
  return (
    <section id="editorial-split" className="theme-bg-page border-t py-24 md:py-32 px-6 md:px-12 relative" style={{ borderColor: 'var(--border-subtle)' }}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        
        {/* Typographic narrative - 7 columns on desktops */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 mb-4">
            <KeyRound className="w-4 h-4 text-brass-400" />
            <span className="font-mono text-[9px] uppercase tracking-[0.35em] text-brass-400 font-bold">
              Bespoke Sales Advisory
            </span>
          </div>

          <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl tracking-tight theme-text-heading font-light leading-[1.1] max-w-2xl">
            Selling Generational Wealth With <span className="italic text-brass-200">Discretion & Distinction</span>
          </h2>

          <div className="h-[1px] w-24 bg-brass-500/40 my-6" />

          <p className="font-sans theme-text-secondary text-sm md:text-base tracking-[0.03em] leading-relaxed font-light max-w-xl">
            At Aurelia Estates, we view prestige properties not as real estate, but as fine art. Our bespoke campaign philosophies are designed for proprietors who require absolute confidentiality paired with maximum competitive pressure.
          </p>

          <p className="mt-4 font-sans theme-text-muted text-xs md:text-sm tracking-wide leading-relaxed max-w-xl">
            Over 65% of our listings never reach public channels. Through our private, highly guarded Aurelia Syndicate registry, we align elite properties with pre-qualified buyers of significance globally to ensure your asset is never commoditized.
          </p>

          {/* Premium Advisory Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="flex items-start gap-4">
              <div className="p-2 border rounded" style={{ borderColor: 'var(--brass-border-alpha)', backgroundColor: 'var(--bg-surface-alt)' }}>
                <ShieldCheck className="w-4 h-4 text-brass-400" />
              </div>
              <div>
                <h4 className="font-serif text-base theme-text-secondary">Confidential Off-Market Placements</h4>
                <p className="text-xs theme-text-muted mt-1">Sovereign placements without public price indexing or digital footprints.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="p-2 border rounded" style={{ borderColor: 'var(--brass-border-alpha)', backgroundColor: 'var(--bg-surface-alt)' }}>
                <Mail className="w-4 h-4 text-brass-400" />
              </div>
              <div>
                <h4 className="font-serif text-base theme-text-secondary">The Aurelia Syndicate</h4>
                <p className="text-xs theme-text-muted mt-1">Direct access to a vetted pool of 12,500+ private capital buyers.</p>
              </div>
            </div>
          </div>

          {/* Call to action boutons */}
          <div className="flex flex-wrap gap-4 mt-10">
            <button
              id="editorial-inquiry-btn"
              onClick={onOpenAppraisalModal}
              className="px-6 py-3 bg-brass-500 hover:bg-brass-400 text-neutral-950 text-xs font-sans font-bold tracking-widest uppercase transition-colors rounded-sm cursor-pointer focus:outline-none"
            >
              Inquire Discreetly
            </button>
            <button
              id="editorial-pdf-btn"
              onClick={onOpenAppraisalModal}
              className="px-6 py-3 border theme-border hover:border-brass-400 theme-text-heading hover:text-brass-300 text-xs font-sans tracking-widest uppercase transition-colors rounded-sm cursor-pointer focus:outline-none"
            >
              Request Presentation Deck
            </button>
          </div>
        </div>

        {/* Cinematic split photo - 5 columns on desktops */}
        <div className="lg:col-span-5 relative group">
          {/* Main frame border representing high art framing */}
          <div className="absolute -inset-3 border border-brass-600/20 rounded-sm scale-95 group-hover:scale-100 transition-transform duration-500 -z-10" />
          
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm border theme-border theme-shadow-elevated">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80"
              alt="Luxury residence terrace overview"
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-103"
            />
            {/* Ambient gradients */}
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/40 via-transparent to-transparent animate-fade-in" />
            
            {/* Float details box */}
            <div className="absolute bottom-6 left-6 right-6 p-4 border border-brass-600/30 bg-neutral-900/90 backdrop-blur rounded-sm flex items-center justify-between">
              <div>
                <span className="block font-mono text-[8px] uppercase tracking-widest text-stone-500">Advisory Placement</span>
                <span className="block font-serif text-sm text-neutral-100">Bespoke Campaign Gallery</span>
              </div>
              <span className="font-mono text-[10px] text-brass-400">© 2026</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
