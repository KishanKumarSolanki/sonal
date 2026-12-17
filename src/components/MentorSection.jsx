import { useState } from 'react';
import { Award, Clock, FileCheck2, MessageSquare, Sparkles, Stethoscope } from 'lucide-react';
import Reveal from './Reveal';

const MENTOR_HIGHLIGHTS = [
  {
    title: 'Structured Protocols',
    subtitle: 'Systematic scanning',
    Icon: FileCheck2,
  },
  {
    title: 'Real-Case Discussions',
    subtitle: 'Diagnostic clarity',
    Icon: MessageSquare,
  },
  {
    title: 'Practice-Friendly Pace',
    subtitle: 'Built for busy clinicians',
    Icon: Clock,
  },
];

export default function MentorSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="mentor"
      className="s-bg-section py-16 sm:py-24 border-b s-border relative overflow-hidden"
    >
      {/* Subtle Ambient Corner Glows */}
      <div className="absolute -top-28 left-[-6%] w-80 h-80 rounded-full bg-amber-400/8 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-28 right-[-6%] w-80 h-80 rounded-full bg-teal-500/8 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal>
          {/* Outer Luxury Gold & Teal Hairline Frame */}
          <div className="relative rounded-[30px] p-[1.5px] bg-gradient-to-br from-amber-300/60 via-slate-200/80 to-teal-500/45 shadow-2xl shadow-slate-900/10">
            <div className="rounded-[28.5px] s-bg-card overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                {/* Left Portrait Column With Luxury Glass Nameplate */}
                <div className="lg:col-span-5 s-bg-dark-elevated relative min-h-[430px] lg:min-h-[500px] flex flex-col justify-between p-6 text-white group overflow-hidden">
                  {!imgError ? (
                    <img
                      src="/images/dr-sonal-gupta.jpg"
                      alt="Dr. Sonal Gupta - Fetal Medicine Specialist & Mentor"
                      className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
                      onError={() => setImgError(true)}
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 p-6 text-center">
                      <div className="w-24 h-24 rounded-full border-2 border-amber-400/60 flex items-center justify-center font-serif font-bold text-3xl text-amber-300 mb-3">
                        SG
                      </div>
                      <span className="font-display font-bold text-white">Dr. Sonal Gupta</span>
                    </div>
                  )}

                  {/* Cinematic Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-950/20 to-slate-950/30 pointer-events-none" />

                  {/* Top Monogram & Faculty Tag */}
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/55 border border-amber-300/35 text-amber-200 text-[10px] font-display font-bold uppercase tracking-[0.16em] backdrop-blur-md">
                      <Award className="w-3.5 h-3.5 text-amber-300" />
                      Lead Faculty &amp; Mentor
                    </span>
                    <span className="w-9 h-9 rounded-full bg-slate-950/60 border border-amber-300/45 flex items-center justify-center font-serif font-bold text-xs text-amber-200 backdrop-blur-md">
                      SG
                    </span>
                  </div>

                  {/* Bottom Frosted Liquid Glass Nameplate */}
                  <div className="relative z-10 rounded-2xl bg-slate-950/65 border border-white/15 p-4 backdrop-blur-xl shadow-xl">
                    <h3 className="font-serif font-bold text-2xl sm:text-[26px] text-white leading-tight">
                      Dr. Sonal Gupta
                    </h3>
                    <p className="text-xs sm:text-sm text-amber-200/90 font-medium mt-1">
                      Fetal Medicine Specialist &amp; Clinical Educator
                    </p>
                  </div>
                </div>

                {/* Right Editorial Bio Column */}
                <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-6">
                  {/* Editorial Eyebrow + Divider */}
                  <div className="flex items-center gap-3">
                    <span className="s-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-display font-bold uppercase tracking-wider shrink-0">
                      <Stethoscope className="w-3.5 h-3.5" />
                      Meet Your Mentor
                    </span>
                    <div className="h-px flex-1 bg-gradient-to-r from-amber-400/50 to-transparent" />
                  </div>

                  {/* Editorial Serif Heading With Gold Accent Rule */}
                  <div className="space-y-2.5">
                    <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-[42px] s-text-heading leading-tight">
                      Who Am I?
                    </h2>
                    <div className="w-16 h-1 rounded-full bg-gradient-to-r from-amber-400 to-teal-500" />
                  </div>

                  {/* Refined Editorial Bio Card */}
                  <div className="rounded-2xl s-bg-subtle border s-border p-6 sm:p-7 relative overflow-hidden shadow-xs">
                    <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-amber-400 via-amber-500/80 to-teal-500" />
                    <div className="pl-3 space-y-2.5">
                      <div className="flex items-center gap-2 text-[11px] font-display font-bold uppercase tracking-[0.14em] s-text-gold">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Clinical Background &amp; Mentorship Philosophy</span>
                      </div>
                      <p className="font-serif font-semibold text-lg sm:text-xl s-text-heading leading-relaxed">
                        [ADD DR. SONAL GUPTA'S INTRODUCTION HERE]
                      </p>
                      <p className="text-xs sm:text-sm s-text-muted leading-relaxed">
                        Add Dr. Sonal Gupta's clinical qualifications, fetal medicine experience, teaching philosophy, and credentials here.
                      </p>
                    </div>
                  </div>

                  {/* Balanced 3-Column Clinical Pillar Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                    {MENTOR_HIGHLIGHTS.map((item) => {
                      const Icon = item.Icon;
                      return (
                        <div
                          key={item.title}
                          className="rounded-2xl s-bg-card border s-border p-3.5 shadow-xs hover:border-amber-400/50 transition-colors"
                        >
                          <div className="w-8 h-8 rounded-lg bg-teal-500/10 s-text-primary flex items-center justify-center mb-2.5">
                            <Icon className="w-4 h-4" />
                          </div>
                          <p className="font-display font-bold text-xs s-text-heading leading-snug">
                            {item.title}
                          </p>
                          <p className="text-[11px] s-text-muted mt-0.5">{item.subtitle}</p>
                        </div>
                      );
                    })}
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
