import { Crown, Gift, Star } from 'lucide-react';
import { SPECIAL_BONUSES } from '../data/programContent';
import Reveal from './Reveal';

export default function BonusesSection() {
  return (
    <section id="five-bonuses" className="s-bg-dark text-white py-16 sm:py-24 relative overflow-hidden">
      <div className="clinical-grid-pattern absolute inset-0 pointer-events-none opacity-60" />
      <div className="hero-radial-glow absolute inset-0 pointer-events-none opacity-75" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <Reveal className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-300 text-xs font-display font-bold uppercase tracking-widest mb-4 backdrop-blur-sm">
            <Gift className="w-3.5 h-3.5" />
            Included With Your Enrollment
          </span>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-[42px] text-white leading-tight">
            &laquo;&laquo; You'll Also Get 5 Special Bonuses When You Join the Program &raquo;&raquo;
          </h2>
        </Reveal>

        {/* 5 Luxury Gold-Trimmed Bonus Cards */}
        <Reveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SPECIAL_BONUSES.map((bonus) => (
            <div
              key={bonus.number}
              className={`gold-rim-card ${bonus.isFeatured ? 'md:col-span-2 lg:col-span-2' : ''}`}
            >
              <div className="h-full rounded-[22px] s-bg-dark-elevated p-6 sm:p-7 flex flex-col justify-between ring-1 ring-inset ring-white/5">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-3 py-1 rounded-lg bg-amber-400/15 border border-amber-400/40 text-amber-300 font-display font-extrabold text-xs tracking-wider">
                      BONUS #{bonus.number}
                    </span>
                    {bonus.isFeatured ? (
                      <Crown className="w-4 h-4 text-amber-400" />
                    ) : (
                      <Star className="w-4 h-4 text-amber-400 fill-amber-400/20" />
                    )}
                  </div>
                  <h3 className="font-display font-bold text-lg text-white mb-3">{bonus.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-3">
                    {bonus.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
