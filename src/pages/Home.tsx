import { Compass, Landmark } from 'lucide-react';
import { LISTINGS } from '../data/listings';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import ListingCard from '../components/ListingCard';
import SuburbScroll from '../components/SuburbScroll';
import EditorialSplit from '../components/EditorialSplit';
import InspectionsTable from '../components/InspectionsTable';
import AgentStrip from '../components/AgentStrip';
import VendorQuotes from '../components/VendorQuotes';
import AppraisalCTA from '../components/AppraisalCTA';
import { Listing, InspectionTime, Agent } from '../types';

interface HomeProps {
  onNavigateToListings: (searchValues?: { suburb: string; type: string; beds: string; price: string }) => void;
  onNavigateToDetail: (listingId: string) => void;
  onOpenAppraisalModal: () => void;
  onAppraisalSuccess: (appraisal: any) => void;
  onBookInspection: (listing: Listing, inspection: InspectionTime) => void;
  onContactAgent: (agent: Agent) => void;
}

export default function Home({
  onNavigateToListings,
  onNavigateToDetail,
  onOpenAppraisalModal,
  onAppraisalSuccess,
  onBookInspection,
  onContactAgent,
}: HomeProps) {
  
  // Extract 3 featured listings for home showcase highlights
  const featuredListings = LISTINGS.filter((item) => item.featured).slice(0, 3);

  const handleHeroSearch = (searchValues: { suburb: string; type: string; beds: string; price: string }) => {
    onNavigateToListings(searchValues);
  };

  const handleSelectSub = (suburbName: string) => {
    onNavigateToListings({ suburb: suburbName, type: '', beds: '', price: '' });
  };

  return (
    <div id="home-page-container" className="theme-bg-page theme-text-primary min-h-screen">
      
      {/* 1. Cinematic Hero */}
      <Hero onSearchSubmit={handleHeroSearch} />

      {/* 2. Stats Strip */}
      <Stats />

      {/* 3. Featured Listings Section */}
      <section id="featured-showcase" className="theme-bg-page py-24 px-6 md:px-12 relative border-t" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Landmark className="w-4 h-4 text-brass-400" />
                <span className="font-mono text-[9px] uppercase tracking-[0.35em] text-brass-400 font-bold">Showcase Highlights</span>
              </div>
              <h2 className="font-serif text-3xl md:text-5xl theme-text-heading font-light tracking-tight">
                Featured <span className="italic text-brass-200">Prestige Estates</span>
              </h2>
            </div>
            <button
              onClick={() => onNavigateToListings()}
              className="text-2xs font-mono text-brass-400 hover:text-brass-300 uppercase tracking-widest underline cursor-pointer focus:outline-none"
            >
              Explore Full Collection &rarr;
            </button>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredListings.map((listing) => (
              <ListingCard
                key={listing.id}
                listing={listing}
                onClick={() => onNavigateToDetail(listing.id)}
              />
            ))}
          </div>

        </div>
      </section>

      {/* 4. Browse By Suburb Scroll */}
      <SuburbScroll onSelectSuburb={handleSelectSub} />

      {/* 5. Selling Editorial Split */}
      <EditorialSplit onOpenAppraisalModal={onOpenAppraisalModal} />

      {/* 6. Upcoming sorted Inspections table */}
      <InspectionsTable
        onNavigateToListing={onNavigateToDetail}
        onBookInspection={onBookInspection}
      />

      {/* 7. Principal Agent strip */}
      <AgentStrip onContactAgent={onContactAgent} />

      {/* 8. Vendor Testimonials Quotes slider */}
      <VendorQuotes />

      {/* 9. Appraisal charcoal CTA band */}
      <AppraisalCTA
        onSuccess={onAppraisalSuccess}
        onOpenAppraisalModal={onOpenAppraisalModal}
      />

    </div>
  );
}
