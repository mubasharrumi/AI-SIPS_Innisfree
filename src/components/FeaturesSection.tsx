import { useState } from 'react';
import {
  Bell,
  CalendarCheck,
  Camera,
  Check,
  ChevronDown,
  ChevronUp,
  FlaskConical,
  Network,
  ShoppingBag,
  Users,
} from 'lucide-react';

const SERUM_IMAGE = '/src/assets/images/product_green_tea_serum_1796300629714.jpg';
const JOURNAL_IMAGE = '/src/assets/images/journey_mina_skincare_1796300629797.jpg';

const INITIAL_AM_STEPS = [
  { id: 'am-cleanser', step: 'Cleanser', product: 'Green Tea Amino Hydrating Cleanser', done: true },
  { id: 'am-toner', step: 'Toner', product: 'Hyaluronic Balancing Toner', done: true },
  { id: 'am-serum', step: 'Serum', product: 'Green Tea Seed Hyaluronic Serum', done: true },
  { id: 'am-moisturizer', step: 'Moisturizer', product: 'Soothing Gel Cream', done: false },
  { id: 'am-sunscreen', step: 'Sunscreen', product: 'Daily Mild UV Essence SPF 50+', done: false },
];

const INITIAL_PM_STEPS = [
  { id: 'pm-cleanser', step: 'Cleanser', product: 'Green Tea Amino Hydrating Cleanser', done: true },
  { id: 'pm-toner', step: 'Toner', product: 'Hyaluronic Balancing Toner', done: true },
  { id: 'pm-serum', step: 'Serum', product: 'Bija Cica Relief Serum', done: false },
  { id: 'pm-moisturizer', step: 'Moisturizer', product: 'Barrier Recovery Cream', done: false },
];

const COMPATIBILITY_PRODUCTS = [
  { id: 'vitc', name: 'Vitamin C Serum', category: 'Antioxidant' },
  { id: 'niacinamide', name: 'Niacinamide Serum', category: 'Tone & Pore Care' },
  { id: 'moisturizer', name: 'Moisturizer', category: 'Barrier Support' },
  { id: 'aha', name: 'AHA/BHA Exfoliating Toner', category: 'Exfoliant' },
  { id: 'retinol', name: 'Retinol Night Cream', category: 'Retinoid' },
];

const JOURNAL_WEEKS = [
  {
    week: 'Week 1',
    concern: 'Cheek tightness & surface dehydration',
    consistency: '5 / 7 days logged',
    note: 'Baseline check-in: Started gentle morning hydration routine with sunscreen.',
    photoLabel: 'Optional Day 1 baseline check-in',
  },
  {
    week: 'Week 2',
    concern: 'Cheek tightness & surface dehydration',
    consistency: '6 / 7 days logged',
    note: 'Swapped heavier night cream for lighter barrier gel; comfort improved after cleansing.',
    photoLabel: 'Optional Week 2 morning lighting check-in',
  },
  {
    week: 'Week 3',
    concern: 'Cheek tightness & surface dehydration',
    consistency: '6 / 7 days logged',
    note: 'Serum layers smoothly beneath daily SPF with no pilling reported.',
    photoLabel: 'Optional Week 3 routine consistency log',
  },
  {
    week: 'Week 4',
    concern: 'Ongoing seasonal hydration maintenance',
    consistency: '7 / 7 days logged',
    note: 'Consistent routine established; ready for monthly check-in summary.',
    photoLabel: 'Optional Week 4 summary snapshot',
  },
];

const CRM_CHANNELS = [
  {
    id: 'app',
    label: 'Mobile App',
    syncNote: 'Captures consented routine logs, check-ins, and replenishment reminder preferences.',
  },
  {
    id: 'website',
    label: 'Website',
    syncNote: 'Displays saved routine steps and ingredient compatibility context while browsing.',
  },
  {
    id: 'service',
    label: 'Customer Service',
    syncNote: 'Equips advisors with consented routine history so customers never repeat details.',
  },
  {
    id: 'crm',
    label: 'CRM',
    syncNote: 'Maintains a unified, consent-governed profile across preferences and purchase history.',
  },
];

export function FeaturesSection() {
  // Feature 01 state: Routine Memory
  const [routinePeriod, setRoutinePeriod] = useState<'AM' | 'PM'>('AM');
  const [amSteps, setAmSteps] = useState(INITIAL_AM_STEPS);
  const [pmSteps, setPmSteps] = useState(INITIAL_PM_STEPS);
  const [routineHistoryNote, setRoutineHistoryNote] = useState(
    'Last recorded update: Added Daily Mild UV Essence to Morning Routine.'
  );

  // Feature 02 state: Compatibility Checker
  const [selectedProducts, setSelectedProducts] = useState<string[]>([
    'vitc',
    'niacinamide',
    'moisturizer',
  ]);

  // Feature 03 state: Progress Journal
  const [activeWeekIdx, setActiveWeekIdx] = useState(2);
  const [photoConsent, setPhotoConsent] = useState(true);
  const [journalImgFailed, setJournalImgFailed] = useState(false);

  // Feature 04 state: Smart Replenishment
  const [replenishOptIn, setReplenishOptIn] = useState(true);
  const [replenishPanelOpen, setReplenishPanelOpen] = useState(false);
  const [replenishChoice, setReplenishChoice] = useState<string | null>(null);
  const [serumImgFailed, setSerumImgFailed] = useState(false);

  // Feature 05 state: Connected CRM Assistant
  const [activeChannelId, setActiveChannelId] = useState('app');

  // Expandable concept explanation state
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedCard((prev) => (prev === id ? null : id));
  };

  const toggleRoutineStep = (id: string) => {
    if (routinePeriod === 'AM') {
      setAmSteps((prev) => prev.map((s) => (s.id === id ? { ...s, done: !s.done } : s)));
    } else {
      setPmSteps((prev) => prev.map((s) => (s.id === id ? { ...s, done: !s.done } : s)));
    }
  };

  const recordSampleChange = () => {
    setPmSteps((prev) =>
      prev.map((s) =>
        s.step === 'Serum'
          ? {
              ...s,
              product:
                s.product === 'Bija Cica Relief Serum'
                  ? 'Retinol Cica Repair Ampoule (2x/week)'
                  : 'Bija Cica Relief Serum',
            }
          : s
      )
    );
    setRoutineHistoryNote('Logged product change in Evening Serum step — saved to Routine Memory.');
  };

  const toggleProductSelection = (id: string) => {
    setSelectedProducts((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Simulated cosmetic compatibility guidance based on selected products
  const hasVitC = selectedProducts.includes('vitc');
  const hasAha = selectedProducts.includes('aha');
  const hasRetinol = selectedProducts.includes('retinol');

  const compatibilityNotes: string[] = [
    'Review product instructions.',
    'Check formulation-specific compatibility.',
    'Follow recommended usage order.',
  ];
  if (hasVitC && hasAha) {
    compatibilityNotes.push(
      'Alternating Vitamin C and AHA/BHA across different times of day may help reduce surface sensitivity.'
    );
  }
  if (hasRetinol && (hasVitC || hasAha)) {
    compatibilityNotes.push(
      'Consider using Retinol Night Cream on separate evenings from strong exfoliating acids or Vitamin C.'
    );
  }

  const activeWeek = JOURNAL_WEEKS[activeWeekIdx];
  const activeChannel =
    CRM_CHANNELS.find((c) => c.id === activeChannelId) ?? CRM_CHANNELS[0];
  const activeSteps = routinePeriod === 'AM' ? amSteps : pmSteps;

  return (
    <section id="features" className="border-b border-[#26352C]/10 bg-[#F7F5EE] py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#174D35]">
              Section 03 · Interactive Feature Prototypes
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#26352C] sm:text-4xl">
              Explore the Five Core AI-SIPS Features
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#26352C]/80">
              Try each simulated interface below—toggle routines, test ingredient combinations,
              explore progress check-ins, and preview replenishment and CRM syncing.
            </p>
          </div>
          <p className="text-xs font-medium text-[#26352C]/65">
            Simulated Sample Interfaces · No Live Database Connection
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* FEATURE 01 — Routine Memory (col-span-6) */}
          <article className="flex flex-col justify-between rounded-2xl border border-[#26352C]/10 bg-white p-6 lg:col-span-6">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F7F5EE] text-[#174D35]">
                    <CalendarCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tabular-nums text-[#174D35]">Feature 01</p>
                    <h3 className="font-display text-xl font-bold text-[#26352C]">
                      Routine Memory
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleExpand('f1')}
                  aria-expanded={expandedCard === 'f1'}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#174D35] hover:underline whitespace-nowrap shrink-0"
                >
                  <span>{expandedCard === 'f1' ? 'Hide rationale' : 'Concept details'}</span>
                  {expandedCard === 'f1' ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#26352C]/80">
                Stores the customer’s skincare routine and records product changes over time.
              </p>

              {expandedCard === 'f1' && (
                <div className="mt-3 rounded-xl bg-[#E8E1D5]/55 p-3.5 text-xs leading-relaxed text-[#26352C]/85">
                  Instead of asking customers to re-enter their routine on every visit, Routine
                  Memory keeps an accurate history of morning and evening steps and logs product
                  swaps as skin needs change seasonally.
                </div>
              )}

              {/* Interactive Sample Interface */}
              <div className="mt-5 rounded-2xl border border-[#26352C]/10 bg-[#F7F5EE] p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div
                    role="tablist"
                    aria-label="AM or PM routine"
                    className="inline-flex rounded-lg bg-[#E8E1D5]/80 p-1"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={routinePeriod === 'AM'}
                      onClick={() => setRoutinePeriod('AM')}
                      className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        routinePeriod === 'AM'
                          ? 'bg-[#174D35] text-white'
                          : 'text-[#26352C]/75 hover:text-[#26352C]'
                      }`}
                    >
                      Morning Routine
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={routinePeriod === 'PM'}
                      onClick={() => setRoutinePeriod('PM')}
                      className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        routinePeriod === 'PM'
                          ? 'bg-[#174D35] text-white'
                          : 'text-[#26352C]/75 hover:text-[#26352C]'
                      }`}
                    >
                      Evening Routine
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={recordSampleChange}
                    className="rounded-lg border border-[#174D35]/25 bg-white px-3 py-1.5 text-xs font-medium text-[#174D35] transition-colors hover:bg-[#174D35] hover:text-white whitespace-nowrap"
                  >
                    Simulate Product Swap
                  </button>
                </div>

                <ul className="mt-3.5 space-y-2">
                  {activeSteps.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => toggleRoutineStep(item.id)}
                        className="flex w-full items-center justify-between rounded-xl bg-white px-3.5 py-2.5 text-left transition-colors hover:bg-white/80"
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-xs ${
                              item.done
                                ? 'border-[#174D35] bg-[#174D35] text-white'
                                : 'border-[#26352C]/25 bg-white text-transparent'
                            }`}
                          >
                            <Check className="h-3.5 w-3.5" />
                          </span>
                          <div>
                            <p className="text-xs font-semibold text-[#26352C]">{item.step}</p>
                            <p className="text-[11px] text-[#26352C]/65">{item.product}</p>
                          </div>
                        </div>
                        <span className="text-[11px] font-medium text-[#174D35]">
                          {item.done ? 'Logged' : 'Pending'}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>

                <p className="mt-3 text-[11px] text-[#26352C]/70">{routineHistoryNote}</p>
              </div>
            </div>
          </article>

          {/* FEATURE 02 — Ingredient Compatibility Checker (col-span-6) */}
          <article className="flex flex-col justify-between rounded-2xl border border-[#26352C]/10 bg-white p-6 lg:col-span-6">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F7F5EE] text-[#174D35]">
                    <FlaskConical className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tabular-nums text-[#174D35]">Feature 02</p>
                    <h3 className="font-display text-xl font-bold text-[#26352C]">
                      Ingredient Compatibility Checker
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleExpand('f2')}
                  aria-expanded={expandedCard === 'f2'}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#174D35] hover:underline whitespace-nowrap shrink-0"
                >
                  <span>{expandedCard === 'f2' ? 'Hide rationale' : 'Concept details'}</span>
                  {expandedCard === 'f2' ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#26352C]/80">
                Checks selected product ingredients and highlights potential compatibility concerns
                or usage-order considerations.
              </p>

              {expandedCard === 'f2' && (
                <div className="mt-3 rounded-xl bg-[#E8E1D5]/55 p-3.5 text-xs leading-relaxed text-[#26352C]/85">
                  Helps shoppers understand how active ingredients interact before buying a new
                  product, encouraging safer layering and fewer product returns caused by misuse.
                </div>
              )}

              {/* Interactive Sample Interface */}
              <div className="mt-5 rounded-2xl border border-[#26352C]/10 bg-[#F7F5EE] p-4">
                <p className="text-xs font-semibold text-[#174D35]">
                  Select Products to Compare (Simulated)
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {COMPATIBILITY_PRODUCTS.map((prod) => {
                    const active = selectedProducts.includes(prod.id);
                    return (
                      <button
                        key={prod.id}
                        type="button"
                        onClick={() => toggleProductSelection(prod.id)}
                        aria-pressed={active}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                          active
                            ? 'border-[#174D35] bg-[#174D35] text-white'
                            : 'border-[#26352C]/15 bg-white text-[#26352C] hover:border-[#174D35]'
                        }`}
                      >
                        {prod.name}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 rounded-xl bg-white p-4">
                  <div className="flex items-center justify-between gap-2 border-b border-[#26352C]/10 pb-2.5">
                    <p className="text-xs font-bold text-[#174D35]">
                      AI Result · {selectedProducts.length} Selected
                    </p>
                    <span className="text-[11px] font-medium text-[#26352C]/65">
                      Cosmetic Guidance
                    </span>
                  </div>

                  {selectedProducts.length === 0 ? (
                    <p className="mt-3 text-xs text-[#26352C]/70">
                      Select one or more sample products above to preview usage-order guidance.
                    </p>
                  ) : (
                    <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#26352C]/85">
                      {compatibilityNotes.map((note) => (
                        <li key={note} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#174D35]" />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <p className="mt-3 text-[11px] font-medium text-[#26352C]/70">
                  Important: Presented as general cosmetic guidance only, not medical advice or a
                  diagnosis.
                </p>
              </div>
            </div>
          </article>

          {/* FEATURE 03 — AI Progress Journal (col-span-6) */}
          <article className="flex flex-col justify-between rounded-2xl border border-[#26352C]/10 bg-white p-6 lg:col-span-6">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F7F5EE] text-[#174D35]">
                    <Camera className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tabular-nums text-[#174D35]">Feature 03</p>
                    <h3 className="font-display text-xl font-bold text-[#26352C]">
                      AI Progress Journal
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleExpand('f3')}
                  aria-expanded={expandedCard === 'f3'}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#174D35] hover:underline whitespace-nowrap shrink-0"
                >
                  <span>{expandedCard === 'f3' ? 'Hide rationale' : 'Concept details'}</span>
                  {expandedCard === 'f3' ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#26352C]/80">
                Allows customers to record skincare progress through optional check-ins and
                photos.
              </p>

              {expandedCard === 'f3' && (
                <div className="mt-3 rounded-xl bg-[#E8E1D5]/55 p-3.5 text-xs leading-relaxed text-[#26352C]/85">
                  Gives customers a calm, structured record of routine consistency and skin comfort
                  over weeks—encouraging realistic expectations rather than instant-miracle claims.
                </div>
              )}

              {/* Interactive Sample Interface */}
              <div className="mt-5 rounded-2xl border border-[#26352C]/10 bg-[#F7F5EE] p-4">
                {/* Week 1 -> Week 4 Timeline */}
                <div
                  role="tablist"
                  aria-label="Progress journal weeks"
                  className="grid grid-cols-4 gap-1.5 rounded-lg bg-[#E8E1D5]/80 p-1"
                >
                  {JOURNAL_WEEKS.map((w, idx) => (
                    <button
                      key={w.week}
                      type="button"
                      role="tab"
                      aria-selected={activeWeekIdx === idx}
                      onClick={() => setActiveWeekIdx(idx)}
                      className={`rounded-md py-1.5 text-xs font-semibold tabular-nums transition-colors ${
                        activeWeekIdx === idx
                          ? 'bg-[#174D35] text-white'
                          : 'text-[#26352C]/75 hover:text-[#26352C]'
                      }`}
                    >
                      {w.week}
                    </button>
                  ))}
                </div>

                <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-12">
                  <div className="space-y-2.5 rounded-xl bg-white p-3.5 sm:col-span-7">
                    <div>
                      <p className="text-[11px] font-medium text-[#26352C]/60">
                        Selected Skin Concern
                      </p>
                      <p className="text-xs font-semibold text-[#26352C]">{activeWeek.concern}</p>
                    </div>
                    <div>
                      <p className="text-[11px] font-medium text-[#26352C]/60">
                        Routine Consistency
                      </p>
                      <p className="text-xs font-semibold tabular-nums text-[#174D35]">
                        {activeWeek.consistency}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-medium text-[#26352C]/60">Progress Notes</p>
                      <p className="text-xs leading-relaxed text-[#26352C]/85">{activeWeek.note}</p>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between rounded-xl bg-white p-3 sm:col-span-5">
                    {photoConsent && !journalImgFailed ? (
                      <div className="relative h-28 overflow-hidden rounded-lg bg-[#E8E1D5]">
                        <img
                          src={JOURNAL_IMAGE}
                          alt="Customer applying skincare essence during morning routine"
                          referrerPolicy="no-referrer"
                          onError={() => setJournalImgFailed(true)}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="flex h-28 flex-col items-center justify-center rounded-lg border border-dashed border-[#26352C]/20 bg-[#F7F5EE] p-2 text-center">
                        <Camera className="h-5 w-5 text-[#174D35]/60" />
                        <p className="mt-1 text-[11px] text-[#26352C]/70">
                          {photoConsent ? activeWeek.photoLabel : 'Text-only check-in mode'}
                        </p>
                      </div>
                    )}

                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium text-[#26352C]/75">
                        Photo timeline
                      </span>
                      <button
                        type="button"
                        onClick={() => setPhotoConsent((prev) => !prev)}
                        aria-pressed={photoConsent}
                        className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                          photoConsent
                            ? 'bg-[#174D35] text-white'
                            : 'border border-[#26352C]/20 bg-[#F7F5EE] text-[#26352C]'
                        }`}
                      >
                        {photoConsent ? 'Consented' : 'Off'}
                      </button>
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-[11px] font-medium text-[#26352C]/70">
                  Privacy notice: Photos are optional and require customer consent.
                </p>
              </div>
            </div>
          </article>

          {/* FEATURE 04 — Smart Replenishment (col-span-6) */}
          <article className="flex flex-col justify-between rounded-2xl border border-[#26352C]/10 bg-white p-6 lg:col-span-6">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F7F5EE] text-[#174D35]">
                    <ShoppingBag className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tabular-nums text-[#174D35]">Feature 04</p>
                    <h3 className="font-display text-xl font-bold text-[#26352C]">
                      Smart Replenishment
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleExpand('f4')}
                  aria-expanded={expandedCard === 'f4'}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#174D35] hover:underline whitespace-nowrap shrink-0"
                >
                  <span>{expandedCard === 'f4' ? 'Hide rationale' : 'Concept details'}</span>
                  {expandedCard === 'f4' ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#26352C]/80">
                Estimates when skincare products may run out and sends optional reminders.
              </p>

              {expandedCard === 'f4' && (
                <div className="mt-3 rounded-xl bg-[#E8E1D5]/55 p-3.5 text-xs leading-relaxed text-[#26352C]/85">
                  Uses logged routine frequency and purchase dates (not guesswork spam) to nudge
                  customers only when a regularly used product is nearing completion.
                </div>
              )}

              {/* Interactive Sample Interface */}
              <div className="mt-5 rounded-2xl border border-[#26352C]/10 bg-[#F7F5EE] p-4">
                <div className="flex flex-col gap-4 rounded-xl bg-white p-4 sm:flex-row sm:items-center">
                  <div className="h-24 w-full shrink-0 overflow-hidden rounded-xl bg-[#E8E1D5] sm:w-28">
                    {!serumImgFailed ? (
                      <img
                        src={SERUM_IMAGE}
                        alt="Minimalist green glass skincare serum dropper bottle"
                        referrerPolicy="no-referrer"
                        onError={() => setSerumImgFailed(true)}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[#174D35]">
                        <ShoppingBag className="h-6 w-6" />
                      </div>
                    )}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#174D35]">
                      <Bell className="h-3.5 w-3.5" />
                      <span>Sample Replenishment Notification</span>
                    </div>
                    <p className="mt-1.5 font-display text-sm font-bold text-[#26352C]">
                      “Your Green Tea Serum may be running low.”
                    </p>
                    <p className="mt-1 text-xs text-[#26352C]/70">
                      Estimated from logged AM/PM routine cadence (sample simulation).
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setReplenishPanelOpen((prev) => !prev)}
                        className="rounded-lg bg-[#174D35] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#123d2a] whitespace-nowrap"
                      >
                        Explore Replenishment
                      </button>
                    </div>
                  </div>
                </div>

                {replenishPanelOpen && (
                  <div className="mt-3 rounded-xl border border-[#A8BBA3] bg-white p-3.5">
                    <p className="text-xs font-semibold text-[#174D35]">
                      Simulated Replenishment Options
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {[
                        'Standard 80mL Bottle',
                        'Eco Refill Pouch',
                        'Remind Me in 7 Days',
                      ].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setReplenishChoice(opt)}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                            replenishChoice === opt
                              ? 'border-[#174D35] bg-[#174D35] text-white'
                              : 'border-[#26352C]/15 bg-[#F7F5EE] text-[#26352C] hover:border-[#174D35]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {replenishChoice && (
                      <p className="mt-2.5 text-xs font-medium text-[#174D35]">
                        Simulated action selected: {replenishChoice} (no live checkout connected).
                      </p>
                    )}
                  </div>
                )}

                {/* Opt-in notification setting */}
                <div className="mt-3 flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5">
                  <div>
                    <p className="text-xs font-semibold text-[#26352C]">
                      Optional Replenishment Reminders
                    </p>
                    <p className="text-[11px] text-[#26352C]/65">
                      Opt-in notification setting controlled by the customer
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={replenishOptIn}
                    onClick={() => setReplenishOptIn((prev) => !prev)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      replenishOptIn
                        ? 'bg-[#174D35] text-white'
                        : 'border border-[#26352C]/20 bg-[#F7F5EE] text-[#26352C]'
                    }`}
                  >
                    {replenishOptIn ? 'Opted In' : 'Paused'}
                  </button>
                </div>
              </div>
            </div>
          </article>

          {/* FEATURE 05 — Connected CRM Assistant (full width col-span-12) */}
          <article className="rounded-2xl border border-[#26352C]/10 bg-white p-6 lg:col-span-12">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F7F5EE] text-[#174D35]">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold tabular-nums text-[#174D35]">Feature 05</p>
                  <h3 className="font-display text-xl font-bold text-[#26352C]">
                    Connected CRM Assistant
                  </h3>
                  <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[#26352C]/80">
                    Connects consented customer information across the Innisfree app, website, and
                    customer service channels.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleExpand('f5')}
                aria-expanded={expandedCard === 'f5'}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#174D35] hover:underline whitespace-nowrap shrink-0"
              >
                <span>{expandedCard === 'f5' ? 'Hide rationale' : 'Concept details'}</span>
                {expandedCard === 'f5' ? (
                  <ChevronUp className="h-3.5 w-3.5" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            {expandedCard === 'f5' && (
              <div className="mt-4 rounded-xl bg-[#E8E1D5]/55 p-4 text-xs leading-relaxed text-[#26352C]/85">
                Bridges digital touchpoints and human store advisors so customers receive coherent
                advice everywhere—without fragmented profiles or repeated skin questionnaires.
              </div>
            )}

            <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
              {/* Sample Customer Profile */}
              <div className="rounded-2xl border border-[#26352C]/10 bg-[#F7F5EE] p-5 lg:col-span-5">
                <p className="text-xs font-bold text-[#174D35]">
                  Sample Customer Profile · Mina (Simulated)
                </p>
                <dl className="mt-3.5 space-y-2.5 text-xs">
                  <div className="flex justify-between gap-4 border-b border-[#26352C]/10 pb-2">
                    <dt className="text-[#26352C]/65">Preferred products</dt>
                    <dd className="text-right font-medium text-[#26352C]">
                      Green Tea Serum, Barrier Cream
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#26352C]/10 pb-2">
                    <dt className="text-[#26352C]/65">Skincare interests</dt>
                    <dd className="text-right font-medium text-[#26352C]">
                      Hydration, gentle actives
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#26352C]/10 pb-2">
                    <dt className="text-[#26352C]/65">Saved routine</dt>
                    <dd className="text-right font-medium text-[#26352C]">
                      5-step AM / 4-step PM
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#26352C]/10 pb-2">
                    <dt className="text-[#26352C]/65">Purchase history</dt>
                    <dd className="text-right font-medium text-[#26352C]">
                      Serum (60 days ago), Cleanser
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#26352C]/65">Communication preferences</dt>
                    <dd className="text-right font-medium text-[#174D35]">
                      App reminders · Monthly email
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Interactive Omnichannel Diagram */}
              <div className="flex flex-col justify-between rounded-2xl border border-[#26352C]/10 bg-[#F7F5EE] p-5 lg:col-span-7">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold text-[#174D35]">
                    <Network className="h-4 w-4" />
                    <span>Interactive Channel Sync Diagram (Click any node)</span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 sm:flex-nowrap">
                    {CRM_CHANNELS.map((channel, index) => {
                      const active = channel.id === activeChannelId;
                      return (
                        <div key={channel.id} className="flex flex-1 items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setActiveChannelId(channel.id)}
                            aria-pressed={active}
                            className={`w-full rounded-xl border px-3 py-3 text-center text-xs font-semibold transition-colors whitespace-nowrap ${
                              active
                                ? 'border-[#174D35] bg-[#174D35] text-white'
                                : 'border-[#26352C]/15 bg-white text-[#26352C] hover:border-[#174D35]'
                            }`}
                          >
                            {channel.label}
                          </button>
                          {index < CRM_CHANNELS.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="hidden text-sm font-bold text-[#174D35] sm:inline"
                            >
                              ↔
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-4 rounded-xl bg-white p-4">
                    <p className="text-xs font-semibold text-[#174D35]">
                      {activeChannel.label} Role
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#26352C]/85">
                      {activeChannel.syncNote}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-[11px] font-medium text-[#26352C]/70">
                  Governance note: Customer information is used only according to explicit consent
                  and applicable privacy requirements.
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
