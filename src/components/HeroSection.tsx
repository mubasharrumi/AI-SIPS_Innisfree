import { useState } from 'react';
import { ArrowDownRight, Check, Leaf, ShieldCheck, Sparkles, TrendingUp } from 'lucide-react';

type PhoneTab = 'insights' | 'routine' | 'check' | 'progress';

const HERO_IMAGE = '/src/assets/images/hero_jeju_botanical_1796300629314.jpg';

const PHONE_TABS: { id: PhoneTab; label: string }[] = [
  { id: 'insights', label: 'Insights' },
  { id: 'routine', label: 'Routine' },
  { id: 'check', label: 'Compatibility' },
  { id: 'progress', label: 'Progress' },
];

export function HeroSection() {
  const [activeTab, setActiveTab] = useState<PhoneTab>('insights');
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#26352C]/10 bg-[#F7F5EE]"
    >
      {/* Botanical background photography with measured scrim */}
      <div className="pointer-events-none absolute inset-0">
        {!imgFailed ? (
          <img
            src={HERO_IMAGE}
            alt="Sunlit Jeju green tea terrace leaves"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover opacity-22"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#E8E1D5] via-[#F7F5EE] to-[#A8BBA3]/35" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F7F5EE] via-[#F7F5EE]/92 to-[#F7F5EE]/75" />
      </div>

      <div className="relative mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-6 py-14 lg:grid-cols-12 lg:py-20">
        {/* Left column: Value proposition */}
        <div className="lg:col-span-6">
          <div className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-[#174D35]">
            <span>Proposed Innovation Concept</span>
            <span aria-hidden="true">·</span>
            <span>Amorepacific / Innisfree</span>
            <span aria-hidden="true">·</span>
            <span>Simulated Interactive Prototype</span>
          </div>

          <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[#174D35]">
            INNISFREE AI-SIPS
          </h1>

          <p className="mt-4 font-display text-xl font-semibold leading-snug text-[#26352C] sm:text-2xl">
            Your Skin. Your Routine. Your AI-Powered Skincare Companion.
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#26352C]/85">
            An intelligent skincare personalization concept that helps customers understand their
            skincare needs, manage routines, check product compatibility, and stay connected with
            Innisfree.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#customer-journey"
              className="inline-flex items-center gap-2 rounded-xl bg-[#174D35] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#123d2a]"
            >
              <span>Explore How It Works</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href="#how-it-works"
              className="inline-flex items-center rounded-xl border border-[#26352C]/20 bg-white/85 px-5 py-3.5 text-sm font-medium text-[#26352C] transition-colors duration-150 hover:border-[#174D35] hover:text-[#174D35]"
            >
              View 5-Stage Ecosystem
            </a>
          </div>

          <p className="mt-6 text-xs leading-relaxed text-[#26352C]/65">
            Concept visualization for academic &amp; digital transformation review. Displays sample
            profiles and simulated guidance rather than live Innisfree production data.
          </p>
        </div>

        {/* Right column: Interactive Smartphone Mockup + 4 Floating Concept Labels */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto flex max-w-[440px] flex-col items-center">
            {/* Floating label 1 — Top Left */}
            <button
              type="button"
              onClick={() => setActiveTab('insights')}
              className={`hidden sm:flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold shadow-sm transition-all duration-150 lg:absolute lg:-left-10 lg:top-10 lg:z-20 ${
                activeTab === 'insights'
                  ? 'border-[#174D35] bg-[#174D35] text-white'
                  : 'border-[#26352C]/12 bg-white text-[#26352C] hover:border-[#174D35]'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>AI Skin Insights</span>
            </button>

            {/* Floating label 2 — Top Right */}
            <button
              type="button"
              onClick={() => setActiveTab('routine')}
              className={`hidden sm:flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold shadow-sm transition-all duration-150 lg:absolute lg:-right-8 lg:top-24 lg:z-20 ${
                activeTab === 'routine'
                  ? 'border-[#174D35] bg-[#174D35] text-white'
                  : 'border-[#26352C]/12 bg-white text-[#26352C] hover:border-[#174D35]'
              }`}
            >
              <Leaf className="h-3.5 w-3.5" />
              <span>Smart Routine</span>
            </button>

            {/* Floating label 3 — Bottom Left */}
            <button
              type="button"
              onClick={() => setActiveTab('check')}
              className={`hidden sm:flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold shadow-sm transition-all duration-150 lg:absolute lg:-left-12 lg:bottom-24 lg:z-20 ${
                activeTab === 'check'
                  ? 'border-[#174D35] bg-[#174D35] text-white'
                  : 'border-[#26352C]/12 bg-white text-[#26352C] hover:border-[#174D35]'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Product Compatibility</span>
            </button>

            {/* Floating label 4 — Bottom Right */}
            <button
              type="button"
              onClick={() => setActiveTab('progress')}
              className={`hidden sm:flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold shadow-sm transition-all duration-150 lg:absolute lg:-right-6 lg:bottom-10 lg:z-20 ${
                activeTab === 'progress'
                  ? 'border-[#174D35] bg-[#174D35] text-white'
                  : 'border-[#26352C]/12 bg-white text-[#26352C] hover:border-[#174D35]'
              }`}
            >
              <TrendingUp className="h-3.5 w-3.5" />
              <span>Progress Tracking</span>
            </button>

            {/* Smartphone Frame */}
            <div className="w-full max-w-[330px] rounded-[34px] border-[7px] border-[#26352C] bg-white p-4 shadow-xl">
              {/* Phone speaker notch */}
              <div className="mx-auto mb-3 h-1.5 w-14 rounded-full bg-[#26352C]/15" />

              {/* App Header */}
              <div className="flex items-center justify-between border-b border-[#26352C]/10 pb-3">
                <div>
                  <p className="text-[11px] font-medium text-[#26352C]/60">Sample Profile · Mina</p>
                  <p className="font-display text-sm font-bold text-[#174D35]">
                    AI-SIPS Companion
                  </p>
                </div>
                <span className="text-[11px] font-medium text-[#174D35]">Concept UI</span>
              </div>

              {/* Phone Internal Interactive Switcher */}
              <div
                role="tablist"
                aria-label="Smartphone preview tabs"
                className="mt-3 grid grid-cols-4 gap-1 rounded-lg bg-[#F7F5EE] p-1"
              >
                {PHONE_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-md py-1.5 text-[11px] font-medium transition-colors duration-150 ${
                      activeTab === tab.id
                        ? 'bg-white text-[#174D35] shadow-xs'
                        : 'text-[#26352C]/70 hover:text-[#26352C]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Phone Dynamic Screen */}
              <div className="mt-3.5 min-h-[275px] rounded-2xl bg-[#F7F5EE] p-4">
                {activeTab === 'insights' && (
                  <div className="space-y-3">
                    <div className="rounded-xl bg-white p-3">
                      <p className="text-[11px] font-medium text-[#26352C]/60">
                        AI Skin Insights · Self-Reported
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#174D35]">
                        Combination &amp; Dehydration Focus
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#26352C]/80">
                        Prioritizes lightweight humectants in the morning and barrier support at
                        night.
                      </p>
                    </div>

                    <div className="rounded-xl bg-[#174D35] p-3 text-white">
                      <p className="text-[11px] text-[#A8BBA3]">Suggested Next Step</p>
                      <p className="mt-0.5 text-xs font-medium leading-relaxed">
                        Layer Green Tea Seed Serum on damp skin before moisturizer.
                      </p>
                    </div>

                    <div className="flex items-center justify-between rounded-xl bg-white px-3 py-2.5 text-xs">
                      <span className="text-[#26352C]/75">Consent preferences</span>
                      <span className="font-semibold text-[#174D35]">Active · Editable</span>
                    </div>
                  </div>
                )}

                {activeTab === 'routine' && (
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-semibold text-[#174D35]">Morning Routine</p>
                      <span className="text-[11px] text-[#26352C]/60">5 steps</span>
                    </div>
                    {['Gentle Cleanser', 'Hydrating Toner', 'Green Tea Serum', 'Gel Moisturizer', 'Daily Sunscreen'].map(
                      (step, idx) => (
                        <div
                          key={step}
                          className="flex items-center justify-between rounded-lg bg-white px-3 py-2 text-xs"
                        >
                          <span className="font-medium text-[#26352C]">
                            <span className="mr-2 tabular-nums text-[#174D35]/70">0{idx + 1}</span>
                            {step}
                          </span>
                          <Check className="h-3.5 w-3.5 text-[#174D35]" />
                        </div>
                      )
                    )}
                  </div>
                )}

                {activeTab === 'check' && (
                  <div className="space-y-3">
                    <div className="rounded-xl bg-white p-3">
                      <p className="text-[11px] font-medium text-[#26352C]/60">
                        Selected Combination
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#26352C]">
                        Vitamin C Serum + Niacinamide + Cream
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#A8BBA3] bg-white p-3">
                      <p className="text-xs font-semibold text-[#174D35]">
                        Cosmetic Compatibility Guidance
                      </p>
                      <ul className="mt-1.5 space-y-1 text-xs text-[#26352C]/80">
                        <li>• Review product instructions</li>
                        <li>• Apply thinnest to richest texture</li>
                        <li>• Monitor skin comfort when introducing actives</li>
                      </ul>
                    </div>
                    <p className="text-[11px] text-[#26352C]/60">
                      Informational cosmetic guidance only — not medical advice.
                    </p>
                  </div>
                )}

                {activeTab === 'progress' && (
                  <div className="space-y-3">
                    <div className="rounded-xl bg-white p-3">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold text-[#174D35]">4-Week Check-In</p>
                        <span className="text-[11px] tabular-nums text-[#26352C]/60">Week 3</span>
                      </div>
                      <div className="mt-2.5 grid grid-cols-4 gap-1.5">
                        {['W1', 'W2', 'W3', 'W4'].map((w, i) => (
                          <div
                            key={w}
                            className={`rounded-lg py-2 text-center text-[11px] font-semibold tabular-nums ${
                              i <= 2
                                ? 'bg-[#174D35] text-white'
                                : 'border border-[#26352C]/15 bg-[#F7F5EE] text-[#26352C]/60'
                            }`}
                          >
                            {w}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-xl bg-white p-3">
                      <p className="text-[11px] font-medium text-[#26352C]/60">Mina’s Note</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#26352C]/85">
                        “Routine feels lighter in humid weather. Keeping evening moisturizer
                        consistent.”
                      </p>
                    </div>
                    <p className="text-[11px] text-[#26352C]/65">
                      Photos are optional and require explicit consent.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Mobile / Tablet fallback grid for the 4 concept labels */}
            <div className="mt-5 grid w-full max-w-[330px] grid-cols-2 gap-2 lg:hidden">
              {PHONE_TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                    activeTab === t.id
                      ? 'border-[#174D35] bg-[#174D35] text-white'
                      : 'border-[#26352C]/15 bg-white text-[#26352C]'
                  }`}
                >
                  {t.id === 'insights' && 'AI Skin Insights'}
                  {t.id === 'routine' && 'Smart Routine'}
                  {t.id === 'check' && 'Product Compatibility'}
                  {t.id === 'progress' && 'Progress Tracking'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
