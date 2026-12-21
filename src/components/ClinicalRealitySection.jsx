import {
  Activity,
  ArrowRight,
  Clock,
  MessagesSquare,
  Microscope,
  Quote,
  ShieldAlert,
  Sparkles,
  Stethoscope,
  Users,
} from 'lucide-react';
import { CLINICAL_QUESTIONS } from '../data/programContent';
import Reveal from './Reveal';

const QUESTION_ICONS = {
  amber: {
    Icon: ShieldAlert,
    boxClass: 'bg-gradient-to-br from-amber-500/20 to-orange-400/10 text-amber-600 ring-1 ring-amber-400/40 shadow-xs',
  },
  teal: {
    Icon: Microscope,
    boxClass: 'bg-gradient-to-br from-blue-600/15 to-blue-500/10 s-text-primary ring-1 ring-blue-600/30 shadow-xs',
  },
  indigo: {
    Icon: MessagesSquare,
    boxClass: 'bg-gradient-to-br from-rose-600/15 to-pink-500/10 s-text-rose ring-1 ring-rose-500/30 shadow-xs',
  },
};

export default function ClinicalRealitySection({ onOpenEnroll }) {
  return (
    <section
      id="the-reality"
      className="s-bg-section py-16 sm:py-24 border-b s-border relative overflow-hidden"
    >
      {/* Subtle Ambient Corner Glows */}
      <div className="absolute -top-28 right-[-8%] w-80 h-80 rounded-full bg-blue-600/6 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -left-24 w-80 h-80 rounded-full bg-amber-400/8 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <Reveal className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-4">
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-10 bg-gradient-to-r from-transparent to-blue-600/50" />
            <span className="s-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-display font-bold uppercase tracking-wider">
              <Stethoscope className="w-3.5 h-3.5" />
              Daily Clinical Reality
            </span>
            <div className="h-px w-10 bg-gradient-to-l from-transparent to-amber-500/60" />
          </div>

          <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl s-text-heading tracking-tight">
            Imagine This...
          </h2>
          <div className="w-20 h-1 rounded-full bg-gradient-to-r from-[#0B4EA8] via-[#B8125E] to-[#F58B0B] mx-auto" />
        </Reveal>

        {/* Top Split: Metallic-Rim Ultrasound Showcase + Editorial Clinical Beats */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-14">
          {/* Left Framed Ultrasound Visual */}
          <div className="lg:col-span-5">
            <div className="rounded-[28px] p-[1.5px] bg-gradient-to-br from-blue-600/55 via-rose-500/35 to-amber-400/60 shadow-2xl shadow-slate-900/12">
              <div className="rounded-[26.5px] overflow-hidden bg-slate-950 aspect-[4/3] relative group">
                <img
                  src="/images/hero-ultrasound.jpg"
                  alt="A fetal ultrasound scan being reviewed on a diagnostic monitor"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#031330]/85 via-[#031330]/15 to-transparent" />

                <div className="absolute bottom-3 left-3 right-3 px-4 py-2.5 rounded-2xl bg-[#031330]/75 backdrop-blur-xl border border-white/20 text-white text-xs flex items-center gap-2.5 shadow-lg">
                  <Activity className="w-4 h-4 text-amber-300 shrink-0" />
                  <span className="font-medium leading-snug">
                    Real-world diagnostic moments in routine obstetric scanning
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Paced Clinical Narrative */}
          <div className="lg:col-span-7 space-y-5">
            <p className="font-serif font-bold s-text-heading text-2xl sm:text-[28px] leading-snug">
              You're examining a pregnant lady.
            </p>

            {/* Editorial Stepped Clinical Beats */}
            <div className="border-l-2 border-blue-600/30 pl-5 space-y-3 text-base sm:text-lg s-text-body leading-relaxed">
              <p className="relative">
                <span className="absolute -left-[25px] top-2.5 w-2 h-2 rounded-full bg-[#0B4EA8] ring-4 ring-white" />
                Everything seems normal until you notice something unusual.
              </p>
              <p className="relative">
                <span className="absolute -left-[25px] top-2.5 w-2 h-2 rounded-full bg-[#B8125E] ring-4 ring-white" />
                You look at the findings again.
              </p>
              <p className="relative">
                <span className="absolute -left-[25px] top-2.5 w-2 h-2 rounded-full bg-[#F58B0B] ring-4 ring-white" />
                You try to understand what you're seeing.
              </p>
            </div>

            {/* Light-Luxury Warm Ivory & Saffron Highlight Quote Card */}
            <div className="rounded-2xl bg-gradient-to-br from-[#FFFDF7] to-[#F4F8FD] p-5 sm:p-6 border border-amber-400/45 shadow-lg shadow-slate-900/6 relative overflow-hidden">
              <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-[#0B4EA8] via-[#B8125E] to-[#F58B0B]" />
              <div className="flex items-start gap-3.5 pl-2">
                <Quote className="w-5 h-5 s-text-gold shrink-0 mt-0.5" />
                <p className="font-medium text-sm sm:text-base s-text-heading leading-relaxed">
                  You recall what you learned during your previous training, but you're still not completely sure about your interpretation.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Highlighted 3-Question Clinical Doubt Cards */}
        <Reveal className="my-14 sm:my-16">
          <div className="text-center space-y-3 mb-9">
            <div className="flex items-center justify-center gap-3 sm:gap-4">
              <div className="h-px w-10 sm:w-16 bg-gradient-to-r from-transparent to-blue-600/65" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#0B4EA8] shrink-0" />
              <h3 className="font-serif font-bold text-2xl sm:text-3xl lg:text-[38px] s-text-heading tracking-tight leading-tight">
                Now you have{' '}
                <span className="italic s-text-rose">questions:</span>
              </h3>
              <span className="w-1.5 h-1.5 rounded-full bg-[#F58B0B] shrink-0" />
              <div className="h-px w-10 sm:w-16 bg-gradient-to-l from-transparent to-amber-500/70" />
            </div>
            <div className="w-20 h-1 rounded-full bg-gradient-to-r from-[#0B4EA8] via-[#B8125E] to-[#F58B0B] mx-auto" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-6">
            {CLINICAL_QUESTIONS.map((item, idx) => {
              const { Icon, boxClass } = QUESTION_ICONS[item.accent];
              const isThird = idx === 2;
              return (
                <div
                  key={item.id}
                  className={`luxury-card rounded-2xl p-4 sm:p-7 relative overflow-hidden text-center flex flex-col items-center justify-center ${
                    isThird ? 'col-span-2 md:col-span-1' : ''
                  }`}
                >
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-600/40 via-rose-500/45 to-amber-500/45" />
                  <span className="absolute top-3 right-3.5 sm:top-4 sm:right-5 font-serif font-bold text-xs sm:text-sm tracking-widest s-text-muted/55">
                    0{idx + 1}
                  </span>
                  <div
                    className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl ${boxClass} flex items-center justify-center mx-auto mb-3.5 sm:mb-4`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <p className="font-display font-bold text-sm sm:text-lg s-text-heading leading-snug text-center">
                    {item.question}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Continuation Narrative Card — Light Pearl & Logo-Spectrum Editorial Showcase */}
        <Reveal>
          <div className="rounded-[30px] p-[1.5px] bg-gradient-to-br from-blue-600/45 via-rose-500/35 to-amber-400/60 shadow-2xl shadow-slate-900/10">
            <div className="rounded-[28.5px] bg-gradient-to-br from-white via-[#FCFDFE] to-[#F5F8FD] p-6 sm:p-10 lg:p-12 relative overflow-hidden">
              {/* Soft Ambient Light Glows */}
              <div className="absolute -top-20 right-[-5%] w-72 h-72 rounded-full bg-rose-500/7 blur-3xl pointer-events-none" />
              <div className="absolute -bottom-20 left-[-5%] w-72 h-72 rounded-full bg-amber-400/9 blur-3xl pointer-events-none" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-11 items-center">
                {/* Left Narrative Column — Structured Light Story Panels */}
                <div className="lg:col-span-7 space-y-5">
                  <h3 className="font-serif font-bold s-text-heading text-2xl sm:text-[28px] leading-snug">
                    And this isn't necessarily a one-time situation.
                  </h3>

                  {/* Beat 1: Clinical Isolation */}
                  <div className="rounded-2xl s-bg-subtle border s-border p-5 sm:p-6 space-y-3 shadow-xs">
                    <div className="flex items-center gap-2 text-[11px] font-display font-bold uppercase tracking-[0.14em] s-text-primary">
                      <Users className="w-3.5 h-3.5" />
                      <span>The Case-Review Gap</span>
                    </div>
                    <p className="text-sm sm:text-base s-text-body leading-relaxed">
                      As you continue your practice, you'll encounter different cases, new findings, and situations that require deeper knowledge.
                    </p>
                    <p className="text-sm sm:text-base s-text-body leading-relaxed">
                      You want to make the right decision and give the patient the right guidance.
                    </p>
                    <p className="text-sm sm:text-base font-semibold s-text-heading leading-relaxed">
                      But sometimes, you don't have an experienced person to discuss the case with.
                    </p>
                  </div>

                  {/* Beat 2: Practice & Time Balance */}
                  <div className="rounded-2xl s-bg-subtle border s-border p-5 sm:p-6 space-y-3 shadow-xs">
                    <div className="flex items-center gap-2 text-[11px] font-display font-bold uppercase tracking-[0.14em] s-text-rose">
                      <Clock className="w-3.5 h-3.5" />
                      <span>The Busy Practice Reality</span>
                    </div>
                    <p className="text-sm sm:text-base s-text-body leading-relaxed">
                      And this isn't the only challenge you face.
                    </p>
                    <p className="text-sm sm:text-base s-text-body leading-relaxed">
                      You also want to improve your knowledge, understand complex cases, and keep up with new developments in fetal medicine.
                    </p>
                    <p className="text-sm sm:text-base s-text-body leading-relaxed">
                      But with a busy practice and family responsibilities, finding a learning schedule that works for you isn't always easy.
                    </p>
                  </div>

                  {/* Beat 3: Pivotal Turning Point */}
                  <div className="border-l-2 border-[#F58B0B] pl-4 sm:pl-5 space-y-2 py-1">
                    <p className="font-serif font-bold s-text-primary text-lg sm:text-xl leading-snug">
                      But that doesn't mean you have to put your learning on hold.
                    </p>
                    <p className="text-sm sm:text-base s-text-body leading-relaxed">
                      You need a structured way to keep improving your knowledge while continuing your regular practice.
                    </p>
                  </div>
                </div>

                {/* Right Visual & Warm Ivory Solution Spotlight */}
                <div className="lg:col-span-5 space-y-5">
                  <div className="rounded-[24px] p-[1.5px] bg-gradient-to-br from-blue-600/50 via-rose-500/35 to-amber-400/60 shadow-xl shadow-slate-900/10">
                    <div className="rounded-[22.5px] overflow-hidden bg-slate-950 aspect-[4/3] relative group">
                      <img
                        src="/images/case-discussion-mentorship.jpg"
                        alt="Senior mentor and colleague reviewing complex fetal ultrasound scans together"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#031330]/85 via-[#031330]/15 to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3 px-3.5 py-2.5 rounded-xl bg-[#031330]/75 backdrop-blur-xl border border-white/20 text-white text-xs flex items-center gap-2 shadow-lg">
                        <Users className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                        <span>Peer &amp; mentor case review when findings feel uncertain</span>
                      </div>
                    </div>
                  </div>

                  {/* Warm Ivory & Logo-Spectrum Solution Callout */}
                  <div className="rounded-2xl bg-gradient-to-br from-[#FFFDF7] to-[#EFF6FF] border border-amber-400/50 p-5 sm:p-6 text-sm sm:text-base leading-relaxed shadow-md space-y-2.5 relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#0B4EA8] via-[#B8125E] to-[#F58B0B]" />
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-display font-bold uppercase tracking-[0.14em] s-text-gold">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>The Structured Solution</span>
                    </div>
                    <p className="font-medium s-text-heading">
                      A program that gives you the flexibility to learn when you have time, along with opportunities to interact, discuss cases, and get guidance from someone experienced.
                    </p>
                  </div>
                </div>
              </div>

              {/* Mid-Page Shimmer CTA Button */}
              <div className="relative z-10 pt-8 mt-9 border-t s-border text-center">
                <button
                  type="button"
                  onClick={onOpenEnroll}
                  className="s-btn-primary hero-shimmer-btn group w-full sm:w-auto inline-flex items-center justify-center gap-3 font-display font-bold text-sm sm:text-base lg:text-lg px-8 py-4 rounded-2xl transition-all duration-300 cursor-pointer"
                >
                  <span>Get the Guidance You Need to Handle Challenging Cases</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform shrink-0" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
