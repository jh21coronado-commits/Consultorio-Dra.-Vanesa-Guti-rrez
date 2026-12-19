import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatementBand } from './components/StatementBand';
import { TreatmentsSection } from './components/TreatmentsSection';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { ClinicShowcase } from './components/ClinicShowcase';
import { TechnologySection } from './components/TechnologySection';
import { TrustStrip } from './components/TrustStrip';
import { InvestmentCalculator } from './components/InvestmentCalculator';
import { TeamSection } from './components/TeamSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { AppointmentComposer } from './components/AppointmentComposer';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  const [preselectedTreatment, setPreselectedTreatment] = useState<string | undefined>(
    undefined
  );

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#0B171B]">
      <Navbar />
      <main>
        <Hero />
        <StatementBand />
        <TreatmentsSection onSelectForBooking={setPreselectedTreatment} />
        <BeforeAfterSlider />
        <ClinicShowcase />
        <TechnologySection />
        <TrustStrip />
        <InvestmentCalculator onSelectPlanForBooking={setPreselectedTreatment} />
        <TeamSection />
        <TestimonialsSection />
        <AppointmentComposer preselectedTreatment={preselectedTreatment} />
        <FaqSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
