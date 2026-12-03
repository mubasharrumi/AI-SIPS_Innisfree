import { useState } from 'react';
import {
  ArrowRight,
  BrainCircuit,
  Database,
  MessageSquare,
  RefreshCw,
  Sliders,
  UserRound,
} from 'lucide-react';
import { AI_THINKING_STAGES } from '../data/aisipsData';

const STAGE_ICONS = [
  UserRound,
  BrainCircuit,
  Database,
  Sliders,
  MessageSquare,
  RefreshCw,
];

export function IntelligenceFlowSection() {
  const [activeStageId, setActiveStageId] = useState(AI_THINKING_STAGES[0].id);
  const currentStage =
    AI_THINKING_STAGES.find((s) => s.id === activeStageId) ?? AI_THINKING_STAGES[0];

  return (
    <section
      id="how-it-thinks"
      className="border-b border-[#25332B]/10 bg-[#153F2E] py-16 text-white lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#A8BDA7]">
              Section 03 · Intelligence Processing Engine
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Inside the AI: How AI-SIPS Thinks
            </h2>
            <p className="mt-3 text-base leading-relaxed text-white/85">
              Trace how customer skincare questions move through understanding, validated product
              knowledge, personalization, and consent-governed feedback.
            </p>
          </div>
          <p className="text-xs font-medium text-[#A8BDA7]">
            Click any stage to inspect signal processing
          </p>
        </div>

        {/* Horizontal Animated Processing Engine Flow */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
          {AI_THINKING_STAGES.map((stage, idx) => {
            const Icon = STAGE_ICONS[idx] ?? BrainCircuit;
            const isSelected = stage.id === activeStageId;

            return (
              <div key={stage.id} className="relative flex flex-col">
                <button
                  type="button"
                  onClick={() => setActiveStageId(stage.id)}
                  aria-pressed={isSelected}
                  className={`flex h-full flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-150 ${
                    isSelected
                      ? 'border-[#A8BDA7] bg-[#286B4A] text-white shadow-lg'
                      : 'border-white/15 bg-white/6 text-white/90 hover:border-[#A8BDA7]/60 hover:bg-white/10'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-xs font-semibold tabular-nums text-[#A8BDA7]">
                        {stage.number}
                      </span>
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-[#A8BDA7]">
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>

                    <h3 className="mt-3 font-display text-sm font-bold leading-snug text-white">
                      {stage.title}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-white/80">
                      {stage.description}
                    </p>
                  </div>

                  {/* Animated data particle track between cards on desktop */}
                  {idx < AI_THINKING_STAGES.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="mt-4 hidden items-center justify-between overflow-hidden rounded-full bg-white/10 px-2 py-1 lg:flex"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#A8BDA7] animate-particle-stream" />
                      <ArrowRight className="h-3 w-3 text-[#A8BDA7]" />
                    </div>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Active Stage Signal Readout + Boundary Guardrail */}
        <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-white/15 bg-white/8 p-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#A8BDA7]">
              Stage {currentStage.number} · {currentStage.title} (Simulated Signal)
            </p>
            <p className="mt-1.5 font-display text-base font-semibold text-white">
              {currentStage.sampleSignal}
            </p>
          </div>
          <div className="rounded-xl border border-white/15 bg-[#153F2E]/80 p-4 text-xs leading-relaxed text-white/85 lg:col-span-5">
            AI-SIPS provides cosmetic skincare guidance only. It does not diagnose medical
            conditions or learn from customer data without explicit consent and validation.
          </div>
        </div>
      </div>
    </section>
  );
}
