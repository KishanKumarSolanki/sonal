import { ArrowRight, ShieldCheck } from 'lucide-react';

export default function Footer({ onOpenEnroll }) {
  return (
    <footer className="bg-gradient-to-b from-white to-[#F3F6FB] s-text-body border-t s-border relative overflow-hidden">
      {/* Subtle Top Logo-Spectrum Hairline */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#0B4EA8]/60 via-[#B8125E]/65 to-[#F58B0B]/70" />

      {/* Subtle Ambient Corner Glows */}
      <div className="absolute -bottom-24 left-[-6%] w-72 h-72 rounded-full bg-blue-600/7 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 right-[-6%] w-72 h-72 rounded-full bg-amber-400/9 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 relative z-10 space-y-8">
        {/* Brand Lockup + PCPNDT Requirement Row */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="p-[1.5px] rounded-full bg-gradient-to-br from-[#0B4EA8] via-[#B8125E] to-[#F58B0B] shadow-md shrink-0">
              <span className="s-bg-dark-elevated flex h-12 w-12 items-center justify-center rounded-full text-base font-serif font-bold text-amber-200">
                SG
              </span>
            </div>
            <div>
              <p className="font-serif font-bold s-text-heading text-lg sm:text-xl leading-tight">
                Dr. Sonal Gupta
              </p>
              <p className="font-display font-semibold text-xs sm:text-sm s-text-primary mt-0.5">
                Advanced Mentorship in Maternal and Fetal Medicine
              </p>
              <p className="text-xs s-text-muted mt-0.5">
                For Practicing Radiologist &amp; Sonologist Doctors
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-r from-[#FFFDF7] to-[#EFF6FF] border border-amber-400/50 px-5 py-3 shadow-sm flex items-center gap-3 max-w-xl">
            <div className="w-8 h-8 rounded-xl bg-amber-400/15 border border-amber-400/35 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4 s-text-gold" />
            </div>
            <p className="text-xs sm:text-[13px] s-text-heading font-medium text-left leading-snug">
              <span className="font-display font-bold">Mandatory Requirement:</span> To enroll in this program, you must be PCPNDT registered
            </p>
          </div>
        </div>

        {/* Final Footer Blue CTA Button */}
        <div className="pt-6 border-t s-border text-center">
          <button
            type="button"
            onClick={onOpenEnroll}
            className="s-btn-primary hero-shimmer-btn group w-full sm:w-auto inline-flex items-center justify-center gap-3 font-display font-extrabold text-sm sm:text-base lg:text-lg px-8 sm:px-10 py-4 rounded-2xl border border-blue-400/35 transition-all duration-300 cursor-pointer"
          >
            <span>YES ! I WANT TO Join the Mentorship Program</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform shrink-0" />
          </button>
        </div>
      </div>
    </footer>
  );
}
