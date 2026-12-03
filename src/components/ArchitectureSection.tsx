import { ArrowDown, BrainCircuit, Database, Layers, Smartphone } from 'lucide-react';
import { ARCHITECTURE_LAYERS } from '../data/aisipsData';

const LAYER_ICONS = [Smartphone, Database, BrainCircuit, Layers];

export function ArchitectureSection() {
  return (
    <section id="architecture" className="border-b border-[#26352C]/10 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#174D35]">
            Section 06 · Conceptual Information Flow
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#26352C] sm:text-4xl">
            Data and AI Architecture
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#26352C]/80">
            A simplified view of how customer touchpoints, consented skincare records, intelligence
            modules, and CRM experiences connect.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {ARCHITECTURE_LAYERS.map((layer, index) => {
            const Icon = LAYER_ICONS[index] ?? Layers;
            const isIntelligenceLayer = layer.id === 'intelligence';
            return (
              <div key={layer.id}>
                <div
                  className={`rounded-2xl border p-6 ${
                    isIntelligenceLayer
                      ? 'border-[#174D35] bg-[#174D35] text-white'
                      : 'border-[#26352C]/10 bg-[#F7F5EE] text-[#26352C]'
                  }`}
                >
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                    <div className="flex items-start gap-3.5 lg:w-[34%]">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                          isIntelligenceLayer
                            ? 'bg-white/15 text-[#A8BBA3]'
                            : 'bg-white text-[#174D35]'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p
                          className={`text-xs font-semibold tabular-nums ${
                            isIntelligenceLayer ? 'text-[#A8BBA3]' : 'text-[#174D35]'
                          }`}
                        >
                          Layer 0{index + 1}
                        </p>
                        <h3 className="font-display text-lg font-bold">{layer.title}</h3>
                        <p
                          className={`mt-0.5 text-xs ${
                            isIntelligenceLayer ? 'text-white/80' : 'text-[#26352C]/70'
                          }`}
                        >
                          {layer.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2.5 lg:w-[64%] lg:justify-end">
                      {layer.items.map((item) => (
                        <span
                          key={item}
                          className={`rounded-xl px-4 py-2.5 text-xs font-medium ${
                            isIntelligenceLayer
                              ? 'bg-white/12 text-white'
                              : 'border border-[#26352C]/10 bg-white text-[#26352C]'
                          }`}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {index < ARCHITECTURE_LAYERS.length - 1 && (
                  <div className="flex justify-center py-1.5" aria-hidden="true">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E8E1D5] text-[#174D35]">
                      <ArrowDown className="h-4 w-4" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Governance / Oversight Note */}
        <div className="mt-8 rounded-2xl border border-[#A8BBA3] bg-[#F7F5EE] px-6 py-4">
          <p className="text-sm font-medium text-[#174D35]">
            AI recommendations should be based on validated product information, consented data, and
            appropriate human oversight.
          </p>
        </div>
      </div>
    </section>
  );
}
