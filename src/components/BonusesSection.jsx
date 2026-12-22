import { Gift } from 'lucide-react';
import { SPECIAL_BONUSES } from '../data/programContent';
import Reveal from './Reveal';

const BONUS_VISUALS = {
  1: {
    src: '/images/bonus-protocols.jpg',
    alt: 'Modern ultrasound diagnostic console with illuminated caliper controls',
    label: 'Clinical Precision',
  },
  2: {
    src: '/images/bonus-checklists.jpg',
    alt: 'Doctor study desk with fetal anatomy ultrasound scan on tablet',
    label: 'Structured Reference',
  },
  3: {
    src: '/images/bonus-case-library.jpg',
    alt: 'Physician reviewing multi-frame fetal sonograms in a diagnostic studio',
    label: 'Case-Based Insight',
  },
  4: {
    src: '/images/hero-doctors-bg.jpg',
    alt: 'Practicing doctors collaborating in clinical fetal medicine mentorship',
    label: 'Peer & Mentor Guidance',
  },
  5: {
    src: '/images/fetal-echo-monitor.jpg',
    alt: 'High-resolution fetal Doppler ultrasound waveform monitor',
    label: 'Featured Mentorship Bonus',
  },
};

function ThreeDStarIcon({ id }) {
  return (
    <div className="icon-3d-stage relative inline-flex flex-col items-center justify-center w-9 h-9 shrink-0">
      <svg
        viewBox="0 0 40 40"
        className="icon-3d-float w-8 h-8 drop-shadow-[0_5px_6px_rgba(217,119,6,0.35)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${id}-star-light`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF7CC" />
            <stop offset="55%" stopColor="#FFB82E" />
            <stop offset="100%" stopColor="#F58B0B" />
          </linearGradient>
          <linearGradient id={`${id}-star-mid`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFA71A" />
            <stop offset="100%" stopColor="#D96506" />
          </linearGradient>
          <linearGradient id={`${id}-star-dark`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D96506" />
            <stop offset="100%" stopColor="#9A3E00" />
          </linearGradient>
        </defs>
        {/* Sculpted 3D Beveled Star Facets */}
        <polygon points="20,3 20,21 14.8,14.5" fill={`url(#${id}-star-light)`} />
        <polygon points="20,3 25.2,14.5 20,21" fill={`url(#${id}-star-mid)`} />
        <polygon points="25.2,14.5 37,16.2 20,21" fill={`url(#${id}-star-light)`} />
        <polygon points="37,16.2 28.4,24.4 20,21" fill={`url(#${id}-star-dark)`} />
        <polygon points="28.4,24.4 30.5,36 20,21" fill={`url(#${id}-star-mid)`} />
        <polygon points="30.5,36 20,30.5 20,21" fill={`url(#${id}-star-dark)`} />
        <polygon points="20,30.5 9.5,36 20,21" fill={`url(#${id}-star-mid)`} />
        <polygon points="9.5,36 11.6,24.4 20,21" fill={`url(#${id}-star-dark)`} />
        <polygon points="11.6,24.4 3,16.2 20,21" fill={`url(#${id}-star-mid)`} />
        <polygon points="3,16.2 14.8,14.5 20,21" fill={`url(#${id}-star-light)`} />
        {/* Specular Edge Highlight */}
        <polyline
          points="14.8,14.5 20,3 25.2,14.5"
          fill="none"
          stroke="#FFFBE6"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </svg>
      <span className="icon-3d-shadow block w-5 h-1 rounded-full bg-amber-900/35 blur-[1.5px] -mt-0.5" />
    </div>
  );
}

function ThreeDCrownIcon({ id }) {
  return (
    <div className="icon-3d-stage relative inline-flex flex-col items-center justify-center w-9 h-9 shrink-0">
      <svg
        viewBox="0 0 40 40"
        className="icon-3d-float w-8 h-8 drop-shadow-[0_6px_7px_rgba(184,18,94,0.32)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${id}-crown-front`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE8A3" />
            <stop offset="45%" stopColor="#FF9E1B" />
            <stop offset="100%" stopColor="#D96506" />
          </linearGradient>
          <linearGradient id={`${id}-crown-back`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#B8125E" />
            <stop offset="100%" stopColor="#6D083B" />
          </linearGradient>
          <linearGradient id={`${id}-crown-band`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D96506" />
            <stop offset="45%" stopColor="#FFD26A" />
            <stop offset="100%" stopColor="#B85000" />
          </linearGradient>
        </defs>
        {/* 3D Inner Velvet Back Rim */}
        <path
          d="M6 27 L4.5 13 L13.5 19.5 L20 9 L26.5 19.5 L35.5 13 L34 27 Z"
          fill={`url(#${id}-crown-back)`}
        />
        {/* 3D Sculpted Gold Front Peaks */}
        <path
          d="M6 28 L4 12 L13.5 21 L20 9 L26.5 21 L36 12 L34 28 Z"
          fill={`url(#${id}-crown-front)`}
        />
        {/* Facet Shading on Left/Right Crown Wings */}
        <polygon points="20,9 26.5,21 34,28 20,28" fill="#E06D06" opacity="0.32" />
        {/* 3D Curved Base Band */}
        <rect x="6" y="27.5" width="28" height="5.5" rx="2.75" fill={`url(#${id}-crown-band)`} />
        <line x1="8" y1="29" x2="32" y2="29" stroke="#FFF3C4" strokeWidth="0.9" strokeLinecap="round" />
        {/* Ruby-Magenta 3D Jewel Spheres */}
        <circle cx="4" cy="11.5" r="2.1" fill="#E11D74" stroke="#FFE8A3" strokeWidth="0.7" />
        <circle cx="20" cy="8.5" r="2.5" fill="#E11D74" stroke="#FFF7CC" strokeWidth="0.8" />
        <circle cx="36" cy="11.5" r="2.1" fill="#E11D74" stroke="#FFE8A3" strokeWidth="0.7" />
        <circle cx="20" cy="21.5" r="2.2" fill="#0B4EA8" stroke="#FFE8A3" strokeWidth="0.7" />
      </svg>
      <span className="icon-3d-shadow block w-6 h-1 rounded-full bg-rose-950/35 blur-[1.5px] -mt-0.5" />
    </div>
  );
}

export default function BonusesSection() {
  return (
    <section
      id="five-bonuses"
      className="s-bg-page py-16 sm:py-24 border-b s-border relative overflow-hidden"
    >
      {/* Subtle Light-Theme Ambient Glows */}
      <div className="absolute -top-24 left-[-6%] w-80 h-80 rounded-full bg-amber-400/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 right-[-6%] w-80 h-80 rounded-full bg-blue-600/8 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <Reveal className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-4">
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-10 bg-gradient-to-r from-transparent to-blue-600/55" />
            <span className="s-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-display font-bold uppercase tracking-wider">
              <Gift className="w-3.5 h-3.5" />
              Included With Your Enrollment
            </span>
            <div className="h-px w-10 bg-gradient-to-l from-transparent to-amber-500/60" />
          </div>

          <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-[42px] s-text-heading leading-tight">
            You'll Also Get{' '}
            <span className="text-[#EA6A00]">5 Special Bonuses</span>{' '}
            When You Join the Program
          </h2>
          <div className="w-20 h-1 rounded-full bg-gradient-to-r from-[#0B4EA8] via-[#B8125E] to-[#F58B0B] mx-auto" />
        </Reveal>

        {/* Balanced 3 + 2 Light Luxury Gold-Trimmed Bonus Cards */}
        <Reveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {SPECIAL_BONUSES.map((bonus) => {
            const visual = BONUS_VISUALS[bonus.number];
            const colSpanClass =
              bonus.number >= 4 ? 'lg:col-span-3' : 'lg:col-span-2';

            return (
              <div
                key={bonus.number}
                className={`gold-rim-card ${colSpanClass} ${
                  bonus.number === 5 ? 'md:col-span-2 lg:col-span-3' : ''
                }`}
              >
                <div className="h-full rounded-[22px] s-bg-card overflow-hidden flex flex-col justify-between group">
                  {visual && (
                    <div className="relative aspect-[16/9] overflow-hidden bg-slate-900 border-b s-border">
                      <img
                        src={visual.src}
                        alt={visual.alt}
                        className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent" />
                      <span className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-950/65 border border-white/20 text-[10px] font-display font-bold uppercase tracking-wider text-amber-200 backdrop-blur-md">
                        {visual.label}
                      </span>
                    </div>
                  )}

                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#FF9500] via-[#F57C00] to-[#E05E00] border border-amber-300/60 text-white font-display font-extrabold text-xs tracking-wider shadow-md shadow-amber-500/25">
                          BONUS {bonus.number}
                        </span>
                        {bonus.isFeatured ? (
                          <ThreeDCrownIcon id={`b${bonus.number}`} />
                        ) : (
                          <ThreeDStarIcon id={`b${bonus.number}`} />
                        )}
                      </div>
                      <h3 className="font-display font-bold text-lg s-text-heading mb-3">
                        {bonus.title}
                      </h3>
                      <p className="text-sm s-text-muted leading-relaxed border-t s-border pt-3">
                        {bonus.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
