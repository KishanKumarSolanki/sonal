import { useState } from 'react';
import { Stethoscope } from 'lucide-react';
import Reveal from './Reveal';

export default function MentorSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="mentor" className="s-bg-section py-16 sm:py-24 border-b s-border">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-3xl s-bg-card border s-border shadow-2xl shadow-slate-900/8 overflow-hidden relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Left Portrait Column */}
              <div className="lg:col-span-5 s-bg-dark-elevated relative min-h-[380px] flex flex-col justify-end p-6 text-white group overflow-hidden">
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

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-950/30 to-transparent" />

                <div className="relative z-10">
                  <span className="inline-block px-3 py-1 rounded-lg bg-amber-400/20 border border-amber-400/40 text-amber-300 text-xs font-display font-bold uppercase tracking-wider mb-2 backdrop-blur-sm">
                    Lead Faculty &amp; Mentor
                  </span>
                  <h3 className="font-serif font-bold text-2xl sm:text-3xl text-white">
                    Dr. Sonal Gupta
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1">
                    Fetal Medicine Specialist &amp; Clinical Educator
                  </p>
                </div>
              </div>

              {/* Right Editorial Bio Column */}
              <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center space-y-5">
                <span className="s-badge self-start inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-display font-bold uppercase tracking-wider">
                  <Stethoscope className="w-3.5 h-3.5" />
                  Meet Your Mentor
                </span>

                <h2 className="font-serif font-bold text-3xl sm:text-4xl s-text-heading">
                  Who Am I?
                </h2>

                {/* Styled Placeholder Container */}
                <div className="placeholder-editor-box rounded-2xl p-5 sm:p-7 space-y-2">
                  <p className="font-display font-bold text-base sm:text-lg s-text-heading">
                    [ADD DR. SONAL GUPTA'S INTRODUCTION HERE]
                  </p>
                  <p className="text-xs sm:text-sm s-text-muted leading-relaxed">
                    Add Dr. Sonal Gupta's clinical qualifications, fetal medicine experience, teaching philosophy, and credentials here.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
