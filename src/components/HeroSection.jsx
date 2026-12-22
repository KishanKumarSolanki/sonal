import { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Laptop,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';

const TRUST_PILLS = [
  {
    label: 'Case-Based Modules',
    Icon: Laptop,
    iconClass: 'text-[#0B4EA8]',
  },
  {
    label: 'Direct Mentor Clarity',
    Icon: UserCheck,
    iconClass: 'text-[#D97706]',
  },
  {
    label: '30-Day Guarantee',
    Icon: ShieldCheck,
    iconClass: 'text-[#B8125E]',
  },
];

function TrustPills({ className = '' }) {
  return (
    <div
      className={`pt-4 border-t border-amber-900/12 grid-cols-3 gap-2 sm:gap-3 max-w-xl mx-auto lg:mx-0 text-[11px] sm:text-xs font-semibold text-[#061E47] ${className}`}
    >
      {TRUST_PILLS.map((pill) => {
        const Icon = pill.Icon;
        return (
          <div
            key={pill.label}
            className="liquid-glass-pill-light rounded-2xl px-2 py-2.5 sm:px-3.5 sm:py-3 flex flex-col items-center justify-center text-center gap-1.5 sm:gap-2"
          >
            <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#FFF9EF] border border-amber-300/60 flex items-center justify-center shrink-0 shadow-xs">
              <Icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${pill.iconClass}`} />
            </span>
            <span className="leading-tight relative z-10">{pill.label}</span>
          </div>
        );
      })}
    </div>
  );
}

export default function HeroSection({ onOpenEnroll }) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="bg-[#FFF9EF] relative overflow-hidden text-[#061E47] border-b border-amber-200/70"
    >
      {/* Layered Warm Ivory Atmospheric Backgrounds */}
      <div className="clinical-grid-pattern-light absolute inset-0 pointer-events-none opacity-80" />
      <div className="absolute -top-36 right-[-8%] w-[460px] h-[460px] rounded-full bg-rose-500/8 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 left-[-6%] w-[420px] h-[420px] rounded-full bg-blue-600/8 blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 left-1/3 w-[380px] h-[380px] rounded-full bg-amber-400/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:py-20 lg:py-24 relative z-10">
        {/* 50% / 50% Two-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* Left 50%: Text Left-Aligned on Desktop, Centered on Mobile */}
          <div className="space-y-6 text-center lg:text-left">
            {/* Audience Pill Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/90 border border-[#0B4EA8]/55 backdrop-blur-md shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0B4EA8] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#0B4EA8]" />
              </span>
              <span className="text-xs sm:text-sm font-display font-semibold tracking-wide text-[#061E47]">
                For Practicing Radiologist &amp; Sonologist Doctors
              </span>
              <Sparkles className="w-3.5 h-3.5 text-[#B8125E] hidden sm:inline" />
            </div>

            {/* Main Headline — Orange Highlight */}
            <h1 className="font-serif font-bold text-3xl sm:text-4xl lg:text-[44px] leading-[1.15] tracking-tight text-[#061E47]">
              Upgrade Your Fetal Medicine Expertise With{' '}
              <span className="text-[#EA6A00]">
                Structured Training, Personal Guidance, and Case-Based Learning.
              </span>
            </h1>

            {/* Subheadline — Pink Highlight */}
            <p className="text-base sm:text-lg text-[#334155] leading-relaxed max-w-xl mx-auto lg:mx-0 font-normal">
              So you can{' '}
              <span className="font-semibold text-[#880E4F] bg-[#EC256B]/10 px-1.5 py-0.5 rounded-md underline decoration-[#EC256B]/70 decoration-2 underline-offset-4">
                handle challenging fetal ultrasound cases with greater confidence
              </span>
              , make better-informed decisions, and give your patients the right guidance.
            </p>

            {/* Primary & Secondary Blue CTA Buttons */}
            <div className="pt-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-center lg:justify-start gap-3.5">
                <button
                  type="button"
                  onClick={onOpenEnroll}
                  className="s-btn-primary hero-shimmer-btn hero-btn-pulse group w-full sm:w-auto inline-flex items-center justify-center gap-3 font-display font-extrabold text-sm sm:text-base px-8 py-4 rounded-2xl border border-blue-400/35 transition-all duration-300 cursor-pointer"
                >
                  <span>GET INSTANT ACCESS TODAY</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <a
                  href="#the-program"
                  className="hero-btn-secondary-pulse w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white/95 hover:bg-blue-50/70 border border-[#0B4EA8]/35 hover:border-[#0B4EA8] text-[#061E47] font-display font-semibold text-sm transition-all duration-200 shadow-sm"
                >
                  <span>Explore Program</span>
                  <ArrowDown className="w-4 h-4 text-[#0B4EA8]" />
                </a>
              </div>
            </div>

            {/* Desktop Liquid Glass Micro-Trust Pills */}
            <TrustPills className="hidden lg:grid" />
          </div>

          {/* Right 50%: Clean Borderless Clinical Image + Mobile Micro-Trust Pills Below */}
          <div className="w-full space-y-6">
            <div className="relative mx-auto max-w-lg lg:max-w-none group">
              {/* Soft Multi-Tone Halo Matching Logo Cobalt + Magenta + Saffron */}
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-blue-600/20 via-rose-500/15 to-amber-400/25 blur-2xl opacity-85 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              {/* Borderless Rounded Image */}
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-slate-900 shadow-2xl shadow-slate-900/15">
                {!imgError ? (
                  <img
                    src="/images/hero-image.jpeg"
                    alt="Dr. Sonal Gupta at her fetal ultrasound diagnostic workstation"
                    className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-700"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 p-6 text-center">
                    <span className="font-display font-bold text-white text-sm">
                      Fetal Ultrasound Clinical Diagnostics
                    </span>
                    <span className="text-xs text-slate-300 mt-1">
                      Structured Case-Based Mentorship
                    </span>
                  </div>
                )}

                <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#031330]/65 px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/95 backdrop-blur-md sm:bottom-5 sm:left-5 sm:text-[11px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-300" /> Case-led learning
                </div>
                {/* Subtle Bottom Gradient Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#031330]/25 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>

            {/* Mobile/Tablet Liquid Glass Micro-Trust Pills After Image */}
            <TrustPills className="grid lg:hidden" />
          </div>
        </div>
      </div>
    </section>
  );
}
