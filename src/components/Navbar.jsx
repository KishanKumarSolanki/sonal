import { useEffect, useRef, useState } from 'react';
import { Activity, ArrowRight, Check, ChevronDown, Menu, X } from 'lucide-react';
import { MEDICAL_PALETTES } from '../data/palettes';
import { NAV_LINKS } from '../data/programContent';

export default function Navbar({ activePalette, onSelectPalette, onOpenEnroll }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b s-border transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-md shadow-slate-900/5'
          : 'bg-white/88 backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-3">
        {/* Brand Identity */}
        <a href="#" className="flex items-center gap-3 group shrink-0">
          <div className="w-10 h-10 rounded-xl s-bg-dark-elevated border border-amber-400/40 flex items-center justify-center text-amber-300 shadow-sm group-hover:scale-105 transition-transform">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <span className="block font-display font-bold s-text-heading text-sm sm:text-base leading-tight tracking-tight">
              Dr. Sonal Gupta
            </span>
            <span className="block text-[11px] sm:text-xs s-text-primary font-semibold tracking-wide">
              Fetal Medicine Mentorship
            </span>
          </div>
        </a>

        {/* Desktop Section Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium s-text-body">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:s-text-heading transition-colors after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-current after:transition-all hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Controls: Medical Palette Switcher + Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Refined Medical Palette Switcher */}
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border s-border s-bg-card hover:bg-slate-50 s-text-heading text-xs font-display font-semibold transition-all cursor-pointer shadow-xs"
              title="Switch Refined Medical Color Palette"
              aria-expanded={dropdownOpen}
            >
              <span
                className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                style={{ background: activePalette.dot }}
              />
              <span className="hidden sm:inline">Theme</span>
              <ChevronDown
                className={`w-3.5 h-3.5 opacity-70 transition-transform duration-200 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-68 rounded-2xl s-bg-card border s-border shadow-2xl p-2 z-50 animate-modal-pop">
                <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider s-text-muted border-b s-border mb-1">
                  Medical Color Palettes
                </div>
                <div className="space-y-1">
                  {MEDICAL_PALETTES.map((palette) => {
                    const isActive = palette.id === activePalette.id;
                    return (
                      <button
                        key={palette.id}
                        type="button"
                        onClick={() => {
                          onSelectPalette(palette);
                          setDropdownOpen(false);
                        }}
                        className={`w-full flex items-center justify-between gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-medium s-text-heading transition-colors cursor-pointer ${
                          isActive ? 's-bg-subtle font-semibold' : 'hover:bg-slate-100/80'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 truncate">
                          <span
                            className="w-4 h-4 rounded-full border border-black/20 shrink-0"
                            style={{ background: palette.dot }}
                          />
                          <span className="truncate">{palette.name}</span>
                        </span>
                        {isActive && <Check className="w-3.5 h-3.5 s-text-primary shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Primary Header CTA */}
          <button
            type="button"
            onClick={onOpenEnroll}
            className="s-btn-primary inline-flex items-center gap-2 font-display font-bold text-xs sm:text-sm px-4 sm:px-5 py-2.5 rounded-xl transition-all duration-200 cursor-pointer"
          >
            <span>GET INSTANT ACCESS</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          {/* Mobile Nav Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl border s-border s-bg-card s-text-heading cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <nav className="lg:hidden border-t s-border bg-white/95 backdrop-blur-xl px-4 py-3 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-sm font-medium s-text-heading hover:s-bg-subtle transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
