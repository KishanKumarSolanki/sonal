import { CheckCircle2 } from 'lucide-react';

export default function EligibilityBar() {
  return (
    <div className="bg-[#0A47A980] backdrop-blur-md text-white border-b border-blue-900/15 py-2.5 sm:py-3 px-2 sm:px-4 text-center relative z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-center">
        <div className="inline-flex items-center justify-center gap-1.5 sm:gap-2.5 px-3 py-1.5 sm:px-6 sm:py-2.5 rounded-full bg-[#041A42]/88 border border-amber-300/45 text-amber-100 text-[11px] min-[400px]:text-xs sm:text-base lg:text-[17px] font-semibold backdrop-blur-md shadow-sm whitespace-nowrap max-w-full">
          <CheckCircle2 className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-amber-300 shrink-0" />
          <span>To enroll in this program, you must be PCPNDT registered</span>
        </div>
      </div>
    </div>
  );
}
