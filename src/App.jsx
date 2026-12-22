import { useEffect, useState } from 'react';
import BonusesSection from './components/BonusesSection';
import ClinicalRealitySection from './components/ClinicalRealitySection';
// import EligibilityBar from './components/EligibilityBar';
import EligibilitySection from './components/EligibilitySection';
import EnrollModal from './components/EnrollModal';
import Footer from './components/Footer';
import GuaranteeSection from './components/GuaranteeSection';
import HeroSection from './components/HeroSection';
import MentorSection from './components/MentorSection';
import ProgramSection from './components/ProgramSection';
import { MEDICAL_PALETTES, applyPaletteVars } from './data/palettes';

function SectionDivider() {
  return (
    <hr
      className="mt-[5px] border-0 h-[1.5px] w-full bg-gradient-to-r from-blue-600/20 via-rose-500/45 to-amber-500/35"
      aria-hidden="true"
    />
  );
}

export default function App() {
  const [isEnrollOpen, setIsEnrollOpen] = useState(false);

  useEffect(() => {
    applyPaletteVars(MEDICAL_PALETTES[0]);
  }, []);

  const openEnrollModal = () => setIsEnrollOpen(true);
  const closeEnrollModal = () => setIsEnrollOpen(false);
 
  return (
    <div className="min-h-screen flex flex-col">
      {/* <EligibilityBar /> */}

      <main className="flex-1">
        <HeroSection onOpenEnroll={openEnrollModal} />
        <SectionDivider />

        <ClinicalRealitySection onOpenEnroll={openEnrollModal} />
        <SectionDivider />

        <ProgramSection />
        <SectionDivider />

        <BonusesSection />
        <SectionDivider />

        <MentorSection />
        <SectionDivider />

        <EligibilitySection />
        <SectionDivider />

        <GuaranteeSection onOpenEnroll={openEnrollModal} />
        <SectionDivider />
      </main>

      <Footer onOpenEnroll={openEnrollModal} />

      <EnrollModal isOpen={isEnrollOpen} onClose={closeEnrollModal} />
    </div>
  );
}
