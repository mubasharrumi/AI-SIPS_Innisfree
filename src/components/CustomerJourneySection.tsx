import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  CheckCircle2,
  Compass,
  FlaskConical,
  HeartHandshake,
  LineChart,
  SlidersHorizontal,
} from 'lucide-react';
import { MINA_JOURNEY } from '../data/aisipsData';

const MINA_PHOTO = '/src/assets/images/journey_mina_skincare_1796300629797.jpg';

const STEP_ICONS = [
  Compass,
  SlidersHorizontal,
  FlaskConical,
  LineChart,
  Bell,
  HeartHandshake,
];

export function CustomerJourneySection() {
  const [activeStep, setActiveStep] = useState(1);
  const [imgFailed, setImgFailed] = useState(false);

  const current = MINA_JOURNEY.find((s) => s.step === activeStep) ?? MINA_JOURNEY[0];
  const ActiveIcon = STEP_ICONS[current.step - 1] ?? Compass;

  return (
    <section
      id="customer-journey"
      className="border-b border-[#26352C]/10 bg-white py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#174D35]">
              Section 04 · Everyday Experience Walkthrough
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#26352C] sm:text-4xl">
              A Practical Customer Journey: Meet Mina
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#26352C]/80">
              Follow how a fictional customer named Mina interacts with AI-SIPS across six everyday
              moments—from initial discovery to long-term care.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveStep((prev) => Math.max(1, prev - 1))}
              disabled={activeStep === 1}
              aria-label="Previous journey step"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#26352C]/15 bg-[#F7F5EE] px-3.5 text-xs font-semibold text-[#26352C] transition-colors hover:border-[#174D35] disabled:opacity-40"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Prev</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveStep((prev) => Math.min(6, prev + 1))}
              disabled={activeStep === 6}
              aria-label="Next journey step"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#174D35] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#123d2a] disabled:opacity-40"
            >
              <span>Next</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Interactive 6-Step Horizontal/Grid Stepper */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Steps Column */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
            {MINA_JOURNEY.map((item, idx) => {
              const Icon = STEP_ICONS[idx] ?? Compass;
              const isSelected = item.step === activeStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(item.step)}
                  aria-pressed={isSelected}
                  className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-150 ${
                    isSelected
                      ? 'border-[#174D35] bg-[#174D35] text-white shadow-md'
                      : 'border-[#26352C]/10 bg-[#F7F5EE] text-[#26352C] hover:border-[#174D35]/60'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-xs font-semibold tabular-nums ${
                          isSelected ? 'text-[#A8BBA3]' : 'text-[#174D35]'
                        }`}
                      >
                        Step 0{item.step} · {item.label}
                      </span>
                      <Icon
                        className={`h-4 w-4 ${
                          isSelected ? 'text-[#A8BBA3]' : 'text-[#174D35]/75'
                        }`}
                      />
                    </div>
                    <h3
                      className={`mt-2 font-display text-base font-bold ${
                        isSelected ? 'text-white' : 'text-[#26352C]'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`mt-2 text-xs leading-relaxed ${
                        isSelected ? 'text-white/90' : 'text-[#26352C]/80'
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Live Smartphone Screen + Editorial Context */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#26352C]/10 bg-[#F7F5EE] p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold text-[#174D35]">
                  Simulated Screen · Step 0{current.step} ({current.label})
                </p>
                <span className="text-xs tabular-nums text-[#26352C]/65">
                  {current.step} / 6
                </span>
              </div>

              {/* Smartphone Preview Card */}
              <div className="mx-auto mt-5 max-w-[310px] rounded-[28px] border-[6px] border-[#26352C] bg-white p-4 shadow-lg">
                <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-[#26352C]/15" />

                <div className="flex items-center gap-3 border-b border-[#26352C]/10 pb-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#174D35] text-white">
                    <ActiveIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-[#174D35]">
                      {current.screenTitle}
                    </p>
                    <p className="text-[11px] text-[#26352C]/65">{current.screenSubtitle}</p>
                  </div>
                </div>

                <ul className="mt-3.5 space-y-2">
                  {current.screenHighlights.map((line) => (
                    <li
                      key={line}
                      className="rounded-xl bg-[#F7F5EE] px-3 py-2.5 text-xs leading-relaxed text-[#26352C]"
                    >
                      {line}
                    </li>
                  ))}
                </ul>

                <div className="mt-3.5 flex items-center gap-2 rounded-xl bg-[#E8E1D5]/70 px-3 py-2 text-xs font-semibold text-[#174D35]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{current.screenAction}</span>
                </div>
              </div>
            </div>

            {/* Mina Portrait Context Strip */}
            <div className="mt-6 flex items-center gap-3.5 rounded-xl bg-white p-3">
              <div className="h-14 w-16 shrink-0 overflow-hidden rounded-lg bg-[#E8E1D5]">
                {!imgFailed ? (
                  <img
                    src={MINA_PHOTO}
                    alt="Mina applying hydrating botanical skincare essence"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-xs font-semibold text-[#174D35]">
                    Mina
                  </div>
                )}
              </div>
              <div>
                <p className="text-xs font-semibold text-[#26352C]">Fictional Persona: Mina</p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-[#26352C]/75">
                  Illustrative scenario demonstrating how consented personalization adapts over
                  time.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom key message */}
        <div className="mt-10 rounded-2xl bg-[#174D35] px-6 py-5 text-white">
          <p className="font-display text-base font-semibold sm:text-lg">
            From one-time product purchases to continuous customer relationships.
          </p>
        </div>
      </div>
    </section>
  );
}
