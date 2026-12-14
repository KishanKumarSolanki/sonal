import { ShieldCheck } from 'lucide-react';

export default function EligibilityBar() {
  return (
    <div className="hidden sm:block s-bg-dark text-white border-b border-amber-400/25 py-2.5 px-4 text-center relative z-50">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-2.5 text-xs sm:text-sm font-medium tracking-wide">
        <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-300 font-semibold text-xs shadow-xs">
          <ShieldCheck className="w-3.5 h-3.5" />
          PCPNDT Verified Enrollment
        </span>
        <span className="text-slate-100/95 font-medium">
          To enroll in this program, you must be PCPNDT registered
        </span>
      </div>
    </div>
  );
}
