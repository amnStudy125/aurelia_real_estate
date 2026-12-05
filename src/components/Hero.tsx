import { useState, FormEvent } from 'react';
import { Search, MapPin, Home, BedDouble, DollarSign, ArrowRight } from 'lucide-react';
import { SUBURBS, TYPES } from '../data/listings';
import { useTheme } from '../ThemeContext';

interface HeroProps {
  onSearchSubmit: (params: { suburb: string; type: string; beds: string; price: string }) => void;
}

export default function Hero({ onSearchSubmit }: HeroProps) {
  const { theme } = useTheme();
  const [suburb, setSuburb] = useState('');
  const [type, setType] = useState('');
  const [beds, setBeds] = useState('');
  const [price, setPrice] = useState('');

  const [activeDropdown, setActiveDropdown] = useState<'suburb' | 'type' | 'beds' | 'price' | null>(null);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    onSearchSubmit({ suburb, type, beds, price });
    setActiveDropdown(null);
  };

  const clearSelection = (field: 'suburb' | 'type' | 'beds' | 'price') => {
    if (field === 'suburb') setSuburb('');
    if (field === 'type') setType('');
    if (field === 'beds') setBeds('');
    if (field === 'price') setPrice('');
  };

  return (
    <section id="cinematic-hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16" style={{ backgroundColor: 'var(--bg-elevated)' }}>
      {/* Cinematic Background Image with dark mask */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85"
          alt="Prestige Architectural Estate"
          className="w-full h-full object-cover scale-105 animate-[zoom-slow_25s_infinite_alternate]"
        />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(circle, transparent 20%, var(--hero-gradient-from) 100%)' }} />
        <div className="absolute inset-0" style={{ backgroundColor: 'var(--hero-mask-bg)' }} />
        <div className="absolute bottom-0 left-0 w-full h-64" style={{ background: `linear-gradient(to top, var(--hero-bottom-gradient), transparent)` }} />
      </div>

      {/* Hero Typography & Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white flex flex-col items-center mt-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 border border-brass-500/30 rounded-sm mb-6 backdrop-blur" style={{ backgroundColor: 'var(--bg-surface-alt)', opacity: 0.9 }}>
          <span className="w-1.5 h-1.5 bg-brass-400 rounded-full animate-pulse" />
          <span className="font-mono text-[9px] uppercase tracking-[0.43em] text-brass-300 font-bold">
            Prestige Portfolio Inclusions
          </span>
        </div>

        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-tight text-neutral-100 font-light leading-[1.05] max-w-4xl">
          Generational <br className="hidden md:inline" />
          <span className="font-normal italic text-brass-200">Prestige Estates</span>
        </h1>

        <p className="mt-6 font-sans text-stone-300 max-w-xl text-sm md:text-base tracking-[0.05em] leading-relaxed font-light">
          Discreetly managing the acquisition and sale of the Southern Hemisphere&apos;s most distinguished architectural legacies.
        </p>

        {/* Floating Segmented Search Bar */}
        <div className="mt-12 w-full max-w-4xl relative">
          <form
            onSubmit={handleSearch}
            className={`rounded p-2 md:p-1 flex flex-col md:flex-row gap-1 items-stretch transition-all duration-300 ${
              theme === 'dark' ? 'backdrop-blur-xl border shadow-2xl' : 'shadow-lg border-0'
            }`}
            style={{ 
              backgroundColor: theme === 'dark' ? 'var(--search-bg)' : '#ffffff', 
              borderColor: theme === 'dark' ? 'var(--brass-border-alpha-strong)' : 'transparent',
            }}
          >
            {/* Suburb Segment */}
            <div className="relative flex-1 group">
              <button
                type="button"
                onClick={() => setActiveDropdown(activeDropdown === 'suburb' ? null : 'suburb')}
                className="w-full text-left px-5 py-4 cursor-pointer rounded-sm transition-colors flex items-center justify-between"
                style={{ color: 'var(--text-primary)' }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-surface-hover)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-brass-400 shrink-0" />
                  <div>
                    <span className="block font-mono text-[9px] uppercase tracking-widest theme-text-muted">Suburb</span>
                    <span className="block text-sm font-sans font-medium" style={{ color: 'var(--text-heading)' }}>
                      {suburb || "All Suburbs"}
                    </span>
                  </div>
                </div>
                {suburb && (
                  <span
                    onClick={(e) => { e.stopPropagation(); clearSelection('suburb'); }}
                    className="text-xs theme-text-muted hover:text-white px-1.5 py-0.5 rounded"
                  >
                    ×
                  </span>
                )}
              </button>

              {activeDropdown === 'suburb' && (
                <div className="absolute top-[105%] left-0 w-full z-30 border border-brass-500/30 rounded-sm shadow-xl p-2 max-h-56 overflow-y-auto" style={{ backgroundColor: 'var(--dropdown-bg)' }}>
                  <button
                    type="button"
                    onClick={() => { setSuburb(''); setActiveDropdown(null); }}
                    className="w-full text-left px-3 py-2 text-xs font-sans theme-text-secondary hover:text-brass-400 rounded-sm transition-colors"
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-surface-hover)'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    All Suburbs
                  </button>
                  {SUBURBS.map((sub) => (
                    <button
                      key={sub.name}
                      type="button"
                      onClick={() => { setSuburb(sub.name); setActiveDropdown(null); }}
                      className="w-full text-left px-3 py-2 text-xs font-sans theme-text-secondary hover:text-brass-400 rounded-sm transition-colors"
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-surface-hover)'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                      {sub.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="hidden md:block w-[1px] bg-brass-600/20 my-3" />

            {/* Property Type Segment */}
            <div className="relative flex-1 group">
              <button
                type="button"
                onClick={() => setActiveDropdown(activeDropdown === 'type' ? null : 'type')}
                className="w-full text-left px-5 py-4 cursor-pointer rounded-sm transition-colors flex items-center justify-between"
                style={{ color: 'var(--text-primary)' }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-surface-hover)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <div className="flex items-center gap-3">
                  <Home className="w-4 h-4 text-brass-400 shrink-0" />
                  <div>
                    <span className="block font-mono text-[9px] uppercase tracking-widest theme-text-muted">Type</span>
                    <span className="block text-sm font-sans font-medium" style={{ color: 'var(--text-heading)' }}>
                      {type || "All Types"}
                    </span>
                  </div>
                </div>
                {type && (
                  <span
                    onClick={(e) => { e.stopPropagation(); clearSelection('type'); }}
                    className="text-xs theme-text-muted hover:text-white px-1.5 py-0.5 rounded"
                  >
                    ×
                  </span>
                )}
              </button>

              {activeDropdown === 'type' && (
                <div className="absolute top-[105%] left-0 w-full z-30 border border-brass-500/30 rounded-sm shadow-xl p-2 max-h-56 overflow-y-auto" style={{ backgroundColor: 'var(--dropdown-bg)' }}>
                  <button
                    type="button"
                    onClick={() => { setType(''); setActiveDropdown(null); }}
                    className="w-full text-left px-3 py-2 text-xs font-sans theme-text-secondary hover:text-brass-400 rounded-sm transition-colors"
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-surface-hover)'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    All Types
                  </button>
                  {TYPES.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => { setType(t); setActiveDropdown(null); }}
                      className="w-full text-left px-3 py-2 text-xs font-sans theme-text-secondary hover:text-brass-400 rounded-sm transition-colors"
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-surface-hover)'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="hidden md:block w-[1px] bg-brass-600/20 my-3" />

            {/* Bedrooms Segment */}
            <div className="relative flex-1 group">
              <button
                type="button"
                onClick={() => setActiveDropdown(activeDropdown === 'beds' ? null : 'beds')}
                className="w-full text-left px-5 py-4 cursor-pointer rounded-sm transition-colors flex items-center justify-between"
                style={{ color: 'var(--text-primary)' }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-surface-hover)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <div className="flex items-center gap-3">
                  <BedDouble className="w-4 h-4 text-brass-400 shrink-0" />
                  <div>
                    <span className="block font-mono text-[9px] uppercase tracking-widest theme-text-muted">Bedrooms</span>
                    <span className="block text-sm font-sans font-medium" style={{ color: 'var(--text-heading)' }}>
                      {beds ? `${beds} Bedrooms` : "Any Bed count"}
                    </span>
                  </div>
                </div>
                {beds && (
                  <span
                    onClick={(e) => { e.stopPropagation(); clearSelection('beds'); }}
                    className="text-xs theme-text-muted hover:text-white px-1.5 py-0.5 rounded"
                  >
                    ×
                  </span>
                )}
              </button>

              {activeDropdown === 'beds' && (
                <div className="absolute top-[105%] left-0 w-full z-30 border border-brass-500/30 rounded-sm shadow-xl p-2" style={{ backgroundColor: 'var(--dropdown-bg)' }}>
                  {['', '3', '4', '5'].map((b) => (
                    <button
                      key={b || 'any'}
                      type="button"
                      onClick={() => { setBeds(b); setActiveDropdown(null); }}
                      className="w-full text-left px-3 py-2 text-xs font-sans theme-text-secondary hover:text-brass-400 rounded-sm transition-colors"
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-surface-hover)'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                      {b ? `${b}+ Bedrooms` : "Any Bed count"}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="hidden md:block w-[1px] bg-brass-600/20 my-3" />

            {/* Price Range Segment */}
            <div className="relative flex-1 group">
              <button
                type="button"
                onClick={() => setActiveDropdown(activeDropdown === 'price' ? null : 'price')}
                className="w-full text-left px-5 py-4 cursor-pointer rounded-sm transition-colors flex items-center justify-between"
                style={{ color: 'var(--text-primary)' }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-surface-hover)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <div className="flex items-center gap-3">
                  <DollarSign className="w-4 h-4 text-brass-400 shrink-0" />
                  <div>
                    <span className="block font-mono text-[9px] uppercase tracking-widest theme-text-muted">Max Budget</span>
                    <span className="block text-sm font-sans font-medium" style={{ color: 'var(--text-heading)' }}>
                      {price ? `Under $${parseInt(price) / 1000000}M` : "No Limit"}
                    </span>
                  </div>
                </div>
                {price && (
                  <span
                    onClick={(e) => { e.stopPropagation(); clearSelection('price'); }}
                    className="text-xs theme-text-muted hover:text-white px-1.5 py-0.5 rounded"
                  >
                    ×
                  </span>
                )}
              </button>

              {activeDropdown === 'price' && (
                <div className="absolute top-[105%] left-0 w-full z-30 border border-brass-500/30 rounded-sm shadow-xl p-2 max-h-56 overflow-y-auto" style={{ backgroundColor: 'var(--dropdown-bg)' }}>
                  <button
                    type="button"
                    onClick={() => { setPrice(''); setActiveDropdown(null); }}
                    className="w-full text-left px-3 py-2 text-xs font-sans theme-text-secondary hover:text-brass-400 rounded-sm transition-colors"
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-surface-hover)'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    No Limit
                  </button>
                  {['10000000', '15000000', '20000000'].map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => { setPrice(p); setActiveDropdown(null); }}
                      className="w-full text-left px-3 py-2 text-xs font-sans theme-text-secondary hover:text-brass-400 rounded-sm transition-colors"
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-surface-hover)'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                      Under ${parseInt(p) / 1000000} Million
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Action Call Button */}
            <button
              type="submit"
              id="hero-search-submit"
              className="flex items-center justify-center p-4 md:px-6 bg-brass-500 hover:bg-brass-400 text-neutral-950 font-sans tracking-wider text-xs uppercase font-bold rounded-sm gap-2 transition-all duration-300 cursor-pointer focus:outline-none shrink-0"
            >
              <span className="md:hidden">Search Selection</span>
              <Search className="w-4 h-4 font-bold" />
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
