/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArchitectureSection } from './components/ArchitectureSection';
import { BenefitsAndTrustSection } from './components/BenefitsAndTrustSection';
import { ClosingSection } from './components/ClosingSection';
import { CustomerJourneySection } from './components/CustomerJourneySection';
import { EcosystemSection } from './components/EcosystemSection';
import { FeaturesSection } from './components/FeaturesSection';
import { FourRModelSection } from './components/FourRModelSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F7F5EE] text-[#26352C]">
      <Navbar />
      <main>
        <HeroSection />
        <EcosystemSection />
        <FeaturesSection />
        <CustomerJourneySection />
        <FourRModelSection />
        <ArchitectureSection />
        <BenefitsAndTrustSection />
        <ClosingSection />
      </main>
    </div>
  );
}
