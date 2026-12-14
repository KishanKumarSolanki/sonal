import { Activity, HelpCircle, ScanSearch, Stethoscope, Users } from 'lucide-react';
import { CLINICAL_QUESTIONS } from '../data/programContent';
import Reveal from './Reveal';

const QUESTION_ICONS = {
  amber: {
    Icon: HelpCircle,
    boxClass: 'bg-amber-500/15 text-amber-600',
  },
  teal: {
    Icon: ScanSearch,
    boxClass: 'bg-teal-500/15 s-text-primary',
  },
  indigo: {
    Icon: Users,
    boxClass: 'bg-indigo-500/15 text-indigo-600',
  },
};

export default function ClinicalRealitySection({ onOpenEnroll }) {
  return (
    <section id="the-reality" className="s-bg-section py-16 sm:py-24 border-b s-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="s-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-display font-bold uppercase tracking-wider mb-4">
            <Stethoscope className="w-3.5 h-3.5" />
            Daily Clinical Reality
          </span>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl s-text-heading">
            Imagine This...
          </h2>
        </Reveal>

        {/* Top Split: Ultrasound Consultation Image + Opening Scenario */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-12">
          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border s-border shadow-xl bg-slate-900 aspect-[4/3] relative group">
              <img
                src="/images/clinical-scan-review.jpg"
                alt="Sonologist reviewing a fetal ultrasound scan"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 px-4 py-2.5 rounded-2xl bg-slate-950/85 backdrop-blur-md border border-white/15 text-white text-xs flex items-center gap-2.5">
                <Activity className="w-4 h-4 text-teal-400 shrink-0" />
                <span>Real-world diagnostic moments in routine obstetric scanning</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4 text-base sm:text-lg s-text-body leading-relaxed">
            <p className="font-semibold s-text-heading text-xl sm:text-2xl font-serif">
              You're examining a pregnant lady.
            </p>
            <p>Everything seems normal until you notice something unusual.</p>
            <p>You look at the findings again.</p>
            <p>You try to understand what you're seeing.</p>
            <p className="p-5 rounded-2xl s-bg-subtle border-l-4 border-teal-600 font-medium s-text-heading shadow-xs">
              You recall what you learned during your previous training, but you're still not completely sure about your interpretation.
            </p>
          </div>
        </Reveal>

        {/* Highlighted 3-Question Clinical Doubt Cards */}
        <Reveal className="my-12 sm:my-16">
          <p className="text-center font-display font-bold text-lg sm:text-xl s-text-heading mb-7">
            Now you have questions:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {CLINICAL_QUESTIONS.map((item, idx) => {
              const { Icon, boxClass } = QUESTION_ICONS[item.accent];
              return (
                <div key={item.id} className="luxury-card rounded-2xl p-6 sm:p-7 relative overflow-hidden">
                  <div className="flex items-center justify-between mb-5">
                    <div className={`w-11 h-11 rounded-xl ${boxClass} flex items-center justify-center`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-display font-bold text-xs tracking-widest s-text-muted/60">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="font-display font-bold text-base sm:text-lg s-text-heading leading-snug">
                    {item.question}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Continuation Narrative Card */}
        <Reveal className="rounded-3xl s-bg-subtle border s-border p-6 sm:p-10 lg:p-14 space-y-5 text-base sm:text-lg s-text-body leading-relaxed shadow-lg shadow-slate-900/5 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-400/50 to-transparent" />
          <p className="font-semibold s-text-heading text-lg sm:text-xl">
            And this isn't necessarily a one-time situation.
          </p>
          <p>
            As you continue your practice, you'll encounter different cases, new findings, and situations that require deeper knowledge.
          </p>
          <p>You want to make the right decision and give the patient the right guidance.</p>
          <p className="font-medium s-text-heading">
            But sometimes, you don't have an experienced person to discuss the case with.
          </p>
          <p>And this isn't the only challenge you face.</p>
          <p>
            You also want to improve your knowledge, understand complex cases, and keep up with new developments in fetal medicine.
          </p>
          <p>
            But with a busy practice and family responsibilities, finding a learning schedule that works for you isn't always easy.
          </p>
          <p className="font-semibold s-text-primary text-lg sm:text-xl">
            But that doesn't mean you have to put your learning on hold.
          </p>
          <p>
            You need a structured way to keep improving your knowledge while continuing your regular practice.
          </p>
          <p className="p-5 sm:p-6 rounded-2xl s-bg-card border s-border font-medium s-text-heading shadow-sm">
            A program that gives you the flexibility to learn when you have time, along with opportunities to interact, discuss cases, and get guidance from someone experienced.
          </p>

          {/* Mid-Page CTA Button */}
          <div className="pt-4 text-center">
            <button
              type="button"
              onClick={onOpenEnroll}
              className="s-btn-primary w-full sm:w-auto inline-flex items-center justify-center gap-3 font-display font-bold text-sm sm:text-base lg:text-lg px-8 py-4 rounded-2xl transition-all duration-300 cursor-pointer"
            >
              <span>&laquo; Get the Guidance You Need to Handle Challenging Cases &raquo;</span>
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
