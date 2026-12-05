import { Eye, BedDouble, Bath, Car, Maximize } from 'lucide-react';
import { Listing } from '../types';

interface ListingCardProps {
  key?: string;
  listing: Listing;
  onClick: () => void;
}

export default function ListingCard({ listing, onClick }: ListingCardProps) {
  return (
    <article
      id={`listing-card-${listing.id}`}
      onClick={onClick}
      className="group flex flex-col theme-bg-card border theme-border hover:border-brass-600/50 rounded-sm overflow-hidden transition-all duration-500 cursor-pointer hover:-translate-y-1 relative theme-shadow-card hover:theme-shadow-elevated"
    >
      {/* Listing Cover Photo */}
      <div className="relative aspect-[3/2] overflow-hidden" style={{ backgroundColor: 'var(--bg-elevated)' }}>
        <img
          src={listing.images[0]}
          alt={listing.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Dynamic Dark Gradients & Hover Accent */}
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/70 via-transparent to-neutral-950/20" />

        {/* Overlaid Brass Type Category */}
        <div className="absolute top-4 left-4">
          <span className="inline-block px-3 py-1 bg-neutral-950/80 backdrop-blur-md border border-brass-600/30 font-mono text-[9px] uppercase tracking-widest text-brass-300 rounded-sm">
            {listing.type}
          </span>
        </div>

        {/* Outer Hover Action Glow */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-neutral-950/30 backdrop-blur-[2px]">
          <div className="flex items-center gap-2 px-4 py-2 border border-brass-400 bg-neutral-950/90 text-brass-300 rounded-sm text-xs font-mono uppercase tracking-widest translate-y-2 group-hover:translate-y-0 transition-all duration-500">
            <Eye className="w-3.5 h-3.5" />
            View Prestige Details
          </div>
        </div>
      </div>

      {/* Property Details Section */}
      <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
        <div>
          {/* Suburb Name */}
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-brass-400 block mb-2">
            {listing.suburb}
          </span>

          {/* Heading */}
          <h3 className="font-serif text-xl md:text-2xl theme-text-heading tracking-tight group-hover:text-brass-200 transition-colors duration-300">
            {listing.title}
          </h3>

          {/* Slogan */}
          <p className="mt-2 theme-text-muted text-xs tracking-wide line-clamp-2 leading-relaxed">
            {listing.tagline}
          </p>
        </div>

        {/* Specifications & Price */}
        <div className="mt-6 pt-6 border-t theme-border">
          <div className="grid grid-cols-4 gap-2 theme-text-muted font-mono text-[10px] pb-4">
            <div className="flex items-center gap-1.5" title="Bedrooms">
              <BedDouble className="w-3.5 h-3.5 theme-text-faint shrink-0" />
              <span>{listing.beds} Bed</span>
            </div>
            <div className="flex items-center gap-1.5" title="Bathrooms">
              <Bath className="w-3.5 h-3.5 theme-text-faint shrink-0" />
              <span>{listing.baths} Bath</span>
            </div>
            <div className="flex items-center gap-1.5" title="Car spaces">
              <Car className="w-3.5 h-3.5 theme-text-faint shrink-0" />
              <span>{listing.cars} Car</span>
            </div>
            <div className="flex items-center gap-1.5" title="Sqm Size">
              <Maximize className="w-3.5 h-3.5 theme-text-faint shrink-0" />
              <span>{listing.sqm} ㎡</span>
            </div>
          </div>

          <div className="flex items-center justify-between mt-3">
            <div>
              <span className="block font-mono text-[8px] uppercase tracking-widest theme-text-faint">Listed At</span>
              <span className="font-serif text-lg text-brass-300 font-medium">
                {listing.priceFormatted}
              </span>
            </div>
            <div className="text-right">
              <span className="block font-mono text-[8px] uppercase tracking-widest theme-text-faint">Sales Advisory</span>
              <span className="text-xs theme-text-muted font-sans">
                {listing.agent.name.split(' ')[0]}
              </span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
