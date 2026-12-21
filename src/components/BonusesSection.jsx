import { Crown, Gift, Star } from 'lucide-react';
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
            You'll Also Get 5 Special Bonuses When You Join the Program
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
                          <Crown className="w-4 h-4 text-rose-600" />
                        ) : (
                          <Star className="w-4 h-4 text-amber-500 fill-amber-400/25" />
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
