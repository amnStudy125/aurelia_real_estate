import { CalendarDays, ArrowRight, UserCircle2 } from 'lucide-react';
import { LISTINGS } from '../data/listings';
import { Listing, InspectionTime } from '../types';

interface InspectionsTableProps {
  onNavigateToListing: (id: string) => void;
  onBookInspection: (listing: Listing, inspection: InspectionTime) => void;
}

export default function InspectionsTable({ onNavigateToListing, onBookInspection }: InspectionsTableProps) {
  // Aggregate and sort upcoming inspections across all properties
  interface AggregatedInspection {
    listing: Listing;
    inspection: InspectionTime;
  }

  const allInspections: AggregatedInspection[] = [];

  LISTINGS.forEach((listing) => {
    listing.inspections.forEach((inspection) => {
      allInspections.push({
        listing,
        inspection,
      });
    });
  });

  // Sort chronologically by timestamp
  const sortedInspections = allInspections.sort(
    (a, b) => a.inspection.timestamp - b.inspection.timestamp
  );

  return (
    <section id="upcoming-inspections" className="theme-bg-page border-t py-24 px-6 md:px-12 relative" style={{ borderColor: 'var(--border-subtle)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 border rounded-sm mb-4" style={{ borderColor: 'var(--brass-border-alpha)', backgroundColor: 'var(--bg-surface-alt)' }}>
            <CalendarDays className="w-3.5 h-3.5 text-brass-400" />
            <span className="font-mono text-[9px] uppercase tracking-[0.35em] text-brass-400 font-bold">
              Scheduler Roster
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl theme-text-heading font-light tracking-tight">
            Upcoming <span className="italic text-brass-200">Prestige Inspections</span>
          </h2>
          <p className="mt-4 font-sans theme-text-muted max-w-xl mx-auto text-xs md:text-sm tracking-wide leading-relaxed">
            Register your attendance for upcoming public inspections or coordinate private, secure, off-market viewings directly with primary partner brokers.
          </p>
        </div>

        {/* Inspections Grid/Rows */}
        <div className="border theme-border rounded overflow-hidden theme-shadow-elevated" style={{ backgroundColor: 'var(--bg-card)' }}>
          {/* Table Headers (Desktop) */}
          <div className="hidden md:grid grid-cols-12 gap-4 px-8 py-5 border-b theme-border font-mono text-[10px] uppercase tracking-widest theme-text-muted" style={{ backgroundColor: 'var(--bg-elevated)' }}>
            <div className="col-span-4 md:col-span-5">PRESTIGE ESTATE & ADDRESS</div>
            <div className="col-span-3">DATE & TIME WINDOW</div>
            <div className="col-span-2">SALES ADVISORY</div>
            <div className="col-span-3 text-right">ACTION</div>
          </div>

          {/* Table Rows */}
          <div className="divide-y" style={{ borderColor: 'var(--border-primary)' }}>
            {sortedInspections.map((item, index) => {
              const { listing, inspection } = item;
              return (
                <div
                  key={`${listing.id}-${inspection.timestamp}-${index}`}
                  className="grid grid-cols-1 md:grid-cols-12 gap-4 px-6 md:px-8 py-6 items-center transition-all duration-300"
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--table-row-hover)'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  {/* Property Details Column */}
                  <div className="col-span-1 md:col-span-5 flex items-center gap-4">
                    <button
                      onClick={() => onNavigateToListing(listing.id)}
                      className="relative w-16 h-16 md:w-20 md:h-20 flex-shrink-0 overflow-hidden rounded border theme-border hover:border-brass-500/50 transition-colors"
                      style={{ backgroundColor: 'var(--bg-surface-alt)' }}
                    >
                      <img
                        src={listing.images[0]}
                        alt={listing.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </button>
                    <div>
                      <span className="font-mono text-[9px] uppercase tracking-widest text-brass-400 block">
                        {listing.suburb}
                      </span>
                      <button
                        onClick={() => onNavigateToListing(listing.id)}
                        className="font-serif text-base md:text-lg theme-text-heading hover:text-brass-300 transition-colors tracking-tight font-medium block text-left"
                      >
                        {listing.title}
                      </button>
                      <span className="text-xs theme-text-faint block mt-0.5">
                        {listing.address}
                      </span>
                    </div>
                  </div>

                  {/* Date & Time Column */}
                  <div className="col-span-1 md:col-span-3">
                    <span className="block text-sm font-sans font-medium theme-text-secondary">
                      {inspection.date}
                    </span>
                    <span className="block font-mono text-[10px] tracking-wide text-brass-400 font-semibold mt-0.5">
                      {inspection.time}
                    </span>
                  </div>

                  {/* Agent Column */}
                  <div className="col-span-1 md:col-span-2 flex items-center gap-2.5">
                    <img
                      src={listing.agent.image}
                      alt={listing.agent.name}
                      loading="lazy"
                      className="w-8 h-8 rounded-full object-cover border border-brass-600/20"
                    />
                    <div>
                      <span className="block text-xs font-sans theme-text-secondary font-medium">
                        {listing.agent.name}
                      </span>
                      <span className="block font-mono text-[8px] uppercase tracking-widest theme-text-faint text-left">
                        {listing.agent.title.split(' ')[0]}
                      </span>
                    </div>
                  </div>

                  {/* Actions Column */}
                  <div className="col-span-1 md:col-span-2 lg:col-span-2 xl:col-span-2 text-right md:justify-end flex md:flex-col lg:flex-row gap-2.5 w-full justify-start mt-4 md:mt-0 col-start-1 md:col-start-10">
                    <button
                      id={`inspect-view-${listing.id}-${index}`}
                      onClick={() => onNavigateToListing(listing.id)}
                      className="flex-1 md:flex-none text-center px-4 py-2 border theme-border hover:border-brass-600/40 theme-text-secondary text-2xs font-mono uppercase tracking-widest transition-colors rounded-sm cursor-pointer"
                    >
                      Details
                    </button>
                    <button
                      id={`inspect-book-${listing.id}-${index}`}
                      onClick={() => onBookInspection(listing, inspection)}
                      className="flex-1 md:flex-none text-center px-4 py-2 bg-brass-500 hover:bg-brass-400 text-neutral-950 font-sans font-bold text-2xs uppercase tracking-widest transition-colors rounded-sm cursor-pointer"
                    >
                      Book Tour
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
