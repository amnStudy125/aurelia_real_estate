import { useState, useEffect } from 'react';
import { Search, MapPin, Inbox, Home, BedDouble, DollarSign, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { LISTINGS, SUBURBS, TYPES } from '../data/listings';
import { Listing } from '../types';
import ListingCard from '../components/ListingCard';

interface ListingsListProps {
  initialSearchValues?: {
    suburb: string;
    type: string;
    beds: string;
    price: string;
  };
  onNavigateToDetail: (id: string) => void;
  onClearFilters: () => void;
}

export default function ListingsList({ initialSearchValues, onNavigateToDetail, onClearFilters }: ListingsListProps) {
  // Filters state
  const [selectedSuburb, setSelectedSuburb] = useState(initialSearchValues?.suburb || '');
  const [selectedType, setSelectedType] = useState(initialSearchValues?.type || '');
  const [selectedBeds, setSelectedBeds] = useState(initialSearchValues?.beds || '');
  const [selectedPrice, setSelectedPrice] = useState(initialSearchValues?.price || '');
  const [keyword, setKeyword] = useState('');
  const [sortBy, setSortBy] = useState<'price-desc' | 'price-asc' | 'sqm-desc'>('price-desc');

  // Synchronize when the user triggers a search from the Hero
  useEffect(() => {
    if (initialSearchValues) {
      setSelectedSuburb(initialSearchValues.suburb);
      setSelectedType(initialSearchValues.type);
      setSelectedBeds(initialSearchValues.beds);
      setSelectedPrice(initialSearchValues.price);
    }
  }, [initialSearchValues]);

  // Compute filtered listings
  const filteredListings = LISTINGS.filter((item) => {
    // Suburb match
    if (selectedSuburb && item.suburb.toLowerCase() !== selectedSuburb.toLowerCase()) {
      return false;
    }
    // Type match
    if (selectedType && item.type.toLowerCase() !== selectedType.toLowerCase()) {
      return false;
    }
    // Bed count match
    if (selectedBeds && item.beds < parseInt(selectedBeds)) {
      return false;
    }
    // Price match
    if (selectedPrice && item.price > parseInt(selectedPrice)) {
      return false;
    }
    // Keyword match
    if (keyword.trim()) {
      const searchStr = keyword.toLowerCase();
      const matchTitle = item.title.toLowerCase().includes(searchStr);
      const matchDesc = item.description.toLowerCase().includes(searchStr);
      const matchAddr = item.address.toLowerCase().includes(searchStr);
      const matchHighlight = item.highlights.some((h) => h.toLowerCase().includes(searchStr));
      
      if (!matchTitle && !matchDesc && !matchAddr && !matchHighlight) {
        return false;
      }
    }
    return true;
  }).sort((a, b) => {
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'sqm-desc') return b.sqm - a.sqm;
    return 0;
  });

  const handleResetFilters = () => {
    setSelectedSuburb('');
    setSelectedType('');
    setSelectedBeds('');
    setSelectedPrice('');
    setKeyword('');
    onClearFilters();
  };

  return (
    <div id="listings-page-container" className="theme-bg-page min-h-screen theme-text-primary pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Page title header */}
        <div className="mb-12 border-b pb-10 flex flex-col md:flex-row md:items-end justify-between gap-6" style={{ borderColor: 'var(--border-subtle)' }}>
          <div>
            <span className="font-mono text-[9px] uppercase tracking-[0.43em] text-brass-400 block mb-2 font-bold animate-fade-in">
              Active Inventory
            </span>
            <h1 className="font-serif text-4xl md:text-6xl theme-text-heading font-light tracking-tight">
              Prestige <span className="italic text-brass-200">Catalogues</span>
            </h1>
          </div>
          <div className="theme-text-muted text-xs font-mono tracking-widest uppercase">
            Showing <span className="text-brass-300 font-bold">{filteredListings.length}</span> of {LISTINGS.length} Estates Secured
          </div>
        </div>

        {/* Filters and Keyword Sidebar/Row layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-12">
          
          {/* Controls Box */}
          <div className="lg:col-span-1 flex flex-col gap-6 border p-6 rounded-sm h-fit" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-primary)' }}>
            <div className="flex items-center justify-between pb-4 border-b" style={{ borderColor: 'var(--border-primary)' }}>
              <span className="font-serif text-lg tracking-wide theme-text-secondary flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-brass-400" />
                Refine Search
              </span>
              {(selectedSuburb || selectedType || selectedBeds || selectedPrice || keyword) && (
                <button
                  onClick={handleResetFilters}
                  className="text-2xs font-mono text-brass-400 hover:text-brass-300 uppercase tracking-widest underline cursor-pointer"
                >
                  Clear All
                </button>
              )}
            </div>

            {/* Keyword Search Input */}
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[8px] uppercase tracking-widest theme-text-faint">Keyword Lookup</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="e.g., concrete, pool, sauna"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 theme-bg-input border theme-border-input focus:border-brass-500 theme-text-heading font-sans text-xs focus:outline-none transition-colors rounded placeholder-[var(--text-faint)]"
                />
                <Search className="w-3.5 h-3.5 theme-text-faint absolute left-3 top-3.5" />
              </div>
            </div>

            {/* Suburb Selector */}
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[8px] uppercase tracking-widest theme-text-faint">Prestige Enclave</label>
              <select
                value={selectedSuburb}
                onChange={(e) => setSelectedSuburb(e.target.value)}
                className="w-full px-3 py-2.5 theme-bg-input border theme-border-input focus:border-brass-500 theme-text-secondary font-sans text-xs focus:outline-none transition-colors rounded cursor-pointer"
              >
                <option value="">All Suburbs</option>
                {SUBURBS.map((sub) => (
                  <option key={sub.name} value={sub.name}>{sub.name}</option>
                ))}
              </select>
            </div>

            {/* Property Type Selector */}
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[8px] uppercase tracking-widest theme-text-faint">Property Category</label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-3 py-2.5 theme-bg-input border theme-border-input focus:border-brass-500 theme-text-secondary font-sans text-xs focus:outline-none transition-colors rounded cursor-pointer"
              >
                <option value="">All Categories</option>
                {TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            {/* Bedroom selector */}
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[8px] uppercase tracking-widest theme-text-faint">Bedroom Minimum</label>
              <select
                value={selectedBeds}
                onChange={(e) => setSelectedBeds(e.target.value)}
                className="w-full px-3 py-2.5 theme-bg-input border theme-border-input focus:border-brass-500 theme-text-secondary font-sans text-xs focus:outline-none transition-colors rounded cursor-pointer"
              >
                <option value="">Any Beds</option>
                <option value="3">3+ Bedrooms</option>
                <option value="4">4+ Bedrooms</option>
                <option value="5">5+ Bedrooms</option>
              </select>
            </div>

            {/* Max Budget Limit */}
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[8px] uppercase tracking-widest theme-text-faint">Maximum Budget</label>
              <select
                value={selectedPrice}
                onChange={(e) => setSelectedPrice(e.target.value)}
                className="w-full px-3 py-2.5 theme-bg-input border theme-border-input focus:border-brass-500 theme-text-secondary font-sans text-xs focus:outline-none transition-colors rounded cursor-pointer"
              >
                <option value="">No Limit</option>
                <option value="10000000">Under $10.0 Million</option>
                <option value="15000000">Under $15.0 Million</option>
                <option value="20000000">Under $20.0 Million</option>
              </select>
            </div>

            {/* Sorter Selector */}
            <div className="flex flex-col gap-1.5 pt-4 border-t" style={{ borderColor: 'var(--border-primary)' }}>
              <label className="font-mono text-[8px] uppercase tracking-widest theme-text-faint flex items-center gap-1">
                <ArrowUpDown className="w-3 h-3" />
                Sort Catalogues
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full px-3 py-2.5 theme-bg-input border theme-border-input focus:border-brass-500 theme-text-secondary font-sans text-xs focus:outline-none transition-colors rounded cursor-pointer"
              >
                <option value="price-desc">Highest Price First</option>
                <option value="price-asc">Lowest Price First</option>
                <option value="sqm-desc">Magnificent Scale (Sqm)</option>
              </select>
            </div>

          </div>

          {/* Grid Output Columns (3 cols) */}
          <div className="lg:col-span-3">
            {filteredListings.length === 0 ? (
              <div className="border py-24 text-center rounded" style={{ borderColor: 'var(--border-primary)', backgroundColor: 'var(--bg-surface)' }}>
                <Inbox className="w-12 h-12 theme-text-faint mx-auto mb-4" />
                <h3 className="font-serif text-xl theme-text-heading uppercase tracking-widest">No matching results</h3>
                <p className="text-xs theme-text-muted mt-2 max-w-sm mx-auto leading-relaxed">
                  Your search filters yielded zero results. Try resetting parameters or broadening keywords to discover off-market placements.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="mt-6 px-6 py-2.5 bg-brass-500 hover:bg-brass-400 text-neutral-950 font-sans tracking-widest text-xs uppercase font-bold rounded-sm transition-colors"
                >
                  Clear Active Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredListings.map((listing) => (
                  <ListingCard
                    key={listing.id}
                    listing={listing}
                    onClick={() => onNavigateToDetail(listing.id)}
                  />
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
