import { Clock, Film, GraduationCap, MessageSquare, PenLine, UserCheck } from 'lucide-react';
import { PROGRAM_PILLARS } from '../data/programContent';
import Reveal from './Reveal';

const PILLAR_ICONS = {
  film: Film,
  messages: MessageSquare,
  userCheck: UserCheck,
  clock: Clock,
};

export default function ProgramSection() {
  return (
    <section id="the-program" className="s-bg-page py-16 sm:py-24 border-b s-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Program Headline & Editable Placeholder Slot */}
        <Reveal className="max-w-4xl mx-auto text-center space-y-6 mb-14">
          <span className="s-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-display font-bold uppercase tracking-wider">
            <GraduationCap className="w-4 h-4" />
            Structured Clinical Mentorship
          </span>

          <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl s-text-heading leading-tight">
            That's Why I Created the{' '}
            <span className="s-text-primary underline decoration-amber-400/70 decoration-2 underline-offset-4">
              [PROGRAM NAME]
            </span>
            .
          </h2>

          {/* Styled Editable Placeholder Box */}
          <div className="placeholder-editor-box rounded-3xl p-6 sm:p-8 text-left shadow-md relative overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-wider s-text-gold">
                <PenLine className="w-3.5 h-3.5" />
                Program Introduction Section
              </span>
              <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-700 font-medium">
                Editable Content Slot
              </span>
            </div>
            <p className="font-display font-semibold text-base sm:text-lg s-text-heading">
              [ADD PROGRAM INTRODUCTION HERE]
            </p>
            <p className="text-xs sm:text-sm s-text-muted mt-2">
              Replace this block with your overview of the mentorship structure, clinical focus areas, and learning outcomes for practicing doctors.
            </p>
          </div>
        </Reveal>

        {/* Sub-heading + 4-Pillar Grid + Diagnostic Image */}
        <Reveal className="space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="font-serif font-bold text-2xl sm:text-3xl lg:text-4xl s-text-heading">
              Here's What You'll Get Inside the Program
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* 4-Pillar Clinical Mentorship Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {PROGRAM_PILLARS.map((pillar) => {
                const Icon = PILLAR_ICONS[pillar.iconName];
                return (
                  <div key={pillar.id} className="luxury-card rounded-2xl p-6">
                    <div
                      className={`w-11 h-11 rounded-xl ${pillar.accentClass} flex items-center justify-center mb-4`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="font-display font-bold text-base sm:text-lg s-text-heading mb-2">
                      {pillar.title}
                    </h4>
                    <p className="text-sm s-text-muted leading-relaxed">{pillar.description}</p>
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
                    alt="Medical Ultrasound Equipment & Diagnostic Suite"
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
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
