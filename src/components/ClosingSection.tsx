import { ArrowUp, Check, Sparkles } from 'lucide-react';

const HERO_BG = '/src/assets/images/hero_jeju_botanical_1796300629314.jpg';

export function ClosingSection() {
  return (
    <>
      {/* SECTION 9 — FINAL VISUAL */}
      <section className="relative overflow-hidden bg-[#153F2E] py-16 text-white lg:py-24">
        <div className="pointer-events-none absolute inset-0">
          <img
            src={HERO_BG}
            alt="Jeju botanical green tea foliage background"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-18"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#153F2E] via-[#153F2E]/92 to-[#25332B]/85" />
        </div>

        <div className="relative mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#A8BDA7]">
              Section 09 · AI-SIPS Product Vision
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Meet Your Skin’s Intelligent Companion.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90">
              AI-SIPS brings together skin intelligence, routine management, ingredient knowledge,
              progress tracking, and personalized skincare guidance in one intelligent assistant.
            </p>
            <p className="mt-6 font-display text-lg font-semibold text-[#A8BDA7] sm:text-xl">
              Understand Better. Care Smarter. Personalize Everything.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#capabilities"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#153F2E] transition-colors hover:bg-[#F8F7F1]"
              >
                <Sparkles className="h-4 w-4" />
                <span>Explore AI Capabilities</span>
              </a>
              <a
                href="#top"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                <ArrowUp className="h-4 w-4" />
                <span>Back to Top</span>
              </a>
            </div>
          </div>

          {/* Smartphone Mockup Showcase */}
          <div className="flex justify-center lg:col-span-5">
            <div className="w-full max-w-[300px] rounded-[34px] border-[7px] border-[#25332B] bg-white p-4 text-[#25332B] shadow-2xl">
              <div className="mx-auto mb-3 h-1.5 w-14 rounded-full bg-[#25332B]/15" />
              <div className="border-b border-[#25332B]/10 pb-3">
                <p className="text-[11px] text-[#25332B]/65">Innisfree Conceptual Assistant</p>
                <p className="font-display text-sm font-bold text-[#153F2E]">
                  AI-SIPS Daily Companion
                </p>
              </div>
              <div className="mt-3 space-y-2.5">
                {[
                  'Skin Intelligence · Profile Active',
                  'Routine Intelligence · 5 AM Steps',
                  'Ingredient Intelligence · Checked',
                  'Progress Intelligence · Week 4',
                  'Personalization · Hydrating Care',
                ].map((line) => (
                  <div
                    key={line}
                    className="flex items-center justify-between rounded-xl bg-[#F8F7F1] px-3 py-2.5 text-xs font-medium"
                  >
                    <span>{line}</span>
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#286B4A]" />
                  </div>
                ))}
              </div>
              <p className="mt-3 text-center text-[10px] text-[#25332B]/60">
                Simulated prototype interface · Non-diagnostic
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-[#25332B]/10 bg-[#F8F7F1] py-8 text-xs text-[#25332B]/70">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-4 px-6 sm:flex-row sm:items-center">
          <p className="font-display font-semibold text-[#153F2E]">
            AI-SIPS · Proposed Skincare Assistant Concept for Innisfree (Simulated Prototype)
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="#mind-map" className="hover:text-[#153F2E]">
              Mind Map
            </a>
            <a href="#how-it-thinks" className="hover:text-[#153F2E]">
              AI Engine
            </a>
            <a href="#assistant-interface" className="hover:text-[#153F2E]">
              Assistant UI
            </a>
            <a href="#capabilities" className="hover:text-[#153F2E]">
              Capabilities
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
