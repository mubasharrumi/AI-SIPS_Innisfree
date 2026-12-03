import { useState } from 'react';
import { ArrowDown, ArrowRight, RotateCcw } from 'lucide-react';
import { ECOSYSTEM_STAGES } from '../data/aisipsData';

export function EcosystemSection() {
  const [selectedStageId, setSelectedStageId] = useState<string>(ECOSYSTEM_STAGES[0].id);
  const selectedStage =
    ECOSYSTEM_STAGES.find((stage) => stage.id === selectedStageId) ?? ECOSYSTEM_STAGES[0];

  return (
    <section id="how-it-works" className="border-b border-[#26352C]/10 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#174D35]">
            Section 02 · System Overview · Interactive Process Diagram
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#26352C] sm:text-4xl">
            The Big Picture: How AI-SIPS Works
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#26352C]/80">
            Select any stage below to trace how consented skincare inputs become personalized
            routines, ongoing feedback, and connected CRM support.
          </p>
        </div>

        {/* 5 Connected Stages Desktop Row + Mobile Stack */}
        <div className="mt-10">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-5 lg:gap-3">
            {ECOSYSTEM_STAGES.map((stage, index) => {
              const isSelected = stage.id === selectedStageId;
              return (
                <div key={stage.id} className="relative flex flex-col items-stretch">
                  <button
                    type="button"
                    onClick={() => setSelectedStageId(stage.id)}
                    aria-pressed={isSelected}
                    className={`flex h-full flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-150 ${
                      isSelected
                        ? 'border-[#174D35] bg-[#174D35] text-white shadow-md'
                        : 'border-[#26352C]/12 bg-[#F7F5EE] text-[#26352C] hover:border-[#174D35]/60'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-display text-xs font-semibold tabular-nums ${
                            isSelected ? 'text-[#A8BBA3]' : 'text-[#174D35]'
                          }`}
                        >
                          {stage.number}
                        </span>
                        {index < ECOSYSTEM_STAGES.length - 1 && (
                          <ArrowRight
                            aria-hidden="true"
                            className={`hidden h-4 w-4 lg:block ${
                              isSelected ? 'text-[#A8BBA3]' : 'text-[#174D35]/60'
                            }`}
                          />
                        )}
                      </div>

                      <h3
                        className={`mt-2 font-display text-base font-bold ${
                          isSelected ? 'text-white' : 'text-[#174D35]'
                        }`}
                      >
                        {stage.title}
                      </h3>

                      <ul className="mt-3.5 space-y-1.5 text-xs leading-relaxed">
                        {stage.items.map((item) => (
                          <li
                            key={item}
                            className={`flex items-start gap-2 ${
                              isSelected ? 'text-white/90' : 'text-[#26352C]/80'
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className={`mt-1.5 h-1 w-1 shrink-0 rounded-full ${
                                isSelected ? 'bg-[#A8BBA3]' : 'bg-[#174D35]/60'
                              }`}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </button>

                  {/* Mobile downward connector */}
                  {index < ECOSYSTEM_STAGES.length - 1 && (
                    <div className="flex justify-center py-2 lg:hidden" aria-hidden="true">
                      <ArrowDown className="h-4 w-4 text-[#174D35]/60" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Circular feedback loop connecting Continuous Feedback (Stage 4) back to AI Intelligence (Stage 2) */}
          <div className="mt-6 rounded-2xl border border-[#A8BBA3]/60 bg-[#F7F5EE] p-4 sm:px-6 sm:py-5">
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#174D35] text-white">
                  <RotateCcw className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-[#174D35]">
                    Continuous Learning Loop: Stage 04 (Continuous Feedback) → Stage 02 (AI
                    Intelligence)
                  </p>
                  <p className="mt-0.5 text-xs text-[#26352C]/80">
                    Routine updates, product comfort feedback, and optional check-ins continuously
                    refine future recommendations.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedStageId((prev) => (prev === 'feedback' ? 'intelligence' : 'feedback'))
                }
                className="shrink-0 rounded-lg border border-[#174D35]/25 bg-white px-3.5 py-2 text-xs font-semibold text-[#174D35] transition-colors hover:bg-[#174D35] hover:text-white whitespace-nowrap"
              >
                {selectedStageId === 'feedback'
                  ? 'Inspect AI Intelligence'
                  : 'Inspect Feedback Loop'}
              </button>
            </div>
          </div>

          {/* Interactive Stage Flow Detail */}
          <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-[#26352C]/10 bg-[#E8E1D5]/45 p-5 sm:flex-row sm:items-center sm:px-6">
            <div>
              <p className="text-xs font-medium text-[#174D35]">
                Active Stage {selectedStage.number} · {selectedStage.title}
              </p>
              <p className="mt-1 text-sm font-medium leading-relaxed text-[#26352C]">
                {selectedStage.sampleFlow}
              </p>
            </div>
            <p className="shrink-0 text-xs font-medium text-[#26352C]/65">
              Simulated Concept Flow
            </p>
          </div>
        </div>

        {/* Key Message */}
        <div className="mt-8 border-t border-[#26352C]/10 pt-6">
          <p className="font-display text-base font-semibold text-[#174D35] sm:text-lg">
            AI-SIPS continuously improves the customer experience through consent-based
            personalization and feedback.
          </p>
        </div>
      </div>
    </section>
  );
}
