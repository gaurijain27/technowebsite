import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { label: 'About', path: '/about' },
    { label: 'Events', path: '/events' },
    { label: 'Team', path: '/team' },
    { label: 'Projects', path: '/projects' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'glass-nav py-3 shadow-[0_4px_30px_rgba(23,45,41,0.06)]'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Left: Brand Identity */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative w-8 h-8 rounded-full bg-forest flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105">
                <div className="absolute inset-0 bg-gradient-to-tr from-forest to-forest-light opacity-90" />
                <div className="w-2.5 h-2.5 rounded-full bg-sage shadow-[0_0_8px_#A9C9B2]" />
                <div className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-lilac opacity-80" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-semibold tracking-wider text-forest text-base sm:text-lg leading-tight">
                  TECHNOVATION
                </span>
                <span className="font-sans text-[9px] tracking-widest text-muted uppercase">
                  The Innovation Community
                </span>
              </div>
            </Link>

            {/* Centre: Navigation Links (Desktop) */}
            <nav className="hidden md:flex items-center gap-1 bg-paper/60 backdrop-blur-md px-4 py-1.5 rounded-full border border-forest/10 shadow-sm">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`relative px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors duration-200 ${
                      isActive
                        ? 'text-forest font-semibold'
                        : 'text-ink/70 hover:text-forest hover:bg-forest/5'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-forest animate-pulse-subtle" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right: Actions */}
            <div className="hidden md:flex items-center gap-3">
              <Link
                to="/login"
                className="text-xs font-medium text-forest hover:text-forest-light px-3 py-1.5 transition-colors duration-200"
              >
                Member Login
              </Link>
              <Link
                to="/join"
                className="group relative inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full bg-forest text-paper hover:bg-forest-light transition-all duration-300 shadow-sm hover:shadow"
              >
                <span>Join Us</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex md:hidden items-center gap-2">
              <Link
                to="/join"
                className="text-[11px] font-semibold px-3 py-1.5 rounded-full bg-forest text-paper"
              >
                Join
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-full bg-forest/5 text-forest hover:bg-forest/10 focus:outline-none"
                aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Sliding Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden bg-forest/20 backdrop-blur-sm transition-opacity">
          <div className="fixed inset-y-0 right-0 w-full max-w-xs bg-canvas shadow-2xl p-6 flex flex-col justify-between border-l border-forest/10 animate-fade-in">
            <div className="space-y-6 pt-16">
              <div className="flex items-center gap-2 pb-4 border-b border-forest/10">
                <Sparkles className="w-4 h-4 text-forest" />
                <span className="font-display font-semibold text-xs tracking-wider uppercase text-forest">
                  Explore The Universe
                </span>
              </div>
              <nav className="flex flex-col space-y-3">
                {navLinks.map((link) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`text-lg font-display tracking-wide px-3 py-2 rounded-lg transition-colors ${
                        isActive
                          ? 'bg-sage/30 text-forest font-semibold'
                          : 'text-ink hover:bg-forest/5'
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="pt-6 border-t border-forest/10 space-y-3">
              <Link
                to="/login"
                className="block text-center py-2.5 px-4 rounded-xl border border-forest/20 text-forest text-sm font-medium hover:bg-forest/5 transition-colors"
              >
                Member Login
              </Link>
              <Link
                to="/join"
                className="block text-center py-2.5 px-4 rounded-xl bg-forest text-paper text-sm font-semibold hover:bg-forest-light transition-colors shadow-sm"
              >
                Join the Community
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
