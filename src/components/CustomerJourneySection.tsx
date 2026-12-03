import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  Compass,
  FlaskConical,
  LineChart,
  ScanFace,
  Sparkles,
} from 'lucide-react';
import { CUSTOMER_JOURNEY } from '../data/aisipsData';

const JOURNEY_ICONS = [
  Compass,
  ScanFace,
  CalendarCheck,
  FlaskConical,
  LineChart,
  Sparkles,
];

const JOURNEY_IMG = '/src/assets/images/journey_mina_skincare_1796300629797.jpg';

export function CustomerJourneySection() {
  const [activeStep, setActiveStep] = useState(1);
  const current =
    CUSTOMER_JOURNEY.find((item) => item.step === activeStep) ?? CUSTOMER_JOURNEY[0];
  const ActiveIcon = JOURNEY_ICONS[current.step - 1] ?? Compass;

  return (
    <section
      id="customer-journey"
      className="border-b border-[#25332B]/10 bg-[#F8F7F1] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#286B4A]">
              Section 06 · Continuous Skincare Experience
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#25332B] sm:text-4xl">
              The Complete Customer Journey
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#25332B]/80">
              Explore each stage of how a customer interacts with AI-SIPS—from sharing initial skin
              context to refining their daily routine over time.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveStep((prev) => Math.max(1, prev - 1))}
              disabled={activeStep === 1}
              aria-label="Previous journey step"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#25332B]/15 bg-white px-3.5 text-xs font-semibold text-[#25332B] transition-colors hover:border-[#153F2E] disabled:opacity-40"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Prev</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveStep((prev) => Math.min(6, prev + 1))}
              disabled={activeStep === 6}
              aria-label="Next journey step"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#153F2E] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#286B4A] disabled:opacity-40"
            >
              <span>Next</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Horizontal 6-Step Winding Timeline */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {CUSTOMER_JOURNEY.map((step, idx) => {
            const Icon = JOURNEY_ICONS[idx] ?? Compass;
            const isSelected = step.step === activeStep;
            const offsetClass = idx % 2 === 1 ? 'lg:translate-y-4' : '';

            return (
              <button
                key={step.step}
                type="button"
                onClick={() => setActiveStep(step.step)}
                aria-pressed={isSelected}
                className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-150 ${offsetClass} ${
                  isSelected
                    ? 'border-[#153F2E] bg-[#153F2E] text-white shadow-lg'
                    : 'border-[#25332B]/10 bg-white text-[#25332B] hover:border-[#286B4A]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-display text-3xl font-bold tabular-nums leading-none ${
                        isSelected ? 'text-[#A8BDA7]' : 'text-[#286B4A]/35'
                      }`}
                    >
                      0{step.step}
                    </span>
                    <Icon
                      className={`h-4 w-4 ${isSelected ? 'text-[#A8BDA7]' : 'text-[#286B4A]'}`}
                    />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold">{step.title}</h3>
                  <p
                    className={`mt-1.5 text-xs leading-relaxed ${
                      isSelected ? 'text-white/90' : 'text-[#25332B]/75'
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Step Application Screen Preview */}
        <div className="mt-12 grid grid-cols-1 items-center gap-8 rounded-3xl border border-[#25332B]/10 bg-white p-6 lg:grid-cols-12 lg:p-8">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl bg-[#E9E3D7]">
              <img
                src={JOURNEY_IMG}
                alt="Customer applying hydrating skincare essence during routine"
                referrerPolicy="no-referrer"
                className="h-60 w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-[#286B4A]">
                Step 0{current.step} · {current.title} · {current.badgeText}
              </p>
              <span className="text-xs tabular-nums text-[#25332B]/60">{current.step} / 6</span>
            </div>

            <div className="mt-4 rounded-2xl border border-[#25332B]/10 bg-[#F8F7F1] p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#153F2E] text-white">
                  <ActiveIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-base font-bold text-[#153F2E]">
                    {current.screenHeading}
                  </p>
                  <p className="text-xs text-[#25332B]/80">{current.screenDetail}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-[#25332B]/10 pt-4">
              <p className="font-display text-base font-bold text-[#153F2E] sm:text-lg">
                One intelligent assistant. A continuous skincare journey.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
