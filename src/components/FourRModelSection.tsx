import { useState } from 'react';
import { Clock, PackageCheck, Radio, UserCheck } from 'lucide-react';
import { FOUR_R_ITEMS, type FourRItem } from '../data/aisipsData';

const R_ICONS: Record<FourRItem['id'], typeof UserCheck> = {
  customer: UserCheck,
  product: PackageCheck,
  time: Clock,
  channel: Radio,
};

export function FourRModelSection() {
  const [selectedId, setSelectedId] = useState<FourRItem['id']>('customer');
  const activeItem = FOUR_R_ITEMS.find((item) => item.id === selectedId) ?? FOUR_R_ITEMS[0];

  return (
    <section id="crm-4r" className="border-b border-[#26352C]/10 bg-[#F7F5EE] py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#174D35]">
            Section 05 · CRM Intelligence Framework
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#26352C] sm:text-4xl">
            CRM Intelligence: The 4R Model
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#26352C]/80">
            Four interconnected principles converge around the central AI-SIPS CRM hub so every
            interaction remains timely, relevant, and consent-based.
          </p>
        </div>

        {/* Circular / Radial Diagram Grid */}
        <div className="mt-12 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          {/* Left Pair */}
          <div className="space-y-6 lg:col-span-4">
            {FOUR_R_ITEMS.slice(0, 2).map((item) => {
              const Icon = R_ICONS[item.id];
              const isSelected = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  aria-pressed={isSelected}
                  className={`w-full rounded-2xl border p-6 text-left transition-all duration-150 ${
                    isSelected
                      ? 'border-[#174D35] bg-[#174D35] text-white shadow-md'
                      : 'border-[#26352C]/10 bg-white text-[#26352C] hover:border-[#174D35]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3
                      className={`font-display text-lg font-bold ${
                        isSelected ? 'text-white' : 'text-[#174D35]'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <Icon
                      className={`h-5 w-5 shrink-0 ${
                        isSelected ? 'text-[#A8BBA3]' : 'text-[#174D35]'
                      }`}
                    />
                  </div>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isSelected ? 'text-white/90' : 'text-[#26352C]/80'
                    }`}
                  >
                    {item.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Center Circular AI-SIPS CRM Hub with Orbital Ring */}
          <div className="flex flex-col items-center justify-center py-4 lg:col-span-4">
            <div className="relative flex h-64 w-64 items-center justify-center rounded-full border-2 border-dashed border-[#A8BBA3] bg-white/60 p-6">
              {/* Connecting lines subtle indicators */}
              <div className="flex h-44 w-44 flex-col items-center justify-center rounded-full bg-[#174D35] p-5 text-center text-white shadow-lg">
                <p className="text-[11px] font-medium text-[#A8BBA3]">Unified Core</p>
                <p className="mt-1 font-display text-xl font-bold tracking-tight">
                  AI-SIPS CRM
                </p>
                <p className="mt-2 text-[11px] leading-snug text-white/85">
                  All four elements operate together continuously
                </p>
              </div>
            </div>
          </div>

          {/* Right Pair */}
          <div className="space-y-6 lg:col-span-4">
            {FOUR_R_ITEMS.slice(2, 4).map((item) => {
              const Icon = R_ICONS[item.id];
              const isSelected = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  aria-pressed={isSelected}
                  className={`w-full rounded-2xl border p-6 text-left transition-all duration-150 ${
                    isSelected
                      ? 'border-[#174D35] bg-[#174D35] text-white shadow-md'
                      : 'border-[#26352C]/10 bg-white text-[#26352C] hover:border-[#174D35]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3
                      className={`font-display text-lg font-bold ${
                        isSelected ? 'text-white' : 'text-[#174D35]'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <Icon
                      className={`h-5 w-5 shrink-0 ${
                        isSelected ? 'text-[#A8BBA3]' : 'text-[#174D35]'
                      }`}
                    />
                  </div>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isSelected ? 'text-white/90' : 'text-[#26352C]/80'
                    }`}
                  >
                    {item.summary}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active 4R Detail Bar */}
        <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-[#26352C]/10 bg-white p-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="text-xs font-semibold text-[#174D35]">
              Active Dimension · {activeItem.title}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#26352C]">{activeItem.detail}</p>
          </div>
          <div className="rounded-xl bg-[#F7F5EE] p-4 md:col-span-5">
            <p className="text-xs font-semibold text-[#174D35]">In Mina’s Scenario</p>
            <p className="mt-1 text-xs leading-relaxed text-[#26352C]/85">
              {activeItem.minaExample}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
