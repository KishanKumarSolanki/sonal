import { ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="s-bg-dark text-slate-300 border-t border-white/10 py-10 px-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div>
          <p className="font-display font-bold text-white text-sm sm:text-base">
            Dr. Sonal Gupta &mdash; Fetal Medicine Mentorship Program
          </p>
          <p className="text-xs text-slate-400 mt-1">
            For Practicing Radiologist &amp; Sonologist Doctors
          </p>
        </div>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-amber-400/30 text-amber-200 text-xs font-medium">
          <ShieldCheck className="w-4 h-4 text-amber-300 shrink-0" />
          <span>Mandatory Requirement: To enroll in this program, you must be PCPNDT registered</span>
        </div>
      </div>
    </footer>
  );
}
