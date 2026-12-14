import { useState } from 'react';
import {
  Activity,
  ArrowDown,
  ArrowRight,
  Award,
  CheckCircle2,
  Laptop,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';

export default function HeroSection({ onOpenEnroll }) {
  const [imgError, setImgError] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  return (
    <section className="s-hero-bg relative overflow-hidden text-white border-b border-amber-400/20">
      {/* Layered Atmospheric Clinical Backgrounds */}
      <div className="clinical-grid-pattern absolute inset-0 pointer-events-none opacity-80" />
      <div className="hero-radial-glow absolute inset-0 pointer-events-none" />
      <div className="absolute -top-36 right-[-8%] w-[460px] h-[460px] rounded-full bg-teal-400/12 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 left-[-6%] w-[420px] h-[420px] rounded-full bg-amber-400/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Luxury Editorial Copy & Conversion */}
          <div className="lg:col-span-7 space-y-6">
            {/* Audience Pill Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.08] border border-amber-300/35 backdrop-blur-md shadow-lg shadow-black/15">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-teal-400" />
              </span>
              <span className="text-xs sm:text-sm font-display font-semibold tracking-wide text-amber-200">
                For Practicing Radiologist &amp; Sonologist Doctors
              </span>
              <Sparkles className="w-3.5 h-3.5 text-amber-300/90 hidden sm:inline" />
            </div>

            {/* Editorial Serif Headline with Champagne Gold Highlight */}
            <h1 className="font-serif font-bold text-3xl sm:text-4xl lg:text-[48px] leading-[1.14] tracking-tight text-white drop-shadow-sm">
              Upgrade Your Fetal Medicine Expertise With{' '}
              <span className="bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-300 bg-clip-text text-transparent">
                Structured Training, Personal Guidance, and Case-Based Learning.
              </span>
            </h1>

            {/* Refined Subheadline */}
            <p className="text-base sm:text-lg lg:text-[19px] text-slate-200/90 leading-relaxed max-w-2xl font-normal">
              So you can handle challenging fetal ultrasound cases with greater confidence, make better-informed decisions, and give your patients the right guidance.
            </p>

            {/* Primary & Secondary Action Row */}
            <div className="pt-2 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={onOpenEnroll}
                  className="s-btn-primary hero-shimmer-btn group w-full sm:w-auto inline-flex items-center justify-center gap-3 font-display font-extrabold text-sm sm:text-base lg:text-[17px] px-8 py-4 rounded-2xl border border-white/25 transition-all duration-300 cursor-pointer"
                >
                  <span>&laquo; GET INSTANT ACCESS TODAY &raquo;</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <a
                  href="#the-program"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 hover:border-amber-300/40 text-slate-100 font-display font-semibold text-sm transition-all duration-200 backdrop-blur-sm"
                >
                  <span>Explore Program</span>
                  <ArrowDown className="w-4 h-4 text-amber-300" />
                </a>
              </div>

              {/* Mandatory PCPNDT Eligibility Pill */}
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-amber-400/12 border border-amber-300/35 text-amber-100 text-xs sm:text-sm font-medium backdrop-blur-md">
                <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
                <span>To enroll in this program, you must be PCPNDT registered</span>
              </div>
            </div>

            {/* Subtle Luxury Micro-Trust Bar */}
            <div className="pt-3 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-2xl text-xs text-slate-200/85">
              <div className="flex items-center gap-2">
                <Laptop className="w-4 h-4 text-teal-300 shrink-0" />
                <span>Case-Based Clinical Modules</span>
              </div>
              <div className="flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Direct Mentor Case Clarity</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-teal-300 shrink-0" />
                <span>30-Day Money-Back Guarantee</span>
              </div>
            </div>
          </div>

          {/* Right Column: Architectural Metallic-Rim Clinical Showcase + Floating Mentor Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none group pb-6 sm:pb-8">
              {/* Soft Multi-Tone Halo */}
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-teal-500/35 via-amber-400/20 to-indigo-500/20 blur-2xl opacity-85 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              {/* Outer Metallic Gradient Rim */}
              <div className="hero-bezel-rim relative p-[1.5px] rounded-[28px] shadow-2xl">
                <div className="rounded-[26.5px] bg-slate-950/75 backdrop-blur-xl p-3 sm:p-4">
                  {/* Top Clinical Suite Header Strip */}
                  <div className="flex items-center justify-between gap-2 px-2 pb-3 text-[11px] font-display tracking-wider uppercase text-slate-300/90">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-amber-200">
                      <Activity className="w-3.5 h-3.5 text-teal-400" />
                      Fetal Ultrasound Excellence
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-400/15 border border-teal-400/30 text-teal-200 text-[10px] font-bold">
                      <Award className="w-3 h-3" />
                      PCPNDT Verified
                    </span>
                  </div>

                  {/* Main Framed Ultrasound Image */}
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-slate-900 ring-1 ring-white/10">
                    {!imgError ? (
                      <img
                        src="/images/hero-ultrasound.jpg"
                        alt="Fetal Ultrasound Diagnostic Training & Clinical Examination"
                        className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                        onError={() => setImgError(true)}
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 p-6 text-center">
                        <svg
                          className="w-24 h-24 text-teal-400 mb-3"
                          viewBox="0 0 120 120"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <circle
                            cx="60"
                            cy="60"
                            r="52"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeDasharray="6 4"
                          />
                          <path
                            d="M22 65 Q42 35, 60 65 T98 65"
                            stroke="#FBBF24"
                            strokeWidth="3"
                            fill="none"
                          />
                          <circle cx="60" cy="54" r="14" stroke="currentColor" strokeWidth="2.5" />
                        </svg>
                        <span className="font-display font-bold text-white text-sm">
                          Fetal Ultrasound Clinical Diagnostics
                        </span>
                        <span className="text-xs text-slate-300 mt-1">
                          Structured Case-Based Mentorship
                        </span>
                      </div>
                    )}

                    {/* Subtle Cinematic Vignette */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />

                    {/* Credential Chips Inside Image Bottom */}
                    <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950/85 backdrop-blur-md border border-teal-400/40 text-teal-200 text-xs font-semibold shadow-sm">
                        <Laptop className="w-3.5 h-3.5 text-teal-400" />
                        Case-Based Learning
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950/85 backdrop-blur-md border border-amber-400/40 text-amber-200 text-xs font-semibold shadow-sm">
                        <UserCheck className="w-3.5 h-3.5 text-amber-400" />
                        1-on-1 Mentorship Guidance
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Editorial Mentor Signature Card */}
              <div className="animate-float-slow relative sm:absolute sm:-bottom-2 sm:-left-6 mt-3 sm:mt-0 mx-2 sm:mx-0 max-w-xs rounded-2xl bg-slate-950/90 backdrop-blur-xl border border-amber-300/35 px-4 py-3 shadow-2xl flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-amber-300/70 shrink-0 bg-slate-800 flex items-center justify-center">
                  {!avatarError ? (
                    <img
                      src="/images/dr-sonal-gupta.jpg"
                      alt="Dr. Sonal Gupta"
                      className="w-full h-full object-cover object-top"
                      onError={() => setAvatarError(true)}
                    />
                  ) : (
                    <span className="font-serif font-bold text-xs text-amber-300">SG</span>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-display font-bold uppercase tracking-wider text-amber-300">
                    Lead Clinical Mentor
                  </p>
                  <p className="font-serif font-bold text-sm text-white truncate">
                    Dr. Sonal Gupta
                  </p>
                  <p className="text-[11px] text-slate-300 truncate">
                    Fetal Medicine Specialist
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
