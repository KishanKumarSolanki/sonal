import {
  Activity,
  ArrowRight,
  Clock,
  Quote,
  Sparkles,
  Stethoscope,
  Users,
} from 'lucide-react';
import { CLINICAL_QUESTIONS } from '../data/programContent';
import Reveal from './Reveal';

function AbnormalFindingIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 8V6a2 2 0 0 1 2-2h3M15 4h3a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-3M9 20H6a2 2 0 0 1-2-2v-2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.5 12h3l1.8-3.4 2.6 6.8 2.1-4.2 1.3.8h4.2"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="18.5" cy="5.5" r="2.2" fill="#FDE68A" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

function MissedDetailIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.85" />
      <path
        d="M15.4 15.4 20 20"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M7.5 10.5c1.1-1.7 4.9-1.7 6 0-1.1 1.7-4.9 1.7-6 0Z"
        stroke="#93C5FD"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="10.5" cy="10.5" r="1.15" fill="currentColor" />
    </svg>
  );
}

function SecondOpinionIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="8" cy="8.5" r="2.7" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M3.5 18.5c0-2.5 2-4.2 4.5-4.2s4.5 1.7 4.5 4.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="16.2" cy="8.8" r="2.4" stroke="#FDE68A" strokeWidth="1.75" />
      <path
        d="M14.2 14.5c2.7.2 4.8 1.8 5.3 4"
        stroke="#FDE68A"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M11 4.8c1.2-.9 2.8-.9 4 0"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

const QUESTION_ICONS = {
  amber: {
    Icon: AbnormalFindingIcon,
    rimClass:
      'bg-gradient-to-br from-amber-200 via-orange-400 to-rose-400/60 shadow-lg shadow-amber-500/25',
    boxClass: 'bg-gradient-to-br from-[#FF9500] via-[#F57C00] to-[#D95800] text-white',
  },
  teal: {
    Icon: MissedDetailIcon,
    rimClass:
      'bg-gradient-to-br from-blue-300 via-blue-600/55 to-amber-300/60 shadow-lg shadow-blue-700/25',
    boxClass: 'bg-gradient-to-br from-[#0D56BA] to-[#062B66] text-white',
  },
  indigo: {
    Icon: SecondOpinionIcon,
    rimClass:
      'bg-gradient-to-br from-rose-300 via-rose-500/60 to-amber-300/60 shadow-lg shadow-rose-700/25',
    boxClass: 'bg-gradient-to-br from-[#C91868] to-[#7D0A48] text-white',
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
            Imagine <span className="text-[#EA6A00]">This...</span>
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
                  src="/images/imagine-ultrasound-review.jpeg"
                  alt="Dr. Sonal Gupta closely examining a fetal ultrasound scan on the diagnostic monitor"
                  className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-700"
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

            {/* Light-Luxury Pink Highlight Quote Card */}
            <div className="rounded-2xl bg-gradient-to-br from-[#FFF9FB] to-[#F4F8FD] p-5 sm:p-6 border border-[#EC256B]/30 shadow-lg shadow-slate-900/6 relative overflow-hidden">
              <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-[#EC256B] via-[#B8125E] to-[#0B4EA8]" />
              <div className="flex items-start gap-3.5 pl-2">
                <Quote className="w-5 h-5 text-[#EC256B] shrink-0 mt-0.5" />
                <p className="font-medium text-sm sm:text-base s-text-heading leading-relaxed">
                  You recall what you learned during your previous training, but you're{' '}
                  <span className="font-semibold text-[#880E4F] bg-[#EC256B]/10 px-1 py-0.5 rounded underline decoration-[#EC256B] decoration-2 underline-offset-4">
                    still not completely sure about your interpretation
                  </span>
                  .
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
                <span className="italic text-[#EA6A00]">questions:</span>
              </h3>
              <span className="w-1.5 h-1.5 rounded-full bg-[#F58B0B] shrink-0" />
              <div className="h-px w-10 sm:w-16 bg-gradient-to-l from-transparent to-amber-500/70" />
            </div>
            <div className="w-20 h-1 rounded-full bg-gradient-to-r from-[#0B4EA8] via-[#B8125E] to-[#F58B0B] mx-auto" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-6">
            {CLINICAL_QUESTIONS.map((item, idx) => {
              const { Icon, rimClass, boxClass } = QUESTION_ICONS[item.accent];
              const isThird = idx === 2;
              return (
                <div
                  key={item.id}
                  className={`luxury-card group rounded-2xl p-5 sm:p-7 relative overflow-hidden text-center flex flex-col items-center justify-center ${
                    isThird ? 'col-span-2 md:col-span-1' : ''
                  }`}
                >
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-600/40 via-rose-500/45 to-amber-500/45" />
                  <span className="absolute top-3 right-3.5 sm:top-4 sm:right-5 font-serif font-bold text-xs sm:text-sm tracking-widest s-text-muted/55">
                    0{idx + 1}
                  </span>
                  <div
                    className={`p-[1.5px] rounded-2xl ${rimClass} mx-auto mb-4 transition-all duration-300 group-hover:scale-105 group-hover:-translate-y-0.5`}
                  >
                    <div
                      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-[14.5px] ${boxClass} flex items-center justify-center relative overflow-hidden`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-b from-white/25 via-transparent to-transparent pointer-events-none" />
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7 relative z-10" />
                    </div>
                  </div>
                  <p className="font-display font-bold text-sm sm:text-lg s-text-heading leading-snug text-center">
                    {item.question}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Continuation Narrative Card — Concise 2-Beat Editorial Showcase With 2 Custom Images */}
        <Reveal>
          <div className="rounded-[30px] p-[1.5px] bg-gradient-to-br from-blue-600/45 via-rose-500/35 to-amber-400/60 shadow-2xl shadow-slate-900/10">
            <div className="rounded-[28.5px] bg-gradient-to-br from-white via-[#FCFDFE] to-[#F5F8FD] p-6 sm:p-10 lg:p-12 relative overflow-hidden">
              {/* Soft Ambient Light Glows */}
              <div className="absolute -top-20 right-[-5%] w-72 h-72 rounded-full bg-rose-500/7 blur-3xl pointer-events-none" />
              <div className="absolute -bottom-20 left-[-5%] w-72 h-72 rounded-full bg-amber-400/9 blur-3xl pointer-events-none" />

              <div className="relative z-10 space-y-10">
                {/* Concise Section Heading */}
                <div className="text-center max-w-2xl mx-auto space-y-3">
                  <h3 className="font-serif font-bold s-text-heading text-2xl sm:text-3xl lg:text-[34px] leading-snug">
                    And this isn't necessarily a{' '}
                    <span className="text-[#EA6A00]">one-time situation.</span>
                  </h3>
                  <div className="w-16 h-1 rounded-full bg-gradient-to-r from-[#0B4EA8] via-[#EC256B] to-[#F5820D] mx-auto" />
                </div>

                {/* Row 1: Concise Case-Review Gap + Custom Image 1 */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                  <div className="lg:col-span-6 rounded-2xl s-bg-subtle border s-border p-6 sm:p-7 space-y-3 shadow-xs">
                    <div className="flex items-center gap-2 text-[11px] font-display font-bold uppercase tracking-[0.14em] s-text-primary">
                      <Users className="w-3.5 h-3.5" />
                      <span>The Case-Review Gap</span>
                    </div>
                    <p className="font-serif font-semibold text-lg sm:text-xl s-text-heading leading-snug">
                      When findings feel uncertain, you want to{' '}
                      <span className="text-[#880E4F] bg-[#EC256B]/10 px-1 py-0.5 rounded underline decoration-[#EC256B] decoration-2 underline-offset-4">
                        make the right call
                      </span>
                      .
                    </p>
                    <p className="text-sm sm:text-base s-text-body leading-relaxed">
                      As your practice grows, new findings require deeper clarity—yet you often{' '}
                      <span className="font-semibold text-[#880E4F] bg-[#EC256B]/10 px-1 rounded">
                        don't have an experienced mentor
                      </span>{' '}
                      to discuss complex cases with.
                    </p>
                  </div>

                  <div className="lg:col-span-6">
                    <div className="rounded-[24px] p-[1.5px] bg-gradient-to-br from-blue-600/50 via-rose-500/35 to-amber-400/60 shadow-xl shadow-slate-900/10">
                      <div className="rounded-[22.5px] overflow-hidden bg-slate-950 aspect-[4/3] relative group">
                        <img
                          src="/images/gap-isolated-review.jpg"
                          alt="Radiologist carefully evaluating an unusual fetal ultrasound scan alone"
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#031330]/85 via-[#031330]/15 to-transparent" />
                        <div className="absolute bottom-3 left-3 right-3 px-3.5 py-2.5 rounded-xl bg-[#031330]/75 backdrop-blur-xl border border-white/20 text-white text-xs flex items-center gap-2 shadow-lg">
                          <Users className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                          <span>Complex findings need experienced clinical clarity</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Row 2: Custom Image 2 + Concise Practice Balance & Solution */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                  <div className="lg:col-span-6 order-2 lg:order-1">
                    <div className="rounded-[24px] p-[1.5px] bg-gradient-to-br from-amber-400/60 via-rose-500/35 to-blue-600/50 shadow-xl shadow-slate-900/10">
                      <div className="rounded-[22.5px] overflow-hidden bg-slate-950 aspect-[4/3] relative group">
                        <img
                          src="/images/busy-practice-balance.jpg"
                          alt="Doctor studying fetal ultrasound cases flexibly around clinic and family life"
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#031330]/85 via-[#031330]/15 to-transparent" />
                        <div className="absolute bottom-3 left-3 right-3 px-3.5 py-2.5 rounded-xl bg-[#031330]/75 backdrop-blur-xl border border-white/20 text-white text-xs flex items-center gap-2 shadow-lg">
                          <Clock className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                          <span>Flexible learning around clinic &amp; family commitments</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-6 order-1 lg:order-2 rounded-2xl bg-gradient-to-br from-[#FFF9FB] to-[#EFF6FF] border border-[#EC256B]/25 p-6 sm:p-7 space-y-3 shadow-md relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#0B4EA8] via-[#EC256B] to-[#F5820D]" />
                    <div className="flex items-center gap-2 text-[11px] font-display font-bold uppercase tracking-[0.14em] text-[#B8125E]">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Flexible &amp; Structured Solution</span>
                    </div>
                    <p className="font-serif font-semibold text-lg sm:text-xl s-text-heading leading-snug">
                      You don't have to{' '}
                      <span className="text-[#880E4F] bg-[#EC256B]/10 px-1 py-0.5 rounded underline decoration-[#EC256B] decoration-2 underline-offset-4">
                        put your learning on hold
                      </span>
                      .
                    </p>
                    <p className="text-sm sm:text-base s-text-body leading-relaxed">
                      Between a busy practice and family life, you need a flexible program to learn on your schedule—with{' '}
                      <span className="font-semibold text-[#880E4F] bg-[#EC256B]/10 px-1 rounded">
                        interactive case discussions and direct mentor guidance
                      </span>
                      .
                    </p>
                  </div>
                </div>

                {/* Mid-Page Shimmer CTA Button */}
                <div className="pt-6 border-t s-border text-center">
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
          </div>
        </Reveal>
      </div>
    </section>
  );
}
