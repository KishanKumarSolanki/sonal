import { ShieldCheck } from 'lucide-react';
import Reveal from './Reveal';

export default function GuaranteeSection({ onOpenEnroll }) {
  return (
    <section id="guarantee" className="s-bg-page py-16 sm:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-3xl s-bg-card border-2 border-amber-400/55 shadow-2xl shadow-slate-900/10 p-7 sm:p-12 lg:p-14 text-center space-y-7 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-400/80 to-transparent" />
            {/* Subtle Corner Luxury Accent Glow */}
            <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-amber-400/10 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />

            {/* Custom Luxury Gold-and-Navy SVG "30-Day 100% Money-Back Guarantee" Seal */}
            <div className="flex justify-center relative z-10">
              <div className="relative w-28 h-28 sm:w-32 sm:h-32">
                <svg
                  viewBox="0 0 140 140"
                  className="w-full h-full drop-shadow-lg"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient id="goldSealGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#F3E5AB" />
                      <stop offset="50%" stopColor="#C9A227" />
                      <stop offset="100%" stopColor="#9A7815" />
                    </linearGradient>
                  </defs>
                  <circle cx="70" cy="70" r="64" fill="url(#goldSealGrad)" />
                  <circle cx="70" cy="70" r="56" fill="#0B1D3A" stroke="#F3E5AB" strokeWidth="2" />
                  <circle
                    cx="70"
                    cy="70"
                    r="49"
                    fill="none"
                    stroke="#C9A227"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  <text
                    x="70"
                    y="54"
                    textAnchor="middle"
                    fill="#F3E5AB"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fontWeight="800"
                    fontSize="22"
                  >
                    100%
                  </text>
                  <text
                    x="70"
                    y="72"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fontWeight="700"
                    fontSize="9.5"
                    letterSpacing="1.2"
                  >
                    MONEY-BACK
                  </text>
                  <text
                    x="70"
                    y="85"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fontWeight="700"
                    fontSize="9.5"
                    letterSpacing="1.2"
                  >
                    GUARANTEE
                  </text>
                  <rect x="42" y="93" width="56" height="15" rx="7.5" fill="url(#goldSealGrad)" />
                  <text
                    x="70"
                    y="103.5"
                    textAnchor="middle"
                    fill="#061021"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fontWeight="800"
                    fontSize="8.5"
                  >
                    30 DAYS
                  </text>
                </svg>
              </div>
            </div>

            {/* Exact Guarantee Copy */}
            <div className="space-y-4 max-w-2xl mx-auto relative z-10">
              <h2 className="font-serif font-bold text-3xl sm:text-4xl s-text-heading">
                100% Money-Back Guarantee
              </h2>
              <p className="font-display font-bold text-lg sm:text-xl s-text-primary">
                This program comes with a 100% Money-Back Guarantee for 30 Days.
              </p>
              <p className="text-base sm:text-lg s-text-body leading-relaxed">
                Join the program and experience it.
              </p>
              <p className="text-base sm:text-lg s-text-body leading-relaxed">
                In case you don't like the program within the first 30 days, you'll get your money back.
              </p>
            </div>

            {/* Final High-Impact CTA Button */}
            <div className="pt-3 relative z-10">
              <button
                type="button"
                onClick={onOpenEnroll}
                className="s-btn-gold w-full sm:w-auto inline-flex items-center justify-center gap-3 font-display font-extrabold text-sm sm:text-lg lg:text-xl px-8 sm:px-12 py-5 rounded-2xl transition-all duration-300 cursor-pointer"
              >
                <span>&laquo; YES ! I WANT TO Join the Mentorship Program &raquo;</span>
              </button>
            </div>

            <p className="text-xs sm:text-sm s-text-muted flex items-center justify-center gap-2 pt-1 relative z-10">
              <ShieldCheck className="w-4 h-4 s-text-primary shrink-0" />
              <span>To enroll in this program, you must be PCPNDT registered</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
