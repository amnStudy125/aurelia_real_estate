import { useState, useEffect, FormEvent } from 'react';
import { BedDouble, Bath, Car, Maximize, CalendarDays, ShieldAlert, ArrowLeft, Send, CheckCircle2, MapPin } from 'lucide-react';
import { Listing, InspectionTime } from '../types';

interface PropertyDetailProps {
  listing: Listing;
  onBack: () => void;
  onBookInspection: (listing: Listing, inspection: InspectionTime) => void;
}

export default function PropertyDetail({ listing, onBack, onBookInspection }: PropertyDetailProps) {
  const [activeImage, setActiveImage] = useState(listing.images[0]);
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<InspectionTime | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [booked, setBooked] = useState(false);

  // Synchronize when active listing changes
  useEffect(() => {
    setActiveImage(listing.images[0]);
    setSelectedTimeSlot(listing.inspections[0] || null);
    setBooked(false);
  }, [listing]);

  const handleBooking = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedTimeSlot) return;

    setIsSubmitting(true);
    setTimeout(() => {
      // Save tour booking in localStorage
      const existingBookings = JSON.parse(localStorage.getItem('aurelia_bookings') || '[]');
      const newBooking = {
        id: crypto.randomUUID(),
        propertyTitle: listing.title,
        propertyId: listing.id,
        suburb: listing.suburb,
        date: selectedTimeSlot.date,
        time: selectedTimeSlot.time,
        clientName: userName,
        clientEmail: userEmail,
        clientPhone: userPhone,
        bookedAt: new Date().toISOString()
      };
      existingBookings.push(newBooking);
      localStorage.setItem('aurelia_bookings', JSON.stringify(existingBookings));

      // Trigger dispatch event so other elements are synchronized if needed
      window.dispatchEvent(new Event('appraisalCountChanged'));

      setIsSubmitting(false);
      setBooked(true);
      setUserName('');
      setUserEmail('');
      setUserPhone('');
    }, 1200);
  };

  return (
    <div id="property-detail-page" className="theme-bg-page min-h-screen theme-text-primary pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Back Link */}
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 theme-text-muted hover:text-brass-300 transition-colors uppercase font-mono text-[10px] tracking-widest mb-8 cursor-pointer focus:outline-none"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Listings Catalogues
        </button>

        {/* Title Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10 border-b pb-10" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="lg:col-span-8">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-brass-400 block mb-2">
              {listing.suburb} &nbsp;|&nbsp; {listing.address}
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl theme-text-heading tracking-tight leading-[1.05] font-light">
              {listing.title}
            </h1>
            <p className="mt-4 font-sans theme-text-secondary text-sm md:text-lg tracking-wide leading-relaxed font-light">
              {listing.tagline}
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <span className="block font-mono text-[9px] uppercase tracking-widest theme-text-faint mb-1">Guided Advisory Price</span>
            <span className="font-serif text-3xl md:text-4xl text-brass-300 font-semibold">
              {listing.priceFormatted}
            </span>
            <span className="block font-mono text-[9px] theme-text-faint tracking-wider mt-1">Sovereign Asset ID: AU-{listing.id.toUpperCase()}</span>
          </div>
        </div>

        {/* Gallery Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
          {/* Main Visual Display */}
          <div className="lg:col-span-9 aspect-[16/10] md:aspect-[16/9] w-full overflow-hidden border rounded relative" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-primary)' }}>
            <img
              src={activeImage}
              alt={listing.title}
              className="w-full h-full object-cover animate-fade-in"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-6 flex justify-between items-center">
              <span className="font-mono text-[9px] uppercase tracking-widest text-white/80">Aurelia Estate Capture</span>
              <span className="font-mono text-[9px] uppercase tracking-widest text-brass-300">{listing.type}</span>
            </div>
          </div>

          {/* Thumbnails (Vertical on desktop, horizontal on mobile) */}
          <div className="lg:col-span-3 flex lg:flex-col gap-4 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0 scrollbar-none">
            {listing.images.map((img, index) => (
              <button
                key={img}
                onClick={() => setActiveImage(img)}
                className={`relative flex-shrink-0 w-24 h-16 md:w-32 md:h-20 lg:w-full lg:h-auto lg:aspect-[3/2] overflow-hidden rounded border transition-all duration-300 cursor-pointer ${
                  activeImage === img ? 'border-brass-400' : 'theme-border hover:border-brass-600/50'
                }`}
              >
                <img src={img} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                {activeImage !== img && <div className="absolute inset-0" style={{ backgroundColor: 'rgba(10,10,10,0.4)' }} />}
              </button>
            ))}
          </div>
        </div>

        {/* Premium Attribute Ribbon */}
        <div className="grid grid-cols-2 md:grid-cols-4 border py-8 px-6 text-center rounded gap-y-6 mb-12" style={{ borderColor: 'var(--brass-border-alpha)', backgroundColor: 'var(--bg-card)' }}>
          <div>
            <span className="block theme-text-faint font-mono text-[9px] uppercase tracking-widest mb-1.5 flex items-center justify-center gap-1">
              <BedDouble className="w-3.5 h-3.5" />
              Bedrooms
            </span>
            <span className="font-serif text-2xl theme-text-heading font-medium">{listing.beds} Premium Suites</span>
          </div>
          <div>
            <span className="block theme-text-faint font-mono text-[9px] uppercase tracking-widest mb-1.5 flex items-center justify-center gap-1">
              <Bath className="w-3.5 h-3.5" />
              Bathrooms
            </span>
            <span className="font-serif text-2xl theme-text-heading font-medium">{listing.baths} Bathrooms</span>
          </div>
          <div>
            <span className="block theme-text-faint font-mono text-[9px] uppercase tracking-widest mb-1.5 flex items-center justify-center gap-1">
              <Car className="w-3.5 h-3.5" />
              Car Spaces
            </span>
            <span className="font-serif text-2xl theme-text-heading font-medium">{listing.cars} Lock-Up Garages</span>
          </div>
          <div>
            <span className="block theme-text-faint font-mono text-[9px] uppercase tracking-widest mb-1.5 flex items-center justify-center gap-1">
              <Maximize className="w-3.5 h-3.5" />
              Internal Scale
            </span>
            <span className="font-serif text-2xl theme-text-heading font-medium">{listing.sqm} ㎡ Area</span>
          </div>
        </div>

        {/* Details Grid (Narrative left, scheduler right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          
          {/* Narrative description (7 cols) */}
          <div className="lg:col-span-7">
            <h3 className="font-serif text-2xl theme-text-heading tracking-wide mb-6">Property Overview</h3>
            <div className="font-sans theme-text-secondary text-sm md:text-base leading-relaxed tracking-wider font-light space-y-6 whitespace-pre-line">
              {listing.description}
            </div>

            {/* Prestige Highlights block */}
            <div className="mt-12 p-6 md:p-8 theme-bg-surface border theme-border rounded">
              <h4 className="font-serif text-lg text-brass-300 tracking-wide mb-6">Signature inclusions</h4>
              <ul className="flex flex-col gap-4 font-sans text-xs md:text-sm tracking-wide theme-text-secondary font-light">
                {listing.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3.5">
                    <span className="w-1.5 h-1.5 bg-brass-500 rounded-full mt-2 flex-shrink-0" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Interactive Scheduling and Broker block (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            
            {/* Broker Info Panel */}
            <div className="theme-bg-surface border theme-border p-6 md:p-8 rounded theme-shadow-elevated">
              <h4 className="font-mono text-[8px] uppercase tracking-widest theme-text-faint mb-6">Representing Broker Advisor</h4>
              
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={listing.agent.image}
                  alt={listing.agent.name}
                  className="w-16 h-16 rounded-full object-cover border border-brass-600/30"
                />
                <div>
                  <h5 className="font-serif text-lg theme-text-heading font-medium">{listing.agent.name}</h5>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-brass-400 mt-0.5 block">{listing.agent.title}</span>
                  <span className="font-mono text-[8.5px] uppercase tracking-widest theme-text-faint block mt-0.5">{listing.agent.experience}</span>
                </div>
              </div>

              <p className="theme-text-muted text-xs leading-relaxed font-light mb-6">
                Coordinate details or schedule absolute private off-market tours directly with {listing.agent.name.split(' ')[0]}. Handled with absolute discretion.
              </p>

              <div className="flex flex-col gap-3">
                <a
                  href={`tel:${listing.agent.phone.replace(/\s+/g, '')}`}
                  className="w-full py-3 theme-bg-elevated border theme-border theme-text-secondary text-center font-mono text-[10px] tracking-widest uppercase transition-colors rounded-sm hover:border-brass-500/50"
                >
                  Call {listing.agent.phone}
                </a>
                <a
                  href={`mailto:${listing.agent.email}`}
                  className="w-full py-3 border border-brass-600/40 hover:bg-brass-400 hover:text-neutral-950 text-brass-300 text-center font-mono text-[10px] tracking-widest uppercase transition-all duration-300 rounded-sm"
                >
                  Discreet Email Contact
                </a>
              </div>
            </div>

            {/* Scheduling entries */}
            <div className="theme-bg-surface border theme-border p-6 md:p-8 rounded theme-shadow-elevated">
              <h4 className="font-mono text-[8px] uppercase tracking-widest theme-text-faint mb-5 flex items-center gap-1.5">
                <CalendarDays className="w-4 h-4 text-brass-400" />
                Register Tour Attendance
              </h4>

              {booked ? (
                <div className="text-center py-6 animate-fade-in">
                  <CheckCircle2 className="w-12 h-12 text-brass-400 mx-auto mb-4" />
                  <h5 className="font-serif text-lg theme-text-heading">Tour Entry Catalogued</h5>
                  <p className="text-xs theme-text-muted mt-2 leading-relaxed">
                    A secure booking slot has been locked for {selectedTimeSlot?.date} under your credentials. Credentials have been verified and registered. Our partner office will correspond within 12 hours.
                  </p>
                  <button
                    onClick={() => setBooked(false)}
                    className="mt-6 text-2xs font-mono text-brass-400 hover:text-brass-300 uppercase tracking-widest underline focus:outline-none"
                  >
                    Reschedule or register additional slot
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBooking} className="flex flex-col gap-4">
                  
                  {/* Select Slot dropdown */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[8px] uppercase tracking-widest theme-text-muted">Select Available Slot</label>
                    <div className="flex flex-col gap-2">
                      {listing.inspections.map((slot) => (
                        <button
                          key={slot.timestamp}
                          type="button"
                          onClick={() => setSelectedTimeSlot(slot)}
                          className={`w-full px-4 py-3 border text-left rounded cursor-pointer transition-colors ${
                            selectedTimeSlot?.timestamp === slot.timestamp
                              ? 'bg-brass-500/10 border-brass-400 text-brass-100'
                              : 'theme-bg-input theme-border-input theme-text-secondary hover:border-brass-600/30'
                          }`}
                        >
                          <span className="block text-xs font-sans font-medium">{slot.date}</span>
                          <span className="block font-mono text-[9px] text-brass-400 mt-0.5 font-semibold">{slot.time}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="h-[1px] my-2" style={{ backgroundColor: 'var(--border-primary)' }} />

                  <div className="flex flex-col gap-1">
                    <label className="font-mono text-[8px] uppercase tracking-widest theme-text-faint">FullName Address</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Genevieve Moreau"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      className="w-full px-4 py-3 theme-bg-input border theme-border-input focus:border-brass-500 theme-text-heading font-sans text-xs focus:outline-none transition-colors rounded placeholder-[var(--text-faint)]"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="font-mono text-[8px] uppercase tracking-widest theme-text-faint">Encrypted Email</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g., genevieve@moreau.com"
                      value={userEmail}
                      onChange={(e) => setUserEmail(e.target.value)}
                      className="w-full px-4 py-3 theme-bg-input border theme-border-input focus:border-brass-500 theme-text-heading font-sans text-xs focus:outline-none transition-colors rounded placeholder-[var(--text-faint)]"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="font-mono text-[8px] uppercase tracking-widest theme-text-faint">Signature Telephone</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g., +61 491 555 782"
                      value={userPhone}
                      onChange={(e) => setUserPhone(e.target.value)}
                      className="w-full px-4 py-3 theme-bg-input border theme-border-input focus:border-brass-500 theme-text-heading font-sans text-xs focus:outline-none transition-colors rounded placeholder-[var(--text-faint)]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting || !selectedTimeSlot}
                    className="w-full py-3.5 bg-brass-400 hover:bg-brass-300 text-neutral-950 font-sans font-bold text-xs uppercase tracking-widest transition-all duration-300 rounded flex items-center justify-center gap-2 cursor-pointer focus:outline-none"
                  >
                    {isSubmitting ? "Locking Secure Slot..." : "Request Tour Credentials"}
                    <Send className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center gap-1.5 justify-center py-1 font-mono text-[8.5px] theme-text-faint uppercase tracking-widest">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    <span>Admittance is subject to identity authentication</span>
                  </div>

                </form>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
