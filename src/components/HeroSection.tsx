import { useState } from 'react';
import {
  ArrowDownRight,
  CalendarCheck,
  MessageSquareText,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

type HeroPanel = 'analysis' | 'routine' | 'chat' | 'progress';

const HERO_BG = '/src/assets/images/hero_jeju_botanical_1796300629314.jpg';
const SERUM_IMG = '/src/assets/images/product_green_tea_serum_1796300629714.jpg';

export function HeroSection() {
  const [activePanel, setActivePanel] = useState<HeroPanel>('analysis');
  const [bgFailed, setBgFailed] = useState(false);
  const [serumFailed, setSerumFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#25332B]/10 bg-[#F8F7F1]"
    >
      {/* Botanical backdrop + subtle digital particle grid */}
      <div className="pointer-events-none absolute inset-0">
        {!bgFailed ? (
          <img
            src={HERO_BG}
            alt="Jeju botanical green tea foliage in soft daylight"
            referrerPolicy="no-referrer"
            onError={() => setBgFailed(true)}
            className="h-full w-full object-cover opacity-20"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#E9E3D7] via-[#F8F7F1] to-[#A8BDA7]/35" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F8F7F1] via-[#F8F7F1]/90 to-[#F8F7F1]/75" />

        {/* Subtle flowing digital particles SVG */}
        <svg
          aria-hidden="true"
          className="absolute inset-0 h-full w-full opacity-35"
          viewBox="0 0 1200 700"
          fill="none"
        >
          <path
            d="M 540 160 C 720 120, 880 260, 1120 180"
            stroke="#286B4A"
            strokeWidth="1.2"
            className="animate-dash-flow"
          />
          <path
            d="M 500 460 C 700 520, 920 390, 1160 470"
            stroke="#A8BDA7"
            strokeWidth="1.2"
            className="animate-dash-flow"
          />
          <circle cx="620" cy="148" r="3" fill="#286B4A" />
          <circle cx="885" cy="212" r="2.5" fill="#153F2E" />
          <circle cx="715" cy="485" r="3" fill="#286B4A" />
          <circle cx="1020" cy="432" r="2.5" fill="#153F2E" />
        </svg>
      </div>

      <div className="relative mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-6 py-14 lg:grid-cols-12 lg:py-20">
        {/* Left: Core Product Identity */}
        <div className="lg:col-span-5">
          <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-[#286B4A]">
            <span>Innisfree Conceptual Prototype</span>
            <span aria-hidden="true">·</span>
            <span>Simulated Product Interface</span>
          </div>

          <h1 className="font-display text-[clamp(2.5rem,4.8vw,4rem)] font-bold leading-[1.04] tracking-tight text-[#153F2E]">
            AI-SIPS
          </h1>

          <p className="mt-3 font-display text-xl font-semibold leading-snug text-[#25332B] sm:text-2xl">
            Your Personal AI Skincare Intelligence.
          </p>

          <p className="mt-4 max-w-md text-base leading-relaxed text-[#25332B]/85">
            Understand your skin. Build your routine. Make smarter skincare decisions.
          </p>

          {/* Three small labels */}
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-[#25332B]/10 py-3 text-xs font-semibold text-[#153F2E]">
            <span>Personalized Skincare</span>
            <span aria-hidden="true" className="text-[#A8BDA7]">
              /
            </span>
            <span>AI-Powered Guidance</span>
            <span aria-hidden="true" className="text-[#A8BDA7]">
              /
            </span>
            <span>Intelligent Routine Management</span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#mind-map"
              className="inline-flex items-center gap-2 rounded-xl bg-[#153F2E] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#286B4A]"
            >
              <span>Explore AI-SIPS</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href="#assistant-interface"
              className="inline-flex items-center rounded-xl border border-[#25332B]/20 bg-white/85 px-5 py-3.5 text-sm font-medium text-[#25332B] transition-colors duration-150 hover:border-[#153F2E] hover:text-[#153F2E]"
            >
              Try Assistant Preview
            </a>
          </div>
        </div>

        {/* Right: Smartphone + Surrounding Floating Visual Elements */}
        <div className="relative lg:col-span-7">
          <div className="relative mx-auto flex max-w-[600px] flex-col items-center justify-center py-4">
            {/* Floating Visual 1: Skin Analysis Visualization (Top Left) */}
            <button
              type="button"
              onClick={() => setActivePanel('analysis')}
              className={`animate-float-slow hidden lg:flex lg:absolute lg:left-0 lg:top-6 lg:z-20 w-52 flex-col rounded-2xl border p-3.5 text-left backdrop-blur-md transition-all duration-150 ${
                activePanel === 'analysis'
                  ? 'border-[#153F2E] bg-[#153F2E] text-white shadow-lg'
                  : 'border-[#25332B]/12 bg-white/88 text-[#25332B] shadow-md hover:border-[#286B4A]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold">Skin Analysis</span>
                <Sparkles className="h-3.5 w-3.5 opacity-80" />
              </div>
              <div className="mt-2 grid grid-cols-3 gap-1.5 text-[10px]">
                <div className="rounded-md bg-black/8 px-2 py-1 text-center">Hydration</div>
                <div className="rounded-md bg-black/8 px-2 py-1 text-center">Barrier</div>
                <div className="rounded-md bg-black/8 px-2 py-1 text-center">Texture</div>
              </div>
            </button>

            {/* Floating Visual 2: Skincare Product Bottle + Ingredient Molecule (Top Right) */}
            <div className="hidden lg:flex lg:absolute lg:right-0 lg:top-4 lg:z-20 flex-col gap-3">
              <div className="flex items-center gap-3 rounded-2xl border border-[#25332B]/12 bg-white/90 p-2.5 shadow-md backdrop-blur-md">
                <div className="h-12 w-12 overflow-hidden rounded-xl bg-[#E9E3D7]">
                  {!serumFailed ? (
                    <img
                      src={SERUM_IMG}
                      alt="Green Tea botanical serum bottle"
                      referrerPolicy="no-referrer"
                      onError={() => setSerumFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : null}
                </div>
                <div className="pr-2">
                  <p className="text-[11px] font-bold text-[#153F2E]">Green Tea Serum</p>
                  <p className="text-[10px] text-[#25332B]/70">Hydration Focus</p>
                </div>
              </div>

              {/* Ingredient Molecule SVG Card */}
              <div className="flex items-center gap-2.5 self-end rounded-2xl border border-[#A8BDA7]/60 bg-white/88 px-3.5 py-2.5 shadow-sm backdrop-blur-md">
                <svg
                  aria-hidden="true"
                  width="34"
                  height="28"
                  viewBox="0 0 34 28"
                  fill="none"
                  className="shrink-0"
                >
                  <polygon
                    points="10,4 18,8 18,17 10,21 2,17 2,8"
                    stroke="#286B4A"
                    strokeWidth="1.5"
                  />
                  <line x1="18" y1="12" x2="25" y2="12" stroke="#153F2E" strokeWidth="1.5" />
                  <circle cx="28" cy="12" r="4" stroke="#153F2E" strokeWidth="1.5" />
                </svg>
                <div>
                  <p className="text-[10px] font-semibold text-[#153F2E]">Ingredient Lab</p>
                  <p className="text-[10px] text-[#25332B]/70">Niacinamide · HA</p>
                </div>
              </div>
            </div>

            {/* Floating Visual 3: Routine Card (Middle Left) */}
            <button
              type="button"
              onClick={() => setActivePanel('routine')}
              className={`hidden lg:flex lg:absolute lg:-left-2 lg:bottom-28 lg:z-20 w-48 flex-col rounded-2xl border p-3.5 text-left backdrop-blur-md transition-all duration-150 ${
                activePanel === 'routine'
                  ? 'border-[#153F2E] bg-[#153F2E] text-white shadow-lg'
                  : 'border-[#25332B]/12 bg-white/88 text-[#25332B] shadow-md hover:border-[#286B4A]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold">AM / PM Routine</span>
                <CalendarCheck className="h-3.5 w-3.5 opacity-80" />
              </div>
              <p className="mt-1.5 text-[11px] opacity-85">
                Cleanser → Toner → Serum → Cream → SPF
              </p>
            </button>

            {/* Floating Visual 4: Skin Progress Indicator (Bottom Left) */}
            <button
              type="button"
              onClick={() => setActivePanel('progress')}
              className={`hidden lg:flex lg:absolute lg:left-6 lg:bottom-4 lg:z-20 w-48 items-center justify-between rounded-2xl border px-3.5 py-2.5 text-left backdrop-blur-md transition-all duration-150 ${
                activePanel === 'progress'
                  ? 'border-[#153F2E] bg-[#153F2E] text-white shadow-lg'
                  : 'border-[#25332B]/12 bg-white/88 text-[#25332B] shadow-md hover:border-[#286B4A]'
              }`}
            >
              <div>
                <p className="text-[11px] font-semibold">Progress Tracker</p>
                <p className="text-[10px] tabular-nums opacity-80">Week 1 → Week 4</p>
              </div>
              <TrendingUp className="h-4 w-4 opacity-85" />
            </button>

            {/* Floating Visual 5: AI Assistant Chat Bubble (Bottom Right) */}
            <button
              type="button"
              onClick={() => setActivePanel('chat')}
              className={`hidden lg:flex lg:absolute lg:right-0 lg:bottom-14 lg:z-20 w-56 flex-col rounded-2xl border p-3.5 text-left backdrop-blur-md transition-all duration-150 ${
                activePanel === 'chat'
                  ? 'border-[#153F2E] bg-[#153F2E] text-white shadow-lg'
                  : 'border-[#25332B]/12 bg-white/90 text-[#25332B] shadow-md hover:border-[#286B4A]'
              }`}
            >
              <div className="flex items-center gap-1.5 text-[11px] font-semibold">
                <MessageSquareText className="h-3.5 w-3.5" />
                <span>AI-SIPS Assistant</span>
              </div>
              <p className="mt-1 text-[11px] leading-snug opacity-85">
                “Let’s check your cleansing and moisturizing steps.”
              </p>
            </button>

            {/* Center Smartphone Mockup */}
            <div className="relative z-10 w-full max-w-[320px] rounded-[36px] border-[7px] border-[#25332B] bg-white p-4 shadow-2xl">
              <div className="mx-auto mb-3 h-1.5 w-14 rounded-full bg-[#25332B]/15" />

              {/* App Top Bar */}
              <div className="flex items-center justify-between border-b border-[#25332B]/10 pb-3">
                <div>
                  <p className="text-[11px] text-[#25332B]/65">Good morning, Mina</p>
                  <p className="font-display text-sm font-bold text-[#153F2E]">
                    AI-SIPS Dashboard
                  </p>
                </div>
                <span className="text-[10px] font-semibold text-[#286B4A]">Sample UI</span>
              </div>

              {/* Interactive Screen Switcher */}
              <div className="mt-3 grid grid-cols-4 gap-1 rounded-lg bg-[#F8F7F1] p-1">
                {(['analysis', 'routine', 'chat', 'progress'] as HeroPanel[]).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActivePanel(tab)}
                    className={`rounded-md py-1.5 text-[10px] font-semibold capitalize transition-colors ${
                      activePanel === tab
                        ? 'bg-[#153F2E] text-white'
                        : 'text-[#25332B]/70 hover:text-[#25332B]'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Phone Main Viewport */}
              <div className="mt-3.5 min-h-[290px] rounded-2xl bg-[#F8F7F1] p-3.5">
                {activePanel === 'analysis' && (
                  <div className="space-y-3">
                    <div className="rounded-xl bg-white p-3">
                      <p className="text-[10px] font-semibold text-[#286B4A]">
                        My Skin Profile · Self-Reported
                      </p>
                      <p className="mt-1 text-xs font-bold text-[#25332B]">
                        Dryness &amp; Uneven Texture Focus
                      </p>
                      <div className="mt-2.5 space-y-1.5">
                        {[
                          { label: 'Hydration Support', value: 'High Priority' },
                          { label: 'Texture Preference', value: 'Lightweight' },
                          { label: 'Sensitivity Note', value: 'Post-cleanse mildness' },
                        ].map((row) => (
                          <div
                            key={row.label}
                            className="flex items-center justify-between rounded-lg bg-[#F8F7F1] px-2.5 py-1.5 text-[11px]"
                          >
                            <span className="text-[#25332B]/75">{row.label}</span>
                            <span className="font-semibold text-[#153F2E]">{row.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-xl bg-[#153F2E] p-3 text-white">
                      <p className="text-[10px] text-[#A8BDA7]">AI Guidance</p>
                      <p className="mt-0.5 text-xs leading-relaxed">
                        Apply hydrating serum onto damp skin before sealing with barrier cream.
                      </p>
                    </div>
                  </div>
                )}

                {activePanel === 'routine' && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#153F2E]">Morning Sequence</span>
                      <span className="tabular-nums text-[11px] text-[#25332B]/65">5 steps</span>
                    </div>
                    {['Cleanser', 'Toner', 'Serum', 'Moisturizer', 'Sunscreen'].map((step, i) => (
                      <div
                        key={step}
                        className="flex items-center justify-between rounded-xl bg-white px-3 py-2 text-xs"
                      >
                        <span className="font-medium text-[#25332B]">
                          <span className="mr-2 tabular-nums text-[#286B4A]">0{i + 1}</span>
                          {step}
                        </span>
                        <span className="text-[10px] font-medium text-[#286B4A]">Planned</span>
                      </div>
                    ))}
                  </div>
                )}

                {activePanel === 'chat' && (
                  <div className="space-y-2.5">
                    <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-[#E9E3D7] px-3 py-2 text-xs text-[#25332B]">
                      My skin feels dry recently. What should I do?
                    </div>
                    <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-white px-3 py-2.5 text-xs leading-relaxed text-[#25332B]">
                      Let’s review your current routine. Do you notice dryness mainly after
                      cleansing?
                    </div>
                    <div className="ml-auto max-w-[75%] rounded-2xl rounded-tr-sm bg-[#E9E3D7] px-3 py-2 text-xs text-[#25332B]">
                      Mostly after cleansing.
                    </div>
                    <div className="rounded-xl bg-[#153F2E] px-3 py-2.5 text-[11px] leading-relaxed text-white">
                      Let’s check your cleanser &amp; moisturizing steps together.
                    </div>
                  </div>
                )}

                {activePanel === 'progress' && (
                  <div className="space-y-3">
                    <div className="rounded-xl bg-white p-3">
                      <p className="text-xs font-bold text-[#153F2E]">My Skincare Journey</p>
                      <div className="mt-2.5 grid grid-cols-4 gap-1.5">
                        {['W1', 'W2', 'W3', 'W4'].map((w, idx) => (
                          <div
                            key={w}
                            className={`rounded-lg py-2 text-center text-[11px] font-semibold tabular-nums ${
                              idx < 3
                                ? 'bg-[#153F2E] text-white'
                                : 'bg-[#F8F7F1] text-[#25332B]/65'
                            }`}
                          >
                            {w}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-xl bg-white p-3 text-xs leading-relaxed text-[#25332B]/85">
                      Week 3: Recorded a progress check-in after updating morning moisturizer.
                    </div>
                    <p className="text-[10px] text-[#25332B]/65">
                      Progress photos are optional and require customer consent.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
