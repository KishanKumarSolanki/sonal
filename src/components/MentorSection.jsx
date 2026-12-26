import { useState } from 'react';
import { Award, Clock, GraduationCap, HeartHandshake, Quote, Stethoscope } from 'lucide-react';
import Reveal from './Reveal';

const MENTOR_CREDENTIALS = [
  {
    title: 'FMF & Scholar MD',
    subtitle: 'Prof. Kypros Nicolaides • Student of the Batch',
    Icon: GraduationCap,
  },
  {
    title: '25+ Years Clinical Practice',
    subtitle: 'At the fetal scan table',
    Icon: Clock,
  },
  {
    title: 'Pioneer in Gondia',
    subtitle: 'Advanced fetal ultrasound & interventions',
    Icon: HeartHandshake,
  },
];

function Highlight({ children }) {
  return (
    <span className="font-semibold text-[#880E4F] bg-[#EC256B]/10 px-1.5 py-0.5 rounded underline decoration-[#EC256B] decoration-2 underline-offset-4">
      {children}
    </span>
  );
}

export default function MentorSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="mentor"
      className="s-bg-section py-16 sm:py-24 border-b s-border relative overflow-hidden"
    >
      {/* Subtle Ambient Corner Glows */}
      <div className="absolute -top-28 left-[-6%] w-80 h-80 rounded-full bg-amber-400/8 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-28 right-[-6%] w-80 h-80 rounded-full bg-blue-600/8 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal>
          {/* Outer Luxury Logo-Palette Hairline Frame */}
          <div className="relative rounded-[30px] p-[1.5px] bg-gradient-to-br from-blue-600/55 via-rose-500/35 to-amber-400/65 shadow-2xl shadow-slate-900/10">
            <div className="rounded-[28.5px] s-bg-card overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                {/* Left Portrait Column With Luxury Glass Nameplate */}
                <div className="lg:col-span-5 s-bg-dark-elevated relative min-h-[460px] lg:min-h-[580px] flex flex-col justify-between p-6 text-white group overflow-hidden">
                  {!imgError ? (
                    <img
                      src="/images/hero-image.jpeg"
                      alt="Dr. Sonal Gupta - Fetal Medicine Specialist & Mentor"
                      className="absolute inset-0 w-full h-full object-cover object-[78%_15%] group-hover:scale-[1.03] transition-transform duration-700"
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
                  <div className="absolute inset-0 bg-gradient-to-t from-[#031330]/95 via-[#031330]/20 to-[#031330]/35 pointer-events-none" />

                  {/* Top Monogram & Faculty Tag */}
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#031330]/65 border border-amber-300/40 text-amber-200 text-[10px] font-display font-bold uppercase tracking-[0.16em] backdrop-blur-md">
                      <Award className="w-3.5 h-3.5 text-amber-300" />
                      Lead Faculty &amp; Mentor
                    </span>
                    <span className="w-9 h-9 rounded-full bg-[#031330]/70 border border-amber-300/45 flex items-center justify-center font-serif font-bold text-xs text-amber-200 backdrop-blur-md">
                      SG
                    </span>
                  </div>

                  {/* Bottom Frosted Liquid Glass Nameplate */}
                  <div className="relative z-10 rounded-2xl bg-[#031330]/75 border border-white/20 p-4 sm:p-5 backdrop-blur-xl shadow-xl">
                    <h3 className="font-serif font-bold text-2xl sm:text-[26px] text-white leading-tight">
                      Dr. Sonal Gupta
                    </h3>
                    <p className="text-xs sm:text-sm text-amber-200/95 font-medium mt-1">
                      Fetal Medicine Specialist &bull; Gondia
                    </p>
                  </div>
                </div>

                {/* Right Editorial Bio Column */}
                <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-6">
                  {/* Editorial Eyebrow + Divider */}
                  <div className="flex items-center gap-3">
                    <span className="s-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-display font-bold uppercase tracking-wider shrink-0">
                      <Stethoscope className="w-3.5 h-3.5" />
                      A word from your mentor
                    </span>
                    <div className="h-px flex-1 bg-gradient-to-r from-amber-400/55 to-transparent" />
                  </div>

                  {/* Editorial Serif Heading With Orange Highlight & Logo-Palette Accent Rule */}
                  <div className="space-y-2.5">
                    <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-[42px] s-text-heading leading-tight">
                      Who <span className="text-[#EA6A00]">Am I?</span>
                    </h2>
                    <div className="w-20 h-1 rounded-full bg-gradient-to-r from-[#0B4EA8] via-[#EC256B] to-[#F5820D]" />
                  </div>

                  {/* Dr. Sonal Gupta's Authentic Clinical Story */}
                  <div className="rounded-2xl s-bg-subtle border s-border p-5 sm:p-7 relative overflow-hidden shadow-xs">
                    <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-[#0B4EA8] via-[#B8125E] to-[#F58B0B]" />
                    <div className="pl-3 sm:pl-4 space-y-4 text-sm sm:text-[15.5px] s-text-body leading-relaxed">
                      <p className="font-medium s-text-heading">
                        I'm Dr. Sonal Gupta, a <Highlight>Fetal Medicine Specialist</Highlight>. I trained directly under{' '}
                        <Highlight>Prof. Kypros Nicolaides</Highlight>, the
                        physician behind the standard the world now scans by, and completed a{' '}
                        <Highlight>1-year Scholar MD Fellowship</Highlight> under stalwarts of fetal medicine in India
                        with the <Highlight>Student of the Batch award</Highlight>. I carried that training home, where I am a{' '}
                        <Highlight>pioneer of advanced fetal ultrasound and interventions in Gondia</Highlight>.
                      </p>

                      <p>
                        <Highlight>Twenty-five years at the scan table</Highlight> have taught me something no textbook can: the
                        finest fetal medicine is{' '}
                        <Highlight>practised patiently, with careful hands and a steady heart</Highlight>. It
                        should not belong only to the great cities. The doctors who first meet a family in a
                        difficult moment often work far from the metros, and{' '}
                        <Highlight>they deserve the same depth of training</Highlight>.
                      </p>

                      <p>
                        This mentorship is my answer to that. It is a{' '}
                        <Highlight>quiet, unhurried space for doctors</Highlight> who
                        wish to deepen their craft, and to learn from a clinician who{' '}
                        <Highlight>built this practice from the ground up</Highlight>.
                      </p>

                      <div className="pt-2 border-t s-border flex items-start gap-2.5">
                        <Quote className="w-4 h-4 text-[#EC256B] shrink-0 mt-1" />
                        <p className="font-serif italic font-semibold text-base sm:text-[17px] s-text-heading leading-snug">
                          If you are ready to go further in fetal medicine, I would be{' '}
                          <span className="text-[#880E4F] underline decoration-[#EC256B] decoration-2 underline-offset-4 bg-[#EC256B]/10 px-1.5 py-0.5 rounded">
                            honoured to guide you
                          </span>.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Balanced 3-Column Clinical Credential Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                    {MENTOR_CREDENTIALS.map((item) => {
                      const Icon = item.Icon;
                      return (
                        <div
                          key={item.title}
                          className="rounded-2xl s-bg-card border s-border p-3.5 shadow-xs hover:border-blue-500/45 transition-colors"
                        >
                          <div className="w-8 h-8 rounded-lg bg-blue-600/10 s-text-primary flex items-center justify-center mb-2.5">
                            <Icon className="w-4 h-4" />
                          </div>
                          <p className="font-display font-bold text-xs s-text-heading leading-snug">
                            {item.title}
                          </p>
                          <p className="text-[11px] s-text-muted mt-0.5 leading-snug">{item.subtitle}</p>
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
