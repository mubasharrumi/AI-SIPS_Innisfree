import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Bell,
  CalendarCheck,
  Camera,
  Check,
  FlaskConical,
  GripVertical,
  RefreshCw,
  ScanFace,
  Sparkles,
} from 'lucide-react';

const PRODUCT_CLEANSER = '/src/assets/images/product_amino_cleanser_1796301090835.jpg';
const PRODUCT_SERUM = '/src/assets/images/product_green_tea_serum_1796300629714.jpg';
const PRODUCT_CREAM = '/src/assets/images/product_barrier_cream_1796301090788.jpg';
const JOURNEY_IMG = '/src/assets/images/journey_mina_skincare_1796300629797.jpg';

const SKIN_CONCERNS = ['Dryness', 'Uneven texture', 'Post-cleanse tightness', 'Dullness'];
const SKIN_TYPES = ['Self-reported: Combination', 'Self-reported: Dry', 'Self-reported: Sensitive'];

interface RoutineItem {
  id: string;
  step: string;
  product: string;
  altProduct: string;
  done: boolean;
}

const INITIAL_MORNING: RoutineItem[] = [
  {
    id: 'm1',
    step: 'Cleanser',
    product: 'Amino Mild Gel Cleanser',
    altProduct: 'Green Tea Foam Cleanser',
    done: true,
  },
  {
    id: 'm2',
    step: 'Toner',
    product: 'Hyaluronic Essence Toner',
    altProduct: 'Jeju Cherry Blossom Toner',
    done: true,
  },
  {
    id: 'm3',
    step: 'Serum',
    product: 'Green Tea Seed Serum',
    altProduct: 'Bija Cica Relief Serum',
    done: true,
  },
  {
    id: 'm4',
    step: 'Moisturizer',
    product: 'Soothing Barrier Gel Cream',
    altProduct: 'Ceramide Comfort Cream',
    done: false,
  },
  {
    id: 'm5',
    step: 'Sunscreen',
    product: 'Daily Mild UV Defense SPF 50+',
    altProduct: 'Tone-Up Mineral Sunscreen',
    done: false,
  },
];

const INITIAL_EVENING: RoutineItem[] = [
  {
    id: 'e1',
    step: 'Cleanser',
    product: 'Amino Mild Gel Cleanser',
    altProduct: 'Calming Micellar Cleanser',
    done: true,
  },
  {
    id: 'e2',
    step: 'Toner',
    product: 'Hyaluronic Essence Toner',
    altProduct: 'Cica Balancing Toner',
    done: true,
  },
  {
    id: 'e3',
    step: 'Serum',
    product: 'Bija Cica Relief Serum',
    altProduct: 'Green Tea Seed Serum',
    done: false,
  },
  {
    id: 'e4',
    step: 'Moisturizer',
    product: 'Barrier Recovery Cream',
    altProduct: 'Overnight Hydration Mask',
    done: false,
  },
];

const PRODUCT_OPTIONS_A = [
  'Vitamin C Serum',
  'AHA/BHA Gentle Exfoliant',
  'Green Tea Seed Serum',
];
const PRODUCT_OPTIONS_B = [
  'Niacinamide Serum',
  'Retinol Night Ampoule',
  'Barrier Recovery Cream',
];

const JOURNEY_TIMELINE = [
  {
    week: 'Week 1',
    summary: 'Started new routine.',
    consistency: 72,
    note: 'Logged initial morning hydration routine and gentle cleanser swap.',
  },
  {
    week: 'Week 2',
    summary: 'Updated moisturizer.',
    consistency: 85,
    note: 'Switched to a lightweight gel-cream texture based on humidity.',
  },
  {
    week: 'Week 3',
    summary: 'Recorded a progress check-in.',
    consistency: 88,
    note: 'Skin felt calmer after cleansing; kept sunscreen consistent.',
  },
  {
    week: 'Week 4',
    summary: 'Reviewed routine consistency.',
    consistency: 92,
    note: 'Reviewed monthly routine patterns and adjusted evening serum cadence.',
  },
];

const RECOMMENDED_PRODUCTS = [
  {
    id: 'cleanser',
    name: 'Amino Mild Hydrating Cleanser',
    purpose: 'Gentle daily cleansing step',
    suitability:
      'Matches your preference for low-stripping cleansing after reporting post-cleanse dryness.',
    image: PRODUCT_CLEANSER,
    alt: 'Minimalist translucent green skincare cleanser pump bottle',
    reminder: 'Estimated replenishment: ~3 weeks',
  },
  {
    id: 'serum',
    name: 'Green Tea Seed Hyaluronic Serum',
    purpose: 'Lightweight moisture layering',
    suitability:
      'Aligns with your stated preference for lightweight products and morning hydration.',
    image: PRODUCT_SERUM,
    alt: 'Green glass skincare serum bottle on travertine stone',
    reminder: 'Estimated replenishment: ~10 days',
  },
  {
    id: 'cream',
    name: 'Botanical Barrier Comfort Cream',
    purpose: 'Soft barrier-supporting seal',
    suitability:
      'Chosen to complement your evening routine without heavy fragrance or greasy residue.',
    image: PRODUCT_CREAM,
    alt: 'Frosted ivory skincare cream jar with sage lid',
    reminder: 'Estimated replenishment: ~5 weeks',
  },
];

export function CapabilitiesSection() {
  // Module 01: Skin Intelligence
  const [skinType, setSkinType] = useState(SKIN_TYPES[0]);
  const [mainConcern, setMainConcern] = useState('Dryness');
  const [secondaryConcern, setSecondaryConcern] = useState('Uneven texture');
  const [texturePref, setTexturePref] = useState('Lightweight products');

  // Module 02: Routine Intelligence
  const [period, setPeriod] = useState<'AM' | 'PM'>('AM');
  const [amList, setAmList] = useState<RoutineItem[]>(INITIAL_MORNING);
  const [pmList, setPmList] = useState<RoutineItem[]>(INITIAL_EVENING);
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  // Module 03: Ingredient Intelligence
  const [productA, setProductA] = useState('Vitamin C Serum');
  const [productB, setProductB] = useState('Niacinamide Serum');

  // Module 04: Progress Intelligence
  const [selectedWeekIdx, setSelectedWeekIdx] = useState(2);
  const [photoConsent, setPhotoConsent] = useState(false);
  const [customNote, setCustomNote] = useState('');
  const [savedNote, setSavedNote] = useState<string | null>(null);

  // Module 05: Personalization Intelligence
  const [reminderEnabled, setReminderEnabled] = useState(true);
  const [activeRecId, setActiveRecId] = useState('serum');

  const currentRoutine = period === 'AM' ? amList : pmList;
  const setRoutine = period === 'AM' ? setAmList : setPmList;
  const completedCount = currentRoutine.filter((item) => item.done).length;
  const completionPct = Math.round((completedCount / currentRoutine.length) * 100);

  const toggleDone = (id: string) => {
    setRoutine((prev) => prev.map((r) => (r.id === id ? { ...r, done: !r.done } : r)));
  };

  const replaceProduct = (id: string) => {
    setRoutine((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, product: r.altProduct, altProduct: r.product } : r
      )
    );
  };

  const moveStep = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= currentRoutine.length) return;
    setRoutine((prev) => {
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return next;
    });
  };

  const handleDrop = (dropIndex: number) => {
    if (dragIndex === null || dragIndex === dropIndex) return;
    setRoutine((prev) => {
      const next = [...prev];
      const [moved] = next.splice(dragIndex, 1);
      next.splice(dropIndex, 0, moved);
      return next;
    });
    setDragIndex(null);
  };

  const activeWeek = JOURNEY_TIMELINE[selectedWeekIdx];

  return (
    <section id="capabilities" className="border-b border-[#25332B]/10 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#286B4A]">
            Section 05 · Interactive Digital Skincare Lab
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#25332B] sm:text-4xl">
            Explore the Five AI Capabilities
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#25332B]/80">
            Test each intelligence module directly through realistic, simulated product interfaces.
          </p>
        </div>

        <div className="mt-10 space-y-8">
          {/* MODULE 01 — SKIN INTELLIGENCE */}
          <article className="grid grid-cols-1 gap-6 rounded-3xl border border-[#25332B]/10 bg-[#F8F7F1] p-6 lg:grid-cols-12 lg:p-8">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#153F2E] text-white">
                    <ScanFace className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#286B4A]">Module 01</p>
                    <h3 className="font-display text-xl font-bold text-[#153F2E]">
                      Skin Intelligence
                    </h3>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#25332B]/85">
                  <strong className="font-semibold text-[#25332B]">Purpose:</strong> Understand the
                  customer’s skincare needs through self-reported concerns and texture preferences.
                </p>

                <div className="mt-5 space-y-3">
                  <div>
                    <p className="text-xs font-semibold text-[#153F2E]">
                      Select Main Skin Concern
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {SKIN_CONCERNS.map((concern) => (
                        <button
                          key={concern}
                          type="button"
                          onClick={() => setMainConcern(concern)}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                            mainConcern === concern
                              ? 'border-[#153F2E] bg-[#153F2E] text-white'
                              : 'border-[#25332B]/15 bg-white text-[#25332B] hover:border-[#286B4A]'
                          }`}
                        >
                          {concern}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[#153F2E]">
                      Skin Type Input (Self-Reported)
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {SKIN_TYPES.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setSkinType(type)}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                            skinType === type
                              ? 'border-[#286B4A] bg-[#286B4A] text-white'
                              : 'border-[#25332B]/15 bg-white text-[#25332B] hover:border-[#286B4A]'
                          }`}
                        >
                          {type.replace('Self-reported: ', '')}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-5 text-[11px] leading-relaxed text-[#25332B]/65">
                Notice: No medical diagnosis or scientifically validated skin analysis is claimed
                unless connected to a validated assessment tool.
              </p>
            </div>

            {/* Visual Skin Profile Card */}
            <div className="rounded-2xl border border-[#25332B]/10 bg-white p-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#25332B]/10 pb-4">
                <div>
                  <p className="text-xs font-medium text-[#286B4A]">Skin Concern Dashboard</p>
                  <h4 className="font-display text-lg font-bold text-[#153F2E]">My Skin Profile</h4>
                </div>
                <span className="text-xs font-medium text-[#25332B]/65">
                  Customer-Provided Inputs
                </span>
              </div>

              <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-[#F8F7F1] p-4">
                  <dt className="text-xs text-[#25332B]/65">Skin type</dt>
                  <dd className="mt-1 font-display text-sm font-bold text-[#153F2E]">{skinType}</dd>
                </div>
                <div className="rounded-xl bg-[#F8F7F1] p-4">
                  <dt className="text-xs text-[#25332B]/65">Main concern</dt>
                  <dd className="mt-1 font-display text-sm font-bold text-[#153F2E]">
                    {mainConcern}
                  </dd>
                </div>
                <div className="rounded-xl bg-[#F8F7F1] p-4">
                  <dt className="text-xs text-[#25332B]/65">Secondary concern</dt>
                  <dd className="mt-1">
                    <select
                      aria-label="Secondary concern"
                      value={secondaryConcern}
                      onChange={(e) => setSecondaryConcern(e.target.value)}
                      className="w-full rounded-lg border border-[#25332B]/15 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#25332B]"
                    >
                      <option>Uneven texture</option>
                      <option>Visible pores</option>
                      <option>Seasonal redness</option>
                    </select>
                  </dd>
                </div>
                <div className="rounded-xl bg-[#F8F7F1] p-4">
                  <dt className="text-xs text-[#25332B]/65">Personal preference</dt>
                  <dd className="mt-1">
                    <select
                      aria-label="Personal preference"
                      value={texturePref}
                      onChange={(e) => setTexturePref(e.target.value)}
                      className="w-full rounded-lg border border-[#25332B]/15 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#25332B]"
                    >
                      <option>Lightweight products</option>
                      <option>Rich barrier creams</option>
                      <option>Fragrance-mild formulas</option>
                    </select>
                  </dd>
                </div>
              </dl>
            </div>
          </article>

          {/* MODULE 02 — ROUTINE INTELLIGENCE */}
          <article className="grid grid-cols-1 gap-6 rounded-3xl border border-[#25332B]/10 bg-[#F8F7F1] p-6 lg:grid-cols-12 lg:p-8">
            <div className="flex flex-col justify-between lg:col-span-4">
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#153F2E] text-white">
                    <CalendarCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#286B4A]">Module 02</p>
                    <h3 className="font-display text-xl font-bold text-[#153F2E]">
                      Routine Intelligence
                    </h3>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#25332B]/85">
                  <strong className="font-semibold text-[#25332B]">Purpose:</strong> Build and
                  manage a personalized AM/PM skincare routine with drag-and-drop sequence ordering
                  and product swaps.
                </p>
              </div>

              {/* Daily Routine Completion Indicator */}
              <div className="mt-6 rounded-2xl border border-[#25332B]/10 bg-white p-4">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-[#153F2E]">
                    {period === 'AM' ? 'Morning' : 'Evening'} Routine Completion
                  </span>
                  <span className="tabular-nums text-[#286B4A]">
                    {completedCount} / {currentRoutine.length} ({completionPct}%)
                  </span>
                </div>
                <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[#E9E3D7]">
                  <div
                    className="h-full rounded-full bg-[#153F2E] transition-all duration-200"
                    style={{ width: `${completionPct}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Interactive AM/PM Drag-and-Drop Planner */}
            <div className="rounded-2xl border border-[#25332B]/10 bg-white p-5 lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#25332B]/10 pb-3.5">
                <div
                  role="tablist"
                  aria-label="Morning or Evening routine planner"
                  className="inline-flex rounded-lg bg-[#F8F7F1] p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={period === 'AM'}
                    onClick={() => setPeriod('AM')}
                    className={`rounded-md px-4 py-1.5 text-xs font-semibold transition-colors ${
                      period === 'AM'
                        ? 'bg-[#153F2E] text-white'
                        : 'text-[#25332B]/75 hover:text-[#25332B]'
                    }`}
                  >
                    Morning (5 Steps)
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={period === 'PM'}
                    onClick={() => setPeriod('PM')}
                    className={`rounded-md px-4 py-1.5 text-xs font-semibold transition-colors ${
                      period === 'PM'
                        ? 'bg-[#153F2E] text-white'
                        : 'text-[#25332B]/75 hover:text-[#25332B]'
                    }`}
                  >
                    Evening (4 Steps)
                  </button>
                </div>
                <span className="text-[11px] text-[#25332B]/65">
                  Drag cards or use arrows to reorder
                </span>
              </div>

              <ul className="mt-4 space-y-2.5">
                {currentRoutine.map((item, idx) => (
                  <li
                    key={item.id}
                    draggable
                    onDragStart={() => setDragIndex(idx)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => handleDrop(idx)}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#25332B]/10 bg-[#F8F7F1] px-3.5 py-2.5"
                  >
                    <div className="flex items-center gap-3">
                      <GripVertical
                        aria-hidden="true"
                        className="h-4 w-4 cursor-grab text-[#25332B]/40"
                      />
                      <button
                        type="button"
                        onClick={() => toggleDone(item.id)}
                        aria-pressed={item.done}
                        aria-label={`Toggle ${item.step} completed`}
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                          item.done
                            ? 'border-[#153F2E] bg-[#153F2E] text-white'
                            : 'border-[#25332B]/25 bg-white text-transparent'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </button>
                      <div>
                        <p className="text-xs font-bold text-[#153F2E]">
                          <span className="mr-1.5 tabular-nums text-[#286B4A]">0{idx + 1}.</span>
                          {item.step}
                        </p>
                        <p className="text-xs text-[#25332B]/80">{item.product}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => replaceProduct(item.id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#25332B]/15 bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#153F2E] transition-colors hover:border-[#153F2E]"
                      >
                        <RefreshCw className="h-3 w-3" />
                        <span>Replace</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => moveStep(idx, -1)}
                        disabled={idx === 0}
                        aria-label={`Move ${item.step} up`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#25332B]/15 bg-white text-[#25332B] disabled:opacity-35"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveStep(idx, 1)}
                        disabled={idx === currentRoutine.length - 1}
                        aria-label={`Move ${item.step} down`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#25332B]/15 bg-white text-[#25332B] disabled:opacity-35"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* MODULE 03 — INGREDIENT INTELLIGENCE */}
          <article className="grid grid-cols-1 gap-6 rounded-3xl border border-[#25332B]/10 bg-[#F8F7F1] p-6 lg:grid-cols-12 lg:p-8">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#153F2E] text-white">
                    <FlaskConical className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#286B4A]">Module 03</p>
                    <h3 className="font-display text-xl font-bold text-[#153F2E]">
                      Ingredient Intelligence
                    </h3>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#25332B]/85">
                  <strong className="font-semibold text-[#25332B]">Purpose:</strong> Help customers
                  understand product ingredients and usage combinations without making unsupported
                  binary claims.
                </p>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  <div className="rounded-xl bg-white p-3.5">
                    <label
                      htmlFor="prod-a"
                      className="block text-[11px] font-semibold text-[#286B4A]"
                    >
                      Selected Product A
                    </label>
                    <select
                      id="prod-a"
                      value={productA}
                      onChange={(e) => setProductA(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-[#25332B]/15 bg-[#F8F7F1] px-3 py-2 text-xs font-semibold text-[#25332B]"
                    >
                      {PRODUCT_OPTIONS_A.map((p) => (
                        <option key={p}>{p}</option>
                      ))}
                    </select>
                  </div>

                  <div className="rounded-xl bg-white p-3.5">
                    <label
                      htmlFor="prod-b"
                      className="block text-[11px] font-semibold text-[#286B4A]"
                    >
                      Selected Product B
                    </label>
                    <select
                      id="prod-b"
                      value={productB}
                      onChange={(e) => setProductB(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-[#25332B]/15 bg-[#F8F7F1] px-3 py-2 text-xs font-semibold text-[#25332B]"
                    >
                      {PRODUCT_OPTIONS_B.map((p) => (
                        <option key={p}>{p}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#25332B]/10 bg-white p-6 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#25332B]/10 pb-3.5">
                  <div>
                    <p className="text-xs font-medium text-[#286B4A]">
                      {productA} + {productB}
                    </p>
                    <h4 className="font-display text-lg font-bold text-[#153F2E]">
                      Compatibility Information
                    </h4>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-[#286B4A]">
                    <span>Information available</span>
                    <span aria-hidden="true">·</span>
                    <span>Review recommended</span>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-xl bg-[#F8F7F1] p-4">
                    <p className="text-xs font-bold text-[#153F2E]">What AI-SIPS Checks</p>
                    <ul className="mt-2 space-y-1.5 text-xs text-[#25332B]/85">
                      <li>• Product ingredient information</li>
                      <li>• Formulation-specific considerations</li>
                      <li>• Product instructions</li>
                      <li>• Recommended usage sequence</li>
                    </ul>
                  </div>

                  <div className="rounded-xl border border-[#A8BDA7] bg-[#F8F7F1] p-4">
                    <p className="text-xs font-bold text-[#153F2E]">Guidance Summary</p>
                    <ul className="mt-2 space-y-1.5 text-xs text-[#25332B]/85">
                      <li>• Review the complete product formulation.</li>
                      <li>• Follow the manufacturer’s instructions.</li>
                      <li>• Consider introducing new products gradually.</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#25332B]/10 pt-3 text-xs text-[#25332B]/70">
                <span>Status label: Check product instructions</span>
                <span>Neutral guidance only — formulation tolerance varies by individual.</span>
              </div>
            </div>
          </article>

          {/* MODULE 04 — PROGRESS INTELLIGENCE */}
          <article className="grid grid-cols-1 gap-6 rounded-3xl border border-[#25332B]/10 bg-[#F8F7F1] p-6 lg:grid-cols-12 lg:p-8">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#153F2E] text-white">
                    <Camera className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#286B4A]">Module 04</p>
                    <h3 className="font-display text-xl font-bold text-[#153F2E]">
                      Progress Intelligence
                    </h3>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#25332B]/85">
                  <strong className="font-semibold text-[#25332B]">Purpose:</strong> Help customers
                  record and monitor their skincare journey through optional check-ins and photos.
                </p>

                {/* Routine Consistency Bar Chart */}
                <div className="mt-5 rounded-2xl border border-[#25332B]/10 bg-white p-4">
                  <p className="text-xs font-bold text-[#153F2E]">
                    Routine Consistency Chart (Sample)
                  </p>
                  <div className="mt-4 grid grid-cols-4 items-end gap-3 h-28">
                    {JOURNEY_TIMELINE.map((w, idx) => (
                      <button
                        key={w.week}
                        type="button"
                        onClick={() => setSelectedWeekIdx(idx)}
                        className="flex h-full flex-col items-center justify-end gap-1.5"
                      >
                        <span className="text-[10px] font-semibold tabular-nums text-[#286B4A]">
                          {w.consistency}%
                        </span>
                        <div
                          className={`w-full rounded-t-lg transition-colors ${
                            selectedWeekIdx === idx ? 'bg-[#153F2E]' : 'bg-[#A8BDA7]'
                          }`}
                          style={{ height: `${w.consistency * 0.72}%` }}
                        />
                        <span className="text-[11px] font-medium text-[#25332B]">{w.week}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <p className="mt-4 text-xs font-medium text-[#153F2E]">
                Privacy: Progress photos are optional and require your consent.
              </p>
            </div>

            <div className="rounded-2xl border border-[#25332B]/10 bg-white p-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#25332B]/10 pb-3.5">
                <h4 className="font-display text-lg font-bold text-[#153F2E]">
                  My Skincare Journey
                </h4>
                <button
                  type="button"
                  onClick={() => setPhotoConsent((prev) => !prev)}
                  aria-pressed={photoConsent}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    photoConsent
                      ? 'bg-[#153F2E] text-white'
                      : 'border border-[#25332B]/20 bg-[#F8F7F1] text-[#25332B]'
                  }`}
                >
                  {photoConsent ? 'Photo Sharing: Consented' : 'Enable Optional Photos'}
                </button>
              </div>

              {/* Week 1 to Week 4 Timeline */}
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {JOURNEY_TIMELINE.map((item, idx) => (
                  <button
                    key={item.week}
                    type="button"
                    onClick={() => setSelectedWeekIdx(idx)}
                    className={`rounded-xl border p-3.5 text-left transition-colors ${
                      selectedWeekIdx === idx
                        ? 'border-[#153F2E] bg-[#153F2E] text-white'
                        : 'border-[#25332B]/10 bg-[#F8F7F1] text-[#25332B] hover:border-[#286B4A]'
                    }`}
                  >
                    <p
                      className={`text-xs font-bold tabular-nums ${
                        selectedWeekIdx === idx ? 'text-[#A8BDA7]' : 'text-[#286B4A]'
                      }`}
                    >
                      {item.week}
                    </p>
                    <p className="mt-1 text-xs font-semibold">{item.summary}</p>
                  </button>
                ))}
              </div>

              {/* Active Week Journal + Optional Before/After Photo Slots */}
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-12">
                <div className="rounded-xl bg-[#F8F7F1] p-4 sm:col-span-7">
                  <p className="text-[11px] font-semibold text-[#286B4A]">
                    Progress Journal · {activeWeek.week}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#25332B]/85">
                    {activeWeek.note}
                  </p>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!customNote.trim()) return;
                      setSavedNote(customNote.trim());
                      setCustomNote('');
                    }}
                    className="mt-3 flex gap-2"
                  >
                    <input
                      type="text"
                      value={customNote}
                      onChange={(e) => setCustomNote(e.target.value)}
                      placeholder="Add sample check-in note..."
                      aria-label="Add sample check-in note"
                      className="min-w-0 flex-1 rounded-lg border border-[#25332B]/15 bg-white px-3 py-1.5 text-xs text-[#25332B]"
                    />
                    <button
                      type="submit"
                      className="rounded-lg bg-[#153F2E] px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      Save
                    </button>
                  </form>
                  {savedNote && (
                    <p className="mt-2 text-[11px] font-medium text-[#286B4A]">
                      Logged check-in: “{savedNote}”
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2 sm:col-span-5">
                  {['Before (Opt-in)', 'Check-In (Opt-in)'].map((label, i) => (
                    <div
                      key={label}
                      className="flex flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-[#25332B]/20 bg-[#F8F7F1] p-2 text-center"
                    >
                      {photoConsent && i === 1 ? (
                        <img
                          src={JOURNEY_IMG}
                          alt="Optional consented check-in visual"
                          referrerPolicy="no-referrer"
                          className="h-20 w-full rounded-lg object-cover"
                        />
                      ) : (
                        <Camera className="h-5 w-5 text-[#286B4A]/65" />
                      )}
                      <span className="mt-1.5 text-[10px] font-medium text-[#25332B]/70">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>

          {/* MODULE 05 — PERSONALIZATION INTELLIGENCE */}
          <article className="rounded-3xl border border-[#25332B]/10 bg-[#F8F7F1] p-6 lg:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#153F2E] text-white">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#286B4A]">Module 05</p>
                  <h3 className="font-display text-xl font-bold text-[#153F2E]">
                    Personalization Intelligence — Recommended for Your Routine
                  </h3>
                  <p className="mt-1 text-sm text-[#25332B]/80">
                    Turns skin profile, routine sequence, and feedback into relevant suggestions,
                    alternatives, and optional usage reminders.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setReminderEnabled((prev) => !prev)}
                aria-pressed={reminderEnabled}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  reminderEnabled
                    ? 'bg-[#153F2E] text-white'
                    : 'border border-[#25332B]/20 bg-white text-[#25332B]'
                }`}
              >
                <Bell className="h-3.5 w-3.5" />
                <span>
                  {reminderEnabled ? 'Usage Reminders: On' : 'Usage Reminders: Off'}
                </span>
              </button>
            </div>

            {/* 3 Innisfree-style Skincare Product Cards */}
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {RECOMMENDED_PRODUCTS.map((product) => {
                const isSelected = product.id === activeRecId;
                return (
                  <div
                    key={product.id}
                    className={`flex flex-col justify-between rounded-2xl border bg-white p-5 transition-all ${
                      isSelected ? 'border-[#153F2E] shadow-md' : 'border-[#25332B]/10'
                    }`}
                  >
                    <div>
                      <div className="h-44 overflow-hidden rounded-xl bg-[#E9E3D7]">
                        <img
                          src={product.image}
                          alt={product.alt}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <p className="mt-4 text-xs font-semibold text-[#286B4A]">{product.purpose}</p>
                      <h4 className="mt-1 font-display text-base font-bold text-[#153F2E]">
                        {product.name}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-[#25332B]/85">
                        <strong className="font-semibold text-[#25332B]">Why it fits: </strong>
                        {product.suitability}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#25332B]/10 pt-3">
                      <span className="text-[11px] font-medium text-[#25332B]/70">
                        {reminderEnabled ? product.reminder : 'Reminders paused'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveRecId(product.id)}
                        className="text-xs font-semibold text-[#153F2E] hover:underline"
                      >
                        {isSelected ? 'Selected' : 'Preview'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
