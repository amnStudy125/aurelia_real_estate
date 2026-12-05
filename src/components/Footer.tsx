import { Landmark, Compass, Mail, Phone, Clock, FileText } from 'lucide-react';

interface FooterProps {
  onNavigate: (path: string) => void;
  onOpenAppraisalModal: () => void;
}

export default function Footer({ onNavigate, onOpenAppraisalModal }: FooterProps) {
  const suburbsList = ["Point Piper", "Circular Quay", "Vaucluse", "Palm Beach", "Bronte", "Toorak"];

  return (
    <footer id="aurelia-footer" className="theme-bg-footer border-t pt-20 pb-12 px-6 md:px-12 relative" style={{ borderColor: 'var(--brass-border-alpha)' }}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-stone-800/50">
        
        {/* Brand Information */}
        <div>
          <button
            onClick={() => {
              onNavigate('/');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 text-left mb-6 cursor-pointer focus:outline-none"
          >
            <div className="p-2 border border-brass-500/30 rounded bg-stone-900/50">
              <Landmark className="w-5 h-5 text-brass-400" />
            </div>
            <div>
              <span className="block font-serif text-lg tracking-[0.2em] text-brass-100 font-bold">
                AURELIA
              </span>
              <span className="block font-mono text-[7px] uppercase tracking-[0.35em] text-brass-400 -mt-1">
                Estates & Prestige
              </span>
            </div>
          </button>
          
          <p className="text-stone-400 text-xs tracking-wider leading-relaxed font-light">
            An elite residential syndicate delivering unparalleled property marketing, transactional confidentiality, and bespoke lifestyle spaces to discerning buyers of generational wealth.
          </p>

          <div id="footer-contact-info" className="mt-6 flex flex-col gap-2 font-mono text-[10px] text-zinc-400">
            <span className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-stone-500" />
              +61 2 9324 0300
            </span>
            <span className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-stone-500" />
              concierge@aureliaestates.com
            </span>
          </div>
        </div>

        {/* Directory Links */}
        <div>
          <h4 className="font-serif text-base text-stone-200 tracking-wide mb-6 flex items-center gap-2">
            <Compass className="w-4 h-4 text-brass-500" />
            Prestige Portfolios
          </h4>
          <ul className="flex flex-col gap-3.5">
            {suburbsList.map((sub) => (
              <li key={sub}>
                <button
                  id={`footer-suburb-${sub.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => onNavigate(`/listings?suburb=${sub}`)}
                  className="text-xs font-sans tracking-wide text-stone-400 hover:text-brass-300 transition-colors cursor-pointer text-left focus:outline-none"
                >
                  The {sub} Collection
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Corporate Advisory menu */}
        <div>
          <h4 className="font-serif text-base text-stone-200 tracking-wide mb-6 flex items-center gap-2">
            <Clock className="w-4 h-4 text-brass-500" />
            Corporate Offices
          </h4>
          <ul className="flex flex-col gap-3 font-sans text-xs text-stone-400 tracking-wide leading-relaxed">
            <li>
              <span className="block font-medium text-stone-200">Point Piper Head Office</span>
              <span className="block text-stone-500 mt-0.5">Suite 401, 102 Wolseley Road, Point Piper NSW 2027</span>
            </li>
            <li>
              <span className="block font-medium text-stone-200">Toorak Partner Salon</span>
              <span className="block text-stone-500 mt-0.5">Level 3, 401 Toorak Road, Toorak VIC 3142</span>
            </li>
            <li className="pt-2 border-t border-stone-800/50 text-stone-500 flex items-center gap-1.5 font-mono text-[10px]">
              <Clock className="w-3.5 h-3.5 text-stone-600" />
              <span>Monday &ndash; Saturday: By Selection Only</span>
            </li>
          </ul>
        </div>

        {/* Advisory Publications */}
        <div>
          <h4 className="font-serif text-base text-stone-200 tracking-wide mb-6 flex items-center gap-2">
            <FileText className="w-4 h-4 text-brass-500" />
            Advisory Publications
          </h4>
          <p className="text-stone-400 text-xs tracking-wider leading-relaxed font-light mb-4">
            Receive our printed seasonal market overview, custom-bound and delivered directly via secure courier envelope.
          </p>
          <button
            onClick={onOpenAppraisalModal}
            className="w-full py-3 border border-brass-600/30 hover:border-brass-400 text-brass-300 hover:text-neutral-950 hover:bg-brass-400/90 font-mono text-[9px] uppercase tracking-widest transition-all duration-300 rounded focus:outline-none cursor-pointer text-center"
          >
            Request Private Booklet
          </button>
        </div>

      </div>

      {/* Regulatory & Licences footer */}
      <div className="max-w-7xl mx-auto pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-stone-600 text-center md:text-left">
            © 2026 Aurelia Estates Guild. All Prestige reserves retained.
          </p>
          <p className="font-mono text-[8px] text-stone-700 tracking-wide text-center md:text-left mt-1.5">
            Aurelia Estates Pty Ltd. Licensed Real Estate Corporation: L3924032. All transactions and market appraisals adhere strictly to the Professional Conduct Regulations & absolute client discretion covenants.
          </p>
        </div>
        <div className="flex gap-6 font-mono text-[8.5px] uppercase tracking-widest text-stone-600">
          <a href="#" className="hover:text-brass-400 transition-colors">Discretion Agreement</a>
          <a href="#" className="hover:text-brass-400 transition-colors">Privacy Charter</a>
          <a href="#" className="hover:text-brass-400 transition-colors">Terms of Syndicate</a>
        </div>
      </div>
    </footer>
  );
}
