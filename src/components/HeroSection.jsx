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
    iconClass: 'text-teal-300',
  },
  {
    label: 'Direct Mentor Clarity',
    Icon: UserCheck,
    iconClass: 'text-amber-300',
  },
  {
    label: '30-Day Guarantee',
    Icon: ShieldCheck,
    iconClass: 'text-teal-300',
  },
];

function TrustPills({ className = '' }) {
  return (
    <div
      className={`pt-4 border-t border-white/15 grid-cols-3 gap-2 sm:gap-3 max-w-xl mx-auto lg:mx-0 text-[11px] sm:text-xs font-medium text-white/95 ${className}`}
    >
      {TRUST_PILLS.map((pill) => {
        const Icon = pill.Icon;
        return (
          <div
            key={pill.label}
            className="liquid-glass-pill rounded-2xl px-2 py-2.5 sm:px-3.5 sm:py-3 flex flex-col items-center justify-center text-center gap-1.5 sm:gap-2"
          >
            <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-white/[0.08] border border-white/15 flex items-center justify-center shrink-0">
              <Icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${pill.iconClass}`} />
            </span>
            <span className="leading-tight">{pill.label}</span>
          </div>
        );
      })}
    </div>
  );
}

export default function HeroSection({ onOpenEnroll }) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="s-hero-bg relative overflow-hidden text-white border-b border-amber-400/20">
      {/* Layered Atmospheric Clinical Backgrounds */}
      <div className="clinical-grid-pattern absolute inset-0 pointer-events-none opacity-75" />
      <div className="hero-radial-glow absolute inset-0 pointer-events-none" />
      <div className="absolute -top-36 right-[-8%] w-[460px] h-[460px] rounded-full bg-teal-400/12 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 left-[-6%] w-[420px] h-[420px] rounded-full bg-amber-400/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24 relative z-10">
        {/* 50% / 50% Two-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* Left 50%: Text Left-Aligned on Desktop, Centered on Mobile */}
          <div className="space-y-6 text-center lg:text-left">
            {/* Audience Pill Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.08] border border-white/20 backdrop-blur-md shadow-lg shadow-black/20">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-teal-400" />
              </span>
              <span className="text-xs sm:text-sm font-display font-semibold tracking-wide text-amber-200">
                For Practicing Radiologist &amp; Sonologist Doctors
              </span>
              <Sparkles className="w-3.5 h-3.5 text-amber-300/90 hidden sm:inline" />
            </div>

            {/* Main Headline */}
            <h1 className="font-serif font-bold text-3xl sm:text-4xl lg:text-[44px] leading-[1.15] tracking-tight text-white drop-shadow-sm">
              Upgrade Your Fetal Medicine Expertise With Structured Training, Personal Guidance, and Case-Based Learning.
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-slate-100/90 leading-relaxed max-w-xl mx-auto lg:mx-0 font-normal">
              So you can handle challenging fetal ultrasound cases with greater confidence, make better-informed decisions, and give your patients the right guidance.
            </p>

            {/* Primary & Secondary Pulse Buttons */}
            <div className="pt-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-center lg:justify-start gap-3.5">
                <button
                  type="button"
                  onClick={onOpenEnroll}
                  className="s-btn-primary hero-shimmer-btn hero-btn-pulse group w-full sm:w-auto inline-flex items-center justify-center gap-3 font-display font-extrabold text-sm sm:text-base px-8 py-4 rounded-2xl border border-white/25 transition-all duration-300 cursor-pointer"
                >
                  <span>GET INSTANT ACCESS TODAY</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <a
                  href="#the-program"
                  className="hero-btn-secondary-pulse w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white/[0.07] hover:bg-white/[0.14] border border-white/20 hover:border-amber-300/45 text-slate-100 font-display font-semibold text-sm transition-all duration-200 backdrop-blur-md"
                >
                  <span>Explore Program</span>
                  <ArrowDown className="w-4 h-4 text-amber-300" />
                </a>
              </div>
            </div>

            {/* Desktop Liquid Glass Micro-Trust Pills */}
            <TrustPills className="hidden lg:grid" />
          </div>

          {/* Right 50%: Clean Borderless Clinical Image + Mobile Micro-Trust Pills Below */}
          <div className="w-full space-y-6">
            <div className="relative mx-auto max-w-lg lg:max-w-none group">
              {/* Soft Multi-Tone Halo */}
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-teal-500/30 via-amber-400/15 to-indigo-500/20 blur-2xl opacity-80 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              {/* Borderless Rounded Image */}
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-slate-900 shadow-2xl">
                {!imgError ? (
                  <img
                    src="/images/clinical-scan-review.jpg"
                    alt="A fetal medicine specialist reviewing an ultrasound scan"
                    className="w-full h-full object-cover object-[58%_center] group-hover:scale-[1.03] transition-transform duration-700"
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

                <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-slate-950/45 px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/90 backdrop-blur-md sm:left-6 sm:top-6 sm:text-[11px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-300" /> Case-led learning
                </div>
                {/* Subtle Bottom Gradient Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/25 via-transparent to-transparent pointer-events-none" />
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
