import { useRef } from 'react';
import { ArrowLeft, ArrowRight, Compass } from 'lucide-react';
import { SUBURBS } from '../data/listings';

interface SuburbScrollProps {
  onSelectSuburb: (suburbName: string) => void;
}

export default function SuburbScroll({ onSelectSuburb }: SuburbScrollProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="suburb-explorer" className="theme-bg-page py-24 px-6 md:px-12 relative overflow-hidden border-t" style={{ borderColor: 'var(--border-subtle)' }}>
      <div className="max-w-7xl mx-auto">
        {/* Enclave Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Compass className="w-4 h-4 text-brass-400" />
              <span className="font-mono text-[9px] uppercase tracking-[0.35em] text-brass-400 font-bold">Curated Enclaves</span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl theme-text-heading font-light tracking-tight">
              Browse by <span className="italic text-brass-200">Refined Suburbs</span>
            </h2>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => scroll('left')}
              className="p-3 border theme-border hover:border-brass-500 rounded text-brass-400 hover:text-brass-300 cursor-pointer focus:outline-none transition-colors"
              style={{ backgroundColor: 'var(--bg-surface-alt)' }}
              aria-label="Scroll left"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-3 border theme-border hover:border-brass-500 rounded text-brass-400 hover:text-brass-300 cursor-pointer focus:outline-none transition-colors"
              style={{ backgroundColor: 'var(--bg-surface-alt)' }}
              aria-label="Scroll right"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Horizontal scroll grid list */}
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto scrollbar-none pb-4 snap-x snap-mandatory"
        >
          {SUBURBS.map((suburb) => (
            <button
              key={suburb.name}
              id={`suburb-filter-${suburb.name.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => onSelectSuburb(suburb.name)}
              className="flex-none w-[280px] md:w-[350px] aspect-[4/5] relative rounded-sm overflow-hidden group border theme-border hover:border-brass-500/50 snap-start text-left cursor-pointer focus:outline-none focus:ring-1 focus:ring-brass-500"
            >
              {/* Background cover image */}
              <img
                src={suburb.image}
                alt={suburb.name}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Dark Ambient Vignette Overlay */}
              <div className="absolute inset-0 bg-neutral-950/40 group-hover:bg-neutral-950/30 transition-colors duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent" />

              {/* Content Box */}
              <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 z-10 flex flex-col justify-end">
                <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-brass-400 block mb-1">
                  PRESTIGE ENCLAVE
                </span>
                <h3 className="font-serif text-2xl md:text-3xl text-neutral-100 font-semibold tracking-tight">
                  {suburb.name}
                </h3>
                <div className="h-[2px] w-12 bg-brass-500 mt-3 group-hover:w-full transition-all duration-550 ease-out" />
                <span className="font-mono text-[8.5px] uppercase tracking-widest text-stone-500 mt-2 block">
                  Click to explore active collections
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
