import { useEffect, useState } from 'react';
import {
  Ban,
  CheckCircle2,
  ClipboardCheck,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { ELIGIBILITY_DATA } from '../data/programContent';
import Reveal from './Reveal';

export default function EligibilitySection() {
  const [tick, setTick] = useState(0);
  const [pausedCard, setPausedCard] = useState(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return undefined;

    const timer = window.setInterval(() => {
      setTick((prev) => prev + 1);
    }, 1350);

    return () => window.clearInterval(timer);
  }, []);

  const activeEligible = pausedCard === 'eligible' ? -1 : tick % ELIGIBILITY_DATA.eligible.length;
  const activeNotEligible =
    pausedCard === 'notEligible' ? -1 : tick % ELIGIBILITY_DATA.notEligible.length;
  const activeGoodFit = pausedCard === 'goodFit' ? -1 : tick % ELIGIBILITY_DATA.goodFit.length;
  const activeNotGoodFit =
    pausedCard === 'notGoodFit' ? -1 : tick % ELIGIBILITY_DATA.notGoodFit.length;

  return (
    <section
      id="eligibility"
      className="s-bg-page py-16 sm:py-24 border-b s-border relative overflow-hidden"
    >
      {/* Subtle Ambient Logo-Palette Glows */}
      <div className="absolute -top-24 right-[-6%] w-80 h-80 rounded-full bg-blue-600/7 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 left-[-6%] w-80 h-80 rounded-full bg-amber-400/9 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Section Header */}
        <Reveal className="text-center max-w-3xl mx-auto space-y-4">
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-10 bg-gradient-to-r from-transparent to-blue-600/55" />
            <span className="s-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-display font-bold uppercase tracking-wider">
              <ClipboardCheck className="w-3.5 h-3.5" />
              Admissions &amp; Cohort Fit
            </span>
            <div className="h-px w-10 bg-gradient-to-l from-transparent to-amber-500/60" />
          </div>

          <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl s-text-heading tracking-tight">
            Who Are <span className="text-[#EA6A00]">Eligible</span> &amp; Is This Right For You?
          </h2>
          <div className="w-20 h-1 rounded-full bg-gradient-to-r from-[#0B4EA8] via-[#B8125E] to-[#F58B0B] mx-auto" />
          <p className="text-sm sm:text-base s-text-muted max-w-2xl mx-auto leading-relaxed">
            This mentorship is thoughtfully curated so every doctor in the cohort has the clinical foundation, equipment, and commitment needed to grow.
          </p>
        </Reveal>

        {/* Row 1: Who Are Eligible (Left) vs Not Eligible (Right) */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Card 1: Who Are Eligible */}
          <div
            onMouseEnter={() => setPausedCard('eligible')}
            onMouseLeave={() => setPausedCard(null)}
            className="lg:col-span-7 rounded-[28px] p-[1.5px] bg-gradient-to-br from-blue-600/60 via-blue-400/35 to-amber-400/55 shadow-xl shadow-slate-900/8"
          >
            <div className="h-full rounded-[26.5px] s-bg-card p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
              <div className="space-y-6">
                <div className="flex items-center justify-between gap-3 pb-4 border-b s-border">
                  <div className="flex items-center gap-3.5">
                    <div className="p-[1.5px] rounded-2xl bg-gradient-to-br from-blue-400/80 to-amber-400/60 shadow-md shadow-blue-700/15 shrink-0">
                      <div className="w-11 h-11 rounded-[14.5px] bg-gradient-to-br from-[#0D56BA] to-[#073475] text-white flex items-center justify-center">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                    </div>
                    <div>
                      <span className="text-[11px] font-display font-bold uppercase tracking-[0.14em] s-text-primary block">
                        Mandatory Requirements
                      </span>
                      <h3 className="font-serif font-bold text-2xl s-text-heading">
                        Who Are Eligible
                      </h3>
                    </div>
                  </div>
                </div>

                <ul className="space-y-3.5">
                  {ELIGIBILITY_DATA.eligible.map((item, idx) => {
                    const isActive = activeEligible === idx;
                    return (
                      <li
                        key={item}
                        className={`group flex items-start gap-3.5 p-3.5 rounded-2xl border transition-all duration-500 ease-out cursor-default hover:-translate-y-0.5 hover:bg-white hover:border-blue-400/75 hover:shadow-lg hover:shadow-blue-700/15 ${
                          isActive
                            ? '-translate-y-0.5 bg-white border-blue-400/75 shadow-lg shadow-blue-700/15'
                            : 's-bg-subtle s-border'
                        }`}
                      >
                        <span
                          className={`w-6 h-6 rounded-full font-display font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-500 group-hover:bg-[#0B4EA8] group-hover:text-white ${
                            isActive
                              ? 'bg-[#0B4EA8] text-white'
                              : 'bg-blue-600/12 s-text-primary'
                          }`}
                        >
                          {idx + 1}
                        </span>
                        <span className="text-sm sm:text-[15px] s-text-heading font-medium leading-relaxed">
                          {item}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>

          {/* Card 2: Not Eligible */}
          <div
            onMouseEnter={() => setPausedCard('notEligible')}
            onMouseLeave={() => setPausedCard(null)}
            className="lg:col-span-5 rounded-[28px] border border-rose-200/85 bg-gradient-to-b from-[#FFF9FB] to-white p-6 sm:p-8 shadow-xl shadow-slate-900/6 flex flex-col justify-between"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-3.5 pb-4 border-b border-rose-200/60">
                <div className="p-[1.5px] rounded-2xl bg-gradient-to-br from-rose-400/80 to-amber-400/50 shadow-md shadow-rose-700/15 shrink-0">
                  <div className="w-11 h-11 rounded-[14.5px] bg-gradient-to-br from-[#B8125E] to-[#7A0B4B] text-white flex items-center justify-center">
                    <Ban className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <span className="text-[11px] font-display font-bold uppercase tracking-[0.14em] s-text-rose block">
                    Exclusion Criteria
                  </span>
                  <h3 className="font-serif font-bold text-2xl s-text-heading">
                    Not Eligible
                  </h3>
                </div>
              </div>

              <ul className="space-y-3.5">
                {ELIGIBILITY_DATA.notEligible.map((item, idx) => {
                  const isActive = activeNotEligible === idx;
                  return (
                    <li
                      key={item}
                      className={`flex items-start gap-3 p-3.5 rounded-2xl bg-white border transition-all duration-500 ease-out cursor-default hover:-translate-y-0.5 hover:border-rose-300 hover:shadow-lg hover:shadow-rose-700/15 ${
                        isActive
                          ? '-translate-y-0.5 border-rose-300 shadow-lg shadow-rose-700/15'
                          : 'border-rose-100 shadow-xs'
                      }`}
                    >
                      <XCircle className="w-5 h-5 s-text-rose shrink-0 mt-0.5" />
                      <span className="text-sm sm:text-[15px] s-text-body leading-relaxed">
                        {item}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-rose-200/60 text-xs s-text-muted leading-relaxed flex items-start gap-2.5">
              <ShieldAlert className="w-4 h-4 s-text-rose shrink-0 mt-0.5" />
              <span>
                PCPNDT registration and access to an ultrasound unit with transvaginal &amp; colour Doppler capability are strictly required before joining.
              </span>
            </div>
          </div>
        </Reveal>

        {/* Row 2: Good Fit (Left) vs Not a Good Fit (Right) */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Card 3: Good Fit */}
          <div
            onMouseEnter={() => setPausedCard('goodFit')}
            onMouseLeave={() => setPausedCard(null)}
            className="lg:col-span-7 rounded-[28px] p-[1.5px] bg-gradient-to-br from-amber-400/70 via-rose-500/35 to-blue-600/50 shadow-xl shadow-slate-900/8"
          >
            <div className="h-full rounded-[26.5px] s-bg-card p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-3.5 pb-4 border-b s-border">
                <div className="p-[1.5px] rounded-2xl bg-gradient-to-br from-amber-300 to-rose-400/60 shadow-md shadow-amber-500/20 shrink-0">
                  <div className="w-11 h-11 rounded-[14.5px] bg-gradient-to-br from-[#FFB324] via-[#F5880B] to-[#D96506] text-[#041533] flex items-center justify-center">
                    <Sparkles className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <span className="text-[11px] font-display font-bold uppercase tracking-[0.14em] s-text-gold block">
                    Ideal Mentee Profile
                  </span>
                  <h3 className="font-serif font-bold text-2xl s-text-heading">
                    Good Fit
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ELIGIBILITY_DATA.goodFit.map((item, idx) => {
                  const isLast = idx === ELIGIBILITY_DATA.goodFit.length - 1;
                  const isActive = activeGoodFit === idx;
                  return (
                    <div
                      key={item}
                      className={`flex items-start gap-2.5 p-3.5 rounded-2xl border transition-all duration-500 ease-out cursor-default hover:-translate-y-0.5 hover:shadow-lg hover:shadow-amber-500/18 ${
                        isLast
                          ? `sm:col-span-2 bg-gradient-to-r from-[#FFF7FA] to-[#EFF6FF] hover:border-[#EC256B]/55 ${
                              isActive
                                ? '-translate-y-0.5 border-[#EC256B]/55 shadow-lg shadow-rose-500/15'
                                : 'border-[#EC256B]/30 shadow-xs'
                            }`
                          : `hover:bg-white hover:border-amber-400/75 ${
                              isActive
                                ? '-translate-y-0.5 bg-white border-amber-400/75 shadow-lg shadow-amber-500/18'
                                : 's-bg-subtle s-border'
                            }`
                      }`}
                    >
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isLast ? 'text-[#EC256B]' : isActive ? 's-text-gold' : 's-text-primary'
                        }`}
                      />
                      <span
                        className={`text-sm leading-relaxed ${
                          isLast
                            ? 'font-semibold text-[#880E4F] underline decoration-[#EC256B]/65 decoration-2 underline-offset-4'
                            : 's-text-body'
                        }`}
                      >
                        {item}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Card 4: Not a Good Fit */}
          <div
            onMouseEnter={() => setPausedCard('notGoodFit')}
            onMouseLeave={() => setPausedCard(null)}
            className="lg:col-span-5 rounded-[28px] border s-border bg-gradient-to-b from-[#FAFBFD] to-white p-6 sm:p-8 shadow-xl shadow-slate-900/6 flex flex-col justify-between"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-3.5 pb-4 border-b s-border">
                <div className="p-[1.5px] rounded-2xl bg-gradient-to-br from-slate-300 to-rose-300/70 shadow-sm shrink-0">
                  <div className="w-11 h-11 rounded-[14.5px] bg-[#041A42] text-rose-300 flex items-center justify-center">
                    <XCircle className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <span className="text-[11px] font-display font-bold uppercase tracking-[0.14em] s-text-muted block">
                    Please Reconsider If You
                  </span>
                  <h3 className="font-serif font-bold text-2xl s-text-heading">
                    Not a Good Fit
                  </h3>
                </div>
              </div>

              <ul className="space-y-3">
                {ELIGIBILITY_DATA.notGoodFit.map((item, idx) => {
                  const isActive = activeNotGoodFit === idx;
                  return (
                    <li
                      key={item}
                      className={`flex items-start gap-3 p-3.5 rounded-2xl bg-white border transition-all duration-500 ease-out cursor-default hover:-translate-y-0.5 hover:border-rose-300/80 hover:shadow-lg hover:shadow-slate-900/12 ${
                        isActive
                          ? '-translate-y-0.5 border-rose-300/80 shadow-lg shadow-slate-900/12'
                          : 's-border shadow-xs'
                      }`}
                    >
                      <XCircle className="w-4 h-4 s-text-rose shrink-0 mt-1" />
                      <span className="text-sm s-text-body leading-relaxed">{item}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
