import { useState, useEffect } from 'react';
import { Landmark, Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../ThemeContext';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenAppraisalModal: () => void;
  appraisalCount: number;
}

export default function Header({ currentPath, onNavigate, onOpenAppraisalModal, appraisalCount }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const isDarkBackground = currentPath === '/' && !isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Prestige Listings', path: '/listings' },
  ];

  return (
    <header
      id="aurelia-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? 'py-4 border-b border-[var(--border-primary)] shadow-lg backdrop-blur-md'
          : 'py-6'
      }`}
      style={{
        backgroundColor: isScrolled ? 'var(--header-scrolled-bg)' : 'transparent',
        backgroundImage: isScrolled ? 'none' : 'var(--header-top-gradient)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          id="logo-btn"
          onClick={() => {
            onNavigate('/');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none"
        >
          <div className="relative p-2 border border-brass-500/40 rounded-sm bg-[var(--bg-surface-alt)] group-hover:border-brass-400 transition-colors duration-300">
            <Landmark className="w-6 h-6 text-brass-400 group-hover:text-brass-300 transition-colors" />
            <div className="absolute -inset-0.5 border border-brass-400/20 rounded-sm scale-0 group-hover:scale-100 transition-all duration-300" />
          </div>
          <div>
            <span className="block font-serif text-xl tracking-[0.25em] transition-colors font-semibold hover:text-brass-300"
              style={{ color: (isDarkBackground || theme === 'dark') ? 'var(--color-brass-100)' : '#89621b' }}
            >
              AURELIA
            </span>
            <span className="block font-mono text-[8px] uppercase tracking-[0.4em] text-brass-400/80 -mt-0.5">
              Estates & Prestige
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          <ul className="flex items-center gap-8">
            {navItems.map((item) => {
              const isActive = currentPath === item.path;
              return (
                <li key={item.path}>
                  <button
                    id={`nav-link-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={() => onNavigate(item.path)}
                    className={`relative py-1 text-sm font-sans tracking-widest uppercase transition-colors duration-300 cursor-pointer focus:outline-none hover:text-brass-400 ${
                      isActive ? 'text-brass-400 font-medium' : ''
                    }`}
                    style={{ color: !isActive ? (isDarkBackground ? '#d6d3d1' : 'var(--text-secondary)') : undefined }}
                  >
                    {item.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-[1px] bg-brass-400" />
                    )}
                  </button>
                </li>
              );
            })}

            {/* Appraisal Tracker Badge */}
            <li>
              <button
                id="nav-link-my-appraisals"
                onClick={() => onNavigate('/appraisals')}
                className={`relative py-1 text-sm font-sans tracking-widest uppercase transition-colors duration-300 flex items-center gap-2 cursor-pointer focus:outline-none hover:text-brass-400 ${
                  currentPath === '/appraisals' ? 'text-brass-400 font-medium' : ''
                }`}
                style={{ color: currentPath !== '/appraisals' ? (isDarkBackground ? '#d6d3d1' : 'var(--text-secondary)') : undefined }}
              >
                My Appraisals
                {appraisalCount > 0 && (
                  <span className="inline-flex items-center justify-center w-5 h-5 text-[10px] font-mono leading-none font-bold text-[var(--text-on-brass)] bg-brass-400 rounded-full shadow">
                    {appraisalCount}
                  </span>
                )}
              </button>
            </li>
          </ul>

          <div className="w-[1px] h-6 bg-brass-600/30" />

          {/* Theme Toggle Button */}
          <button
            id="theme-toggle-btn"
            onClick={toggleTheme}
            className="relative w-10 h-10 flex items-center justify-center border rounded-full transition-all duration-300 cursor-pointer focus:outline-none group hover:border-brass-400"
            style={{ 
              backgroundColor: isDarkBackground ? 'rgba(28,25,23,0.8)' : 'var(--bg-surface-alt)',
              borderColor: isDarkBackground ? 'rgba(170,129,30,0.4)' : 'var(--brass-border-alpha-strong)'
            }}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ boxShadow: '0 0 12px var(--brass-glow)' }} />
            {theme === 'dark' ? (
              <Sun key="sun" className="w-4 h-4 text-brass-400 group-hover:text-brass-300 animate-theme-icon" />
            ) : (
              <Moon key="moon" className="w-4 h-4 text-brass-500 group-hover:text-brass-400 animate-theme-icon" />
            )}
          </button>

          <div className="w-[1px] h-6 bg-brass-600/30" />

          {/* Core Appraisal Action Trigger */}
          <button
            id="header-cta-btn"
            onClick={onOpenAppraisalModal}
            className="group relative px-6 py-2.5 overflow-hidden border border-brass-500/50 rounded-sm text-xs font-sans tracking-widest uppercase text-brass-300 hover:text-neutral-950 cursor-pointer focus:outline-none transition-all duration-550"
            style={{ backgroundColor: 'var(--bg-surface-alt)' }}
          >
            <div className="absolute inset-0 bg-brass-400 translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-out" />
            <span className="relative z-10 font-semibold group-hover:text-black">Request Appraisal</span>
          </button>
        </nav>

        {/* Mobile Navigation Toggle */}
        <div className="md:hidden flex items-center gap-3">
          {/* Mobile Theme Toggle */}
          <button
            id="mobile-theme-toggle"
            onClick={toggleTheme}
            className="p-2 border rounded transition-colors cursor-pointer focus:outline-none"
            style={{ 
              backgroundColor: isDarkBackground ? 'rgba(28,25,23,0.8)' : 'var(--bg-surface-alt)',
              borderColor: isDarkBackground ? 'rgba(170,129,30,0.4)' : 'var(--brass-border-alpha-strong)'
            }}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? (
              <Sun className="w-5 h-5 text-brass-400" />
            ) : (
              <Moon className="w-5 h-5 text-brass-500" />
            )}
          </button>

          <button
            id="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-1.5 border rounded theme-text-muted cursor-pointer focus:outline-none"
            style={{ borderColor: 'var(--border-primary)', backgroundColor: 'var(--bg-surface-alt)' }}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6 text-brass-400" /> : <Menu className="w-6 h-6 text-brass-400" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <div
          id="mobile-menu-container"
          className="md:hidden fixed inset-0 backdrop-blur-lg flex flex-col justify-center px-8 z-40 animate-fade-in"
          style={{ backgroundColor: 'var(--mobile-menu-bg)' }}
        >
          <ul className="flex flex-col gap-8 text-center text-xl font-serif">
            {navItems.map((item) => (
              <li key={item.path}>
                <button
                  id={`mobile-nav-link-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => {
                    onNavigate(item.path);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`text-2xl tracking-widest ${
                    currentPath === item.path ? 'text-brass-400' : 'theme-text-secondary'
                  }`}
                >
                  {item.name}
                </button>
              </li>
            ))}
            <li>
              <button
                id="mobile-nav-link-my-appraisals"
                onClick={() => {
                  onNavigate('/appraisals');
                  setIsMobileMenuOpen(false);
                }}
                className={`text-2xl tracking-widest inline-flex items-center gap-3 ${
                  currentPath === '/appraisals' ? 'text-brass-400' : 'theme-text-secondary'
                }`}
              >
                My Appraisals
                {appraisalCount > 0 && (
                  <span className="inline-flex items-center justify-center w-6 h-6 text-xs font-mono font-bold text-[var(--text-on-brass)] bg-brass-400 rounded-full">
                    {appraisalCount}
                  </span>
                )}
              </button>
            </li>
            <li className="mt-6 pt-6 border-t border-brass-600/10">
              <button
                id="mobile-cta-btn"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenAppraisalModal();
                }}
                className="w-full py-4 px-6 border border-brass-400 text-brass-400 hover:bg-brass-400 hover:text-[var(--text-on-brass)] font-sans tracking-widest text-sm uppercase transition-all duration-300 rounded"
              >
                Request Appraisal
              </button>
            </li>
          </ul>

          <div id="mobile-menu-footer" className="absolute bottom-12 left-0 w-full text-center px-8">
            <p className="font-mono text-[9px] uppercase tracking-widest theme-text-muted">
              Aurelia Real Estate Syndicate
            </p>
            <p className="font-mono text-[8px] theme-text-faint mt-1">
              Licence: L3924032 - Point Piper NSW
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
