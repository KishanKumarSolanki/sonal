import {
  CalendarClock,
  GraduationCap,
  MessagesSquare,
  MonitorPlay,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import { PROGRAM_PILLARS } from '../data/programContent';
import Reveal from './Reveal';

const PILLAR_ICONS = {
  film: MonitorPlay,
  messages: MessagesSquare,
  userCheck: Stethoscope,
  clock: CalendarClock,
};

export default function ProgramSection() {
  return (
    <section id="the-program" className="s-bg-section py-16 sm:py-24 border-b s-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Program Introduction Editorial Split */}
        <Reveal className="mb-16 space-y-8">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <span className="s-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-display font-bold uppercase tracking-wider">
              <GraduationCap className="w-4 h-4" />
              Structured Clinical Mentorship
            </span>

            <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl s-text-heading leading-tight">
              That's Why I Created the{' '}
              <span className="text-[#EA6A00] underline decoration-[#EC256B]/70 decoration-2 underline-offset-4">
                Advanced Mentorship in Maternal and Fetal Medicine
              </span>
              .
            </h2>
          </div>

          <div className="rounded-3xl border s-border s-bg-card shadow-xl shadow-slate-900/5 overflow-hidden relative">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0B4EA8] via-[#B8125E] to-[#F58B0B]" />
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 relative min-h-[240px] bg-slate-900 group overflow-hidden">
                <img
                  src="/images/clinical-study-desk.jpg"
                  alt="Quiet executive study desk prepared for online ultrasound case learning"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 text-white">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-amber-300 block">
                    Self-Paced &amp; Interactive
                  </span>
                  <span className="font-display font-semibold text-xs sm:text-sm">
                    Study around your clinic &amp; family schedule
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center text-left bg-white">
                <div className="rounded-2xl bg-white border s-border p-6 sm:p-7 relative overflow-hidden shadow-xs">
                  <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-[#0B4EA8] via-[#B8125E] to-[#F58B0B]" />
                  <div className="pl-3 space-y-2.5">
                    <div className="flex items-center gap-2 text-[11px] font-display font-bold uppercase tracking-[0.14em] s-text-gold">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Program Introduction</span>
                    </div>
                    <p className="font-serif font-semibold text-lg sm:text-xl s-text-heading leading-relaxed">
                      [ADD PROGRAM INTRODUCTION HERE]
                    </p>
                    <p className="text-xs sm:text-sm s-text-muted leading-relaxed">
                      Replace this block with your overview of the mentorship structure, clinical focus areas, and learning outcomes for practicing doctors.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Sub-heading + 4-Pillar Grid + Diagnostic Image */}
        <Reveal className="space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="font-serif font-bold text-2xl sm:text-3xl lg:text-4xl s-text-heading">
              Here's What You'll Get{' '}
              <span className="text-[#EA6A00]">Inside the Program</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* 4-Pillar Clinical Mentorship Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {PROGRAM_PILLARS.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[pillar.iconName];
                return (
                  <div key={pillar.id} className="luxury-card rounded-2xl p-6 relative overflow-hidden group">
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-600/40 via-rose-500/45 to-amber-500/45" />

                    {/* Oversized Full-Card Watermark Numeral */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 right-3 flex items-center justify-end font-serif font-bold text-[125px] sm:text-[150px] leading-none tracking-tighter s-text-heading opacity-[0.06] group-hover:opacity-[0.10] transition-opacity duration-300 select-none"
                    >
                      0{idx + 1}
                    </span>

                    <div className="relative z-10">
                      <div className="mb-5 inline-flex">
                        <div className={`p-[1.5px] rounded-2xl ${pillar.rimClass} transition-transform duration-300 group-hover:scale-105`}>
                          <div
                            className={`w-12 h-12 rounded-[14.5px] ${pillar.accentClass} flex items-center justify-center relative overflow-hidden`}
                          >
                            <div className="absolute inset-0 bg-gradient-to-b from-white/25 via-transparent to-transparent pointer-events-none" />
                            <Icon className="w-5 h-5 relative z-10" strokeWidth={1.9} />
                          </div>
                        </div>
                      </div>
                      <h4 className="font-display font-bold text-base sm:text-lg s-text-heading mb-2">
                        {pillar.title}
                      </h4>
                      <p className="text-sm s-text-muted leading-relaxed">{pillar.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Supporting Diagnostic Imaging Visual */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden border s-border shadow-2xl shadow-slate-900/10 s-bg-card p-3 group">
                <div className="rounded-2xl overflow-hidden aspect-[4/3] relative bg-slate-900 ring-1 ring-black/5">
                  <img
                    src="/images/diagnostic-suite.jpg"
                    alt="A calm, modern ultrasound consultation suite"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />
                  <div className="absolute bottom-3.5 left-4 right-4 text-white">
                    <span className="text-[11px] uppercase tracking-wider font-bold text-amber-300 block">
                      Clinical Mastery
                    </span>
                    <span className="font-display font-bold text-sm">
                      Built for Practical Diagnostic Accuracy
                    </span>
                  </div>
                  <div className="absolute bottom-4 right-4 w-[35%] rounded-2xl border border-white/75 bg-white p-1.5 shadow-2xl sm:bottom-5 sm:right-5 sm:w-[37%]">
                    <div className="aspect-[4/3] overflow-hidden rounded-xl">
                      <img
                        src="/images/fetal-echo-monitor.jpg"
                        alt="High-definition fetal echocardiography Doppler screen"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
