import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import ListingsList from './pages/ListingsList';
import PropertyDetail from './pages/PropertyDetail';
import AppraisalsRegistry from './pages/AppraisalsRegistry';
import AppraisalModal from './components/AppraisalModal';
import ContactAgentModal from './components/ContactAgentModal';
import { LISTINGS } from './data/listings';
import { Listing, Agent, InspectionTime, AppraisalRequest } from './types';

export default function App() {
  const [currentPath, setCurrentPath] = useState('/');
  const [activeListingId, setActiveListingId] = useState<string | null>(null);

  // Search values submitted from hero
  const [heroSearchValues, setHeroSearchValues] = useState<{
    suburb: string;
    type: string;
    beds: string;
    price: string;
  } | undefined>(undefined);

  // Appraisals badge counter
  const [appraisalCount, setAppraisalCount] = useState(0);

  // Modal overlays
  const [isAppraisalOpen, setIsAppraisalOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);

  // Sync state with url address bar
  useEffect(() => {
    const handleLocationChange = () => {
      const pathname = window.location.pathname;
      const searchParams = new URLSearchParams(window.location.search);
      
      if (pathname.startsWith('/listings/')) {
        const id = pathname.split('/').pop();
        if (id && LISTINGS.some(l => l.id === id)) {
          setCurrentPath('/listings/detail');
          setActiveListingId(id);
        } else {
          setCurrentPath('/');
          setActiveListingId(null);
        }
      } else if (pathname === '/listings') {
        setCurrentPath('/listings');
        setActiveListingId(null);
        
        // Load initial search query params if present
        const sub = searchParams.get('suburb') || '';
        const typ = searchParams.get('type') || '';
        const bd = searchParams.get('beds') || '';
        const pr = searchParams.get('price') || '';
        if (sub || typ || bd || pr) {
          setHeroSearchValues({ suburb: sub, type: typ, beds: bd, price: pr });
        }
      } else if (pathname === '/appraisals') {
        setCurrentPath('/appraisals');
        setActiveListingId(null);
      } else {
        setCurrentPath('/');
        setActiveListingId(null);
      }
    };

    // First load execution
    handleLocationChange();

    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  // Update appraisal count badge
  const updateBadgeCount = () => {
    const listAppraisals = JSON.parse(localStorage.getItem('aurelia_appraisals') || '[]');
    const listBookings = JSON.parse(localStorage.getItem('aurelia_bookings') || '[]');
    setAppraisalCount(listAppraisals.length + listBookings.length);
  };

  useEffect(() => {
    updateBadgeCount();
    window.addEventListener('appraisalCountChanged', updateBadgeCount);
    return () => window.removeEventListener('appraisalCountChanged', updateBadgeCount);
  }, []);

  // Custom router navigator helper
  const navigate = (path: string, searchParams?: Record<string, string>) => {
    let url = path;
    if (searchParams) {
      const query = new URLSearchParams(searchParams).toString();
      if (query) url += `?${query}`;
    }
    
    window.history.pushState({}, '', url);
    
    // Dispatch popstate event to trigger route sync
    window.dispatchEvent(new Event('popstate'));
  };

  // Navigates directly from Hero Search submit
  const handleHeroSearch = (filters: { suburb: string; type: string; beds: string; price: string }) => {
    setHeroSearchValues(filters);
    navigate('/listings', filters);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Handles clicking any suburb to prefilter
  const handleSelectSub = (suburbName: string) => {
    const filters = { suburb: suburbName, type: '', beds: '', price: '' };
    setHeroSearchValues(filters);
    navigate('/listings', filters);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleListingClick = (id: string) => {
    navigate(`/listings/${id}`);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Triggers when lodging a successful appraisal form
  const handleConfidentialAppraisal = (newApp: { address: string; name: string; email: string; phone: string; type?: string; beds?: number }) => {
    const listAppraisals = JSON.parse(localStorage.getItem('aurelia_appraisals') || '[]');
    const finalizedRequest: AppraisalRequest = {
      id: crypto.randomUUID(),
      name: newApp.name,
      email: newApp.email,
      phone: newApp.phone,
      propertyAddress: newApp.address,
      propertyType: newApp.type || 'Estate',
      beds: newApp.beds || 4,
      status: 'Pending',
      createdAt: new Date().toISOString()
    };
    listAppraisals.push(finalizedRequest);
    localStorage.setItem('aurelia_appraisals', JSON.stringify(listAppraisals));

    // Instant trigger
    window.dispatchEvent(new Event('appraisalCountChanged'));
  };

  // Opens booking scheduler trigger
  const handleBookTour = (listing: Listing, inspection: InspectionTime) => {
    // Navigate to listing detail if not there, otherwise focus scheduler
    if (activeListingId !== listing.id) {
      navigate(`/listings/${listing.id}`);
      setTimeout(() => {
        const formsElement = document.getElementById('upcoming-inspections');
        if (formsElement) {
          formsElement.scrollIntoView({ behavior: 'smooth' });
        }
      }, 300);
    } else {
      const formsElement = document.getElementById('upcoming-inspections');
      if (formsElement) {
        formsElement.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleContactAgentOpen = (agent: Agent) => {
    setSelectedAgent(agent);
    setIsContactOpen(true);
  };

  return (
    <div className="theme-bg-page font-sans min-h-screen antialiased selection:bg-brass-400 selection:text-neutral-950">
      
      {/* 1. Header component */}
      <Header
        currentPath={currentPath === '/listings/detail' ? '/listings' : currentPath}
        onNavigate={(path) => {
          navigate(path);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenAppraisalModal={() => setIsAppraisalOpen(true)}
        appraisalCount={appraisalCount}
      />

      {/* 2. Page Router Views */}
      <main className="min-h-[80vh]">
        {currentPath === '/' && (
          <Home
            onNavigateToListings={handleHeroSearch}
            onNavigateToDetail={handleListingClick}
            onOpenAppraisalModal={() => setIsAppraisalOpen(true)}
            onAppraisalSuccess={handleConfidentialAppraisal}
            onBookInspection={handleBookTour}
            onContactAgent={handleContactAgentOpen}
          />
        )}

        {currentPath === '/listings' && (
          <ListingsList
            initialSearchValues={heroSearchValues}
            onNavigateToDetail={handleListingClick}
            onClearFilters={() => setHeroSearchValues(undefined)}
          />
        )}

        {currentPath === '/listings/detail' && activeListingId && (
          (() => {
            const activeListing = LISTINGS.find(l => l.id === activeListingId);
            return activeListing ? (
              <PropertyDetail
                listing={activeListing}
                onBack={() => {
                  navigate('/listings');
                  window.scrollTo({ top: 0, behavior: 'instant' });
                }}
                onBookInspection={handleBookTour}
              />
            ) : (
              <div className="pt-32 pb-20 text-center">
                <p>Listing not found.</p>
                <button onClick={() => navigate('/')} className="text-brass-400 mt-4 underline">
                  Return Home
                </button>
              </div>
            );
          })()
        )}

        {currentPath === '/appraisals' && (
          <AppraisalsRegistry
            onNavigateHome={() => navigate('/')}
            onOpenAppraisalModal={() => setIsAppraisalOpen(true)}
            onNavigateToListing={handleListingClick}
          />
        )}
      </main>

      {/* 3. Footer component */}
      <Footer
        onNavigate={(path) => {
          navigate(path);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenAppraisalModal={() => setIsAppraisalOpen(true)}
      />

      {/* 4. Overlay Popups Modals */}
      <AppraisalModal
        isOpen={isAppraisalOpen}
        onClose={() => setIsAppraisalOpen(false)}
        onSuccess={(app) => {
          handleConfidentialAppraisal(app);
          // Wait for custom trigger success view in modal
        }}
      />

      <ContactAgentModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        agent={selectedAgent}
      />

    </div>
  );
}
