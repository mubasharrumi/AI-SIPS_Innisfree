import { useState } from 'react';
import {
  CalendarCheck,
  FlaskConical,
  LineChart,
  ScanFace,
  Sparkles,
} from 'lucide-react';
import { MIND_MAP_MODULES, type MindMapModule } from '../data/aisipsData';

const MODULE_ICONS: Record<MindMapModule['id'], typeof ScanFace> = {
  skin: ScanFace,
  routine: CalendarCheck,
  ingredient: FlaskConical,
  progress: LineChart,
  personalization: Sparkles,
};

// Coordinates on a 1000 x 560 SVG stage
const NODE_POSITIONS: Record<MindMapModule['id'], { x: number; y: number; subOffsetX: number }> = {
  skin: { x: 185, y: 120, subOffsetX: -1 },
  routine: { x: 815, y: 120, subOffsetX: 1 },
  ingredient: { x: 145, y: 390, subOffsetX: -1 },
  progress: { x: 855, y: 390, subOffsetX: 1 },
  personalization: { x: 500, y: 485, subOffsetX: 0 },
};

const CENTER = { x: 500, y: 265 };

export function MindMapSection() {
  const [activeId, setActiveId] = useState<MindMapModule['id']>('skin');
  const activeModule =
    MIND_MAP_MODULES.find((m) => m.id === activeId) ?? MIND_MAP_MODULES[0];

  return (
    <section id="mind-map" className="border-b border-[#25332B]/10 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#286B4A]">
            Section 02 · Interactive Intelligence Mind Map
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#25332B] sm:text-4xl">
            The AI-SIPS Mind Map
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#25332B]/80">
            Click any intelligence module to highlight its connected capabilities and see how all
            five branches operate as one skincare assistant.
          </p>
        </div>

        {/* Desktop Interactive Visual Mind Map */}
        <div className="mt-10 hidden rounded-3xl border border-[#25332B]/10 bg-[#F8F7F1] p-6 lg:block">
          <div className="relative mx-auto h-[580px] w-full max-w-[1060px]">
            {/* Curved Connecting SVG Layer */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 560"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <defs>
                <radialGradient id="centerGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#286B4A" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#286B4A" stopOpacity="0" />
                </radialGradient>
              </defs>

              <circle cx={CENTER.x} cy={CENTER.y} r="135" fill="url(#centerGlow)" />

              {MIND_MAP_MODULES.map((mod) => {
                const pos = NODE_POSITIONS[mod.id];
                const isSelected = mod.id === activeId;
                const ctrlX = (CENTER.x + pos.x) / 2;
                const ctrlY = pos.y < CENTER.y ? CENTER.y - 80 : CENTER.y + 70;
                const pathD = `M ${CENTER.x} ${CENTER.y} Q ${ctrlX} ${ctrlY} ${pos.x} ${pos.y}`;

                return (
                  <g key={mod.id}>
                    <path
                      d={pathD}
                      fill="none"
                      stroke={isSelected ? '#153F2E' : '#A8BDA7'}
                      strokeWidth={isSelected ? 3.2 : 1.8}
                      className={isSelected ? 'animate-dash-flow' : ''}
                    />
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={isSelected ? 7 : 4}
                      fill={isSelected ? '#153F2E' : '#A8BDA7'}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Glowing Central AI-SIPS Node */}
            <div
              style={{ left: '50%', top: '47%', transform: 'translate(-50%, -50%)' }}
              className="absolute z-20 flex h-40 w-40 flex-col items-center justify-center rounded-full border-4 border-[#A8BDA7]/60 bg-[#153F2E] p-4 text-center text-white shadow-xl"
            >
              <span className="font-display text-2xl font-bold tracking-tight">AI-SIPS</span>
              <span className="mt-1 text-[11px] font-medium leading-tight text-[#A8BDA7]">
                Intelligent Skincare Assistant
              </span>
            </div>

            {/* 5 Interactive Branches with Sub-Nodes */}
            {MIND_MAP_MODULES.map((mod) => {
              const Icon = MODULE_ICONS[mod.id];
              const isSelected = mod.id === activeId;
              const positionClass =
                mod.id === 'skin'
                  ? 'left-4 top-6'
                  : mod.id === 'routine'
                    ? 'right-4 top-6'
                    : mod.id === 'ingredient'
                      ? 'left-2 bottom-12'
                      : mod.id === 'progress'
                        ? 'right-2 bottom-12'
                        : 'left-1/2 bottom-0 -translate-x-1/2';

              return (
                <div
                  key={mod.id}
                  className={`absolute z-20 ${
                    mod.id === 'personalization' ? 'w-[340px]' : 'w-[280px]'
                  } ${positionClass}`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveId(mod.id)}
                    aria-pressed={isSelected}
                    className={`w-full rounded-2xl border p-4 text-left transition-all duration-150 ${
                      isSelected
                        ? 'border-[#153F2E] bg-[#153F2E] text-white shadow-lg'
                        : 'border-[#25332B]/12 bg-white text-[#25332B] shadow-sm hover:border-[#286B4A]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                            isSelected
                              ? 'bg-white/15 text-[#A8BDA7]'
                              : 'bg-[#F8F7F1] text-[#153F2E]'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <span className="font-display text-sm font-bold">{mod.title}</span>
                      </div>
                    </div>

                    {/* Smaller Capability Sub-Nodes */}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {mod.capabilities.map((cap) => (
                        <span
                          key={cap}
                          className={`rounded-md px-2 py-1 text-[11px] font-medium ${
                            isSelected
                              ? 'bg-white/14 text-white'
                              : 'bg-[#F8F7F1] text-[#25332B]/80'
                          }`}
                        >
                          {cap}
                        </span>
                      ))}
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet Mind Map Accordion/Grid */}
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:hidden">
          {MIND_MAP_MODULES.map((mod) => {
            const Icon = MODULE_ICONS[mod.id];
            const isSelected = mod.id === activeId;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setActiveId(mod.id)}
                aria-pressed={isSelected}
                className={`rounded-2xl border p-4 text-left transition-colors ${
                  isSelected
                    ? 'border-[#153F2E] bg-[#153F2E] text-white'
                    : 'border-[#25332B]/12 bg-[#F8F7F1] text-[#25332B]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="font-display text-sm font-bold">{mod.title}</span>
                </div>
                <ul className="mt-2.5 space-y-1 text-xs opacity-90">
                  {mod.capabilities.map((cap) => (
                    <li key={cap}>• {cap}</li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>

        {/* Active Module Explanation Panel */}
        <div className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-[#25332B]/10 bg-[#E9E3D7]/55 p-6 md:grid-cols-12 md:items-center">
          <div className="md:col-span-7">
            <p className="text-xs font-semibold text-[#153F2E]">
              Selected Branch · {activeModule.title}
            </p>
            <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#25332B]">
              {activeModule.summary}
            </p>
          </div>
          <div className="rounded-xl bg-white p-4 md:col-span-5">
            <p className="text-xs font-semibold text-[#286B4A]">Cross-Module Synergy</p>
            <p className="mt-1 text-xs leading-relaxed text-[#25332B]/85">
              {activeModule.connectionNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
