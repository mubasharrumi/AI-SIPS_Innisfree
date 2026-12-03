/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AssistantInterfaceSection } from './components/AssistantInterfaceSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ClosingSection } from './components/ClosingSection';
import { CustomerJourneySection } from './components/CustomerJourneySection';
import { HeroSection } from './components/HeroSection';
import { IntelligenceFlowSection } from './components/IntelligenceFlowSection';
import { MindMapSection } from './components/MindMapSection';
import { Navbar } from './components/Navbar';
import { ResponsibleAISection } from './components/ResponsibleAISection';
import { SystemWebSection } from './components/SystemWebSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8F7F1] text-[#25332B]">
      <Navbar />
      <main>
        <HeroSection />
        <MindMapSection />
        <IntelligenceFlowSection />
        <AssistantInterfaceSection />
        <CapabilitiesSection />
        <CustomerJourneySection />
        <SystemWebSection />
        <ResponsibleAISection />
        <ClosingSection />
      </main>
    </div>
  );
}
