import { ArrowRight, CheckCircle2, Lock, ShieldCheck, Sparkles } from 'lucide-react';
import Reveal from './Reveal';

const GUARANTEE_STEPS = [
  'Join & Access Modules',
  'Experience for 30 Days',
  '100% Refund Protection',
];

export default function GuaranteeSection({ onOpenEnroll }) {
  return (
    <section id="guarantee" className="s-bg-page py-16 sm:py-24 relative overflow-hidden">
      {/* Subtle Ambient Section Halo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full bg-amber-400/10 blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal>
          {/* Outer Metallic Logo-Spectrum Rim */}
          <div className="rounded-[34px] p-[2px] bg-gradient-to-br from-blue-600/60 via-rose-500/45 to-amber-400/75 shadow-2xl shadow-slate-900/12">
            <div className="rounded-[32px] bg-gradient-to-b from-white via-[#FFFDF9] to-[#F4F7FC] p-7 sm:p-12 lg:p-14 text-center space-y-8 relative overflow-hidden">
              {/* Soft Golden Spotlight Behind Seal */}
              <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-amber-300/20 blur-3xl pointer-events-none" />

              {/* Top Eyebrow */}
              <div className="relative z-10 flex items-center justify-center gap-3">
                <div className="h-px w-10 bg-gradient-to-r from-transparent to-amber-400/60" />
                <span className="s-badge inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-display font-bold uppercase tracking-[0.16em]">
                  <Sparkles className="w-3.5 h-3.5 s-text-gold" />
                  Risk-Free Enrollment Promise
                </span>
                <div className="h-px w-10 bg-gradient-to-l from-transparent to-amber-400/60" />
              </div>

              {/* Custom Luxury Gold-and-Navy SVG Seal With Orbital Halo */}
              <div className="flex justify-center relative z-10">
                <div className="relative w-32 h-32 sm:w-36 sm:h-36">
                  <div className="absolute -inset-4 rounded-full bg-amber-400/20 blur-xl pointer-events-none" />
                  <div className="absolute -inset-2.5 rounded-full border border-amber-400/35 pointer-events-none" />
                  <div className="absolute -inset-5 rounded-full border border-dashed border-amber-400/25 pointer-events-none" />
                  <svg
                    viewBox="0 0 140 140"
                    className="w-full h-full drop-shadow-xl relative z-10"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <linearGradient id="goldSealGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FFD26A" />
                        <stop offset="50%" stopColor="#F58B0B" />
                        <stop offset="100%" stopColor="#D96506" />
                      </linearGradient>
                    </defs>
                    <circle cx="70" cy="70" r="64" fill="url(#goldSealGrad)" />
                    <circle cx="70" cy="70" r="56" fill="#041A42" stroke="#FDE68A" strokeWidth="2" />
                    <circle
                      cx="70"
                      cy="70"
                      r="49"
                      fill="none"
                      stroke="#F58B0B"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    />
                    <text
                      x="70"
                      y="54"
                      textAnchor="middle"
                      fill="#FDE68A"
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

              {/* Exact Guarantee Copy — Orange Heading + Pink Highlight */}
              <div className="space-y-4 max-w-2xl mx-auto relative z-10">
                <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-[42px] s-text-heading tracking-tight">
                  <span className="text-[#EA6A00]">100% Money-Back</span> Guarantee
                </h2>
                <p className="font-display font-bold text-lg sm:text-xl s-text-heading leading-snug">
                  This program comes with a{' '}
                  <span className="text-[#880E4F] bg-[#EC256B]/10 px-1.5 py-0.5 rounded-md underline decoration-[#EC256B] decoration-2 underline-offset-4">
                    100% Money-Back Guarantee for 30 Days
                  </span>
                  .
                </p>
                <div className="space-y-2 text-base sm:text-lg s-text-body leading-relaxed">
                  <p>Join the program and experience it.</p>
                  <p>
                    In case you don't like the program within the first 30 days, you'll get your money back.
                  </p>
                </div>
              </div>

              {/* 3-Column Light Pearl Protection Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto relative z-10">
                {GUARANTEE_STEPS.map((label) => (
                  <div
                    key={label}
                    className="rounded-2xl bg-white/95 border s-border px-4 py-3 flex items-center justify-center gap-2 text-xs font-display font-semibold s-text-heading shadow-xs"
                  >
                    <CheckCircle2 className="w-4 h-4 s-text-primary shrink-0" />
                    <span>{label}</span>
                  </div>
                ))}
              </div>

              {/* Final High-Impact Blue CTA Button */}
              <div className="pt-2 relative z-10 space-y-4">
                <div>
                  <button
                    type="button"
                    onClick={onOpenEnroll}
                    className="s-btn-primary hero-shimmer-btn hero-btn-pulse group w-full sm:w-auto inline-flex items-center justify-center gap-3 font-display font-extrabold text-sm sm:text-lg lg:text-xl px-8 sm:px-12 py-5 rounded-2xl border border-blue-400/35 transition-all duration-300 cursor-pointer"
                  >
                    <span>YES ! I WANT TO Join the Mentorship Program</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform shrink-0" />
                  </button>
                </div>

                <div className="inline-flex items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-white border s-border text-xs sm:text-sm s-text-muted shadow-xs">
                  <ShieldCheck className="w-4 h-4 s-text-primary shrink-0" />
                  <span>To enroll in this program, you must be PCPNDT registered</span>
                  <Lock className="w-3.5 h-3.5 s-text-gold hidden sm:inline" />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
