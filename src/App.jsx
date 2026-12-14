import { useEffect, useState } from 'react';
import BonusesSection from './components/BonusesSection';
import ClinicalRealitySection from './components/ClinicalRealitySection';
import EnrollModal from './components/EnrollModal';
import Footer from './components/Footer';
import GuaranteeSection from './components/GuaranteeSection';
import HeroSection from './components/HeroSection';
import MentorSection from './components/MentorSection';
import ProgramSection from './components/ProgramSection';
import { MEDICAL_PALETTES, applyPaletteVars } from './data/palettes';

export default function App() {
  const [isEnrollOpen, setIsEnrollOpen] = useState(false);

  useEffect(() => {
    applyPaletteVars(MEDICAL_PALETTES[0]);
  }, []);

  const openEnrollModal = () => setIsEnrollOpen(true);
  const closeEnrollModal = () => setIsEnrollOpen(false);

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <HeroSection onOpenEnroll={openEnrollModal} />
        <ClinicalRealitySection onOpenEnroll={openEnrollModal} />
        <ProgramSection />
        <BonusesSection />
        <MentorSection />
        <GuaranteeSection onOpenEnroll={openEnrollModal} />
      </main>

      <Footer />

      <EnrollModal isOpen={isEnrollOpen} onClose={closeEnrollModal} />
    </div>
  );
}
