import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/programContent';

export default function Navbar({ onOpenEnroll }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b text-white backdrop-blur-xl transition-all duration-300 ${
        scrolled
          ? 'border-amber-300/20 bg-[#061224]/95 shadow-2xl shadow-slate-950/35'
          : 'border-white/10 bg-[#08172b]/95 shadow-lg shadow-slate-950/15'
      }`}
    >
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-amber-300/55 to-transparent" />
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#top" className="group flex shrink-0 items-center gap-3" aria-label="Dr. Sonal Gupta, home">
          <span className="brand-monogram flex h-10 w-10 items-center justify-center rounded-full border border-amber-200/45 text-sm font-serif font-bold text-amber-200 transition-transform group-hover:scale-105">
            SG
          </span>
          <span>
            <span className="block font-display text-sm font-bold leading-tight tracking-wide text-white sm:text-base">
              Dr. Sonal Gupta
            </span>
            <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-[0.16em] text-slate-300 sm:text-[11px]">
              Fetal medicine mentorship
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 text-[13px] font-medium text-slate-200 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-link py-2 transition-colors hover:text-amber-200">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenEnroll}
            className="s-btn-gold inline-flex items-center gap-2 rounded-full px-3.5 py-2.5 font-display text-xs font-bold transition-all cursor-pointer sm:px-5 sm:text-sm"
          >
            <span className="sm:hidden">Enroll</span>
            <span className="hidden sm:inline">Explore enrollment</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white cursor-pointer lg:hidden"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className="border-t border-white/10 bg-[#08172b] px-4 py-3 lg:hidden" aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-lg px-3 py-3 text-sm text-slate-100 transition-colors hover:bg-white/5 hover:text-amber-200"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
