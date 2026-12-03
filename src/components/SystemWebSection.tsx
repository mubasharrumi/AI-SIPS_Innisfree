import { useState } from 'react';
import {
  CalendarCheck,
  FlaskConical,
  LineChart,
  ScanFace,
  Sparkles,
} from 'lucide-react';
import { SYSTEM_WEB_CONNECTIONS } from '../data/aisipsData';

interface WebNode {
  id: string;
  label: string;
  x: number;
  y: number;
  size: 'lg' | 'md';
  color: string;
  icon: typeof ScanFace;
  outgoing: string;
}

const WEB_NODES: WebNode[] = [
  {
    id: 'skin',
    label: 'Skin Intelligence',
    x: 200,
    y: 120,
    size: 'lg',
    color: '#153F2E',
    icon: ScanFace,
    outgoing: 'Skin concerns inform routine suggestions.',
  },
  {
    id: 'routine',
    label: 'Routine Intelligence',
    x: 800,
    y: 125,
    size: 'lg',
    color: '#286B4A',
    icon: CalendarCheck,
    outgoing: 'Routine information supports product usage guidance.',
  },
  {
    id: 'ingredient',
    label: 'Ingredient Intelligence',
    x: 175,
    y: 380,
    size: 'md',
    color: '#1F583E',
    icon: FlaskConical,
    outgoing: 'Ingredient information supports compatibility checks.',
  },
  {
    id: 'progress',
    label: 'Progress Intelligence',
    x: 825,
    y: 380,
    size: 'md',
    color: '#347A58',
    icon: LineChart,
    outgoing: 'Progress records help customers review their skincare journey.',
  },
  {
    id: 'personalization',
    label: 'Personalization Intelligence',
    x: 500,
    y: 445,
    size: 'lg',
    color: '#153F2E',
    icon: Sparkles,
    outgoing: 'Customer feedback helps refine future suggestions.',
  },
];

export function SystemWebSection() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('skin');
  const activeNode = WEB_NODES.find((n) => n.id === selectedNodeId) ?? WEB_NODES[0];

  return (
    <section id="system-web" className="border-b border-[#25332B]/10 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#286B4A]">
            Section 07 · Interconnected Intelligence Network
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#25332B] sm:text-4xl">
            How Everything Connects
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#25332B]/80">
            Rather than isolated tools, AI-SIPS operates as an interconnected web where insights
            from one module strengthen guidance across every other module.
          </p>
        </div>

        {/* Desktop Interactive SVG Neural Web */}
        <div className="mt-10 hidden rounded-3xl border border-[#25332B]/10 bg-[#F8F7F1] p-6 lg:block">
          <div className="relative mx-auto h-[520px] w-full max-w-[1000px]">
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 520"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              {/* Outer cross-module web curves */}
              <path
                d="M 200 120 Q 500 30 800 125"
                fill="none"
                stroke="#A8BDA7"
                strokeWidth="1.8"
                className="animate-dash-flow"
              />
              <path
                d="M 200 120 Q 120 250 175 380"
                fill="none"
                stroke="#A8BDA7"
                strokeWidth="1.8"
                className="animate-dash-flow"
              />
              <path
                d="M 800 125 Q 880 250 825 380"
                fill="none"
                stroke="#A8BDA7"
                strokeWidth="1.8"
                className="animate-dash-flow"
              />
              <path
                d="M 175 380 Q 330 460 500 445"
                fill="none"
                stroke="#A8BDA7"
                strokeWidth="1.8"
                className="animate-dash-flow"
              />
              <path
                d="M 825 380 Q 670 460 500 445"
                fill="none"
                stroke="#A8BDA7"
                strokeWidth="1.8"
                className="animate-dash-flow"
              />

              {/* Radial pulses to central AI-SIPS Intelligence Engine */}
              {WEB_NODES.map((node) => {
                const isSelected = node.id === selectedNodeId;
                const ctrlX = (500 + node.x) / 2;
                const ctrlY = (240 + node.y) / 2 - 28;
                return (
                  <g key={node.id}>
                    <path
                      d={`M 500 240 Q ${ctrlX} ${ctrlY} ${node.x} ${node.y}`}
                      fill="none"
                      stroke={isSelected ? node.color : '#A8BDA7'}
                      strokeWidth={isSelected ? 3.2 : 1.6}
                      className={isSelected ? 'animate-dash-flow' : ''}
                    />
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isSelected ? 8 : 4}
                      fill={node.color}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Central Engine Node */}
            <div
              style={{ left: '50%', top: '46%', transform: 'translate(-50%, -50%)' }}
              className="absolute z-20 flex h-44 w-44 flex-col items-center justify-center rounded-full border-4 border-[#A8BDA7] bg-[#153F2E] p-4 text-center text-white shadow-xl"
            >
              <span className="font-display text-sm font-bold leading-snug tracking-wide">
                AI-SIPS INTELLIGENCE ENGINE
              </span>
              <span className="mt-1.5 text-[11px] text-[#A8BDA7]">
                Shared Context Core
              </span>
            </div>

            {/* 5 Varied-Size Module Nodes */}
            {WEB_NODES.map((node) => {
              const Icon = node.icon;
              const isSelected = node.id === selectedNodeId;
              const posStyle = {
                left: `${(node.x / 1000) * 100}%`,
                top: `${(node.y / 520) * 100}%`,
                transform: 'translate(-50%, -50%)',
              };

              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedNodeId(node.id)}
                  style={posStyle}
                  aria-pressed={isSelected}
                  className={`absolute z-20 flex items-center gap-3 rounded-2xl border px-4 transition-all duration-150 ${
                    node.size === 'lg' ? 'py-3.5 min-w-[225px]' : 'py-2.5 min-w-[205px]'
                  } ${
                    isSelected
                      ? 'border-[#153F2E] bg-[#153F2E] text-white shadow-lg'
                      : 'border-[#25332B]/12 bg-white text-[#25332B] shadow-sm hover:border-[#286B4A]'
                  }`}
                >
                  <div
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white"
                    style={{ backgroundColor: isSelected ? '#286B4A' : node.color }}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="font-display text-xs font-bold">{node.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Cross-Module Flow Cards (Mobile + Desktop Summary) */}
        <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="rounded-2xl bg-[#153F2E] p-6 text-white lg:col-span-5">
            <p className="text-xs font-semibold text-[#A8BDA7]">
              Active Module Signal · {activeNode.label}
            </p>
            <p className="mt-2 font-display text-lg font-bold">{activeNode.outgoing}</p>
            <p className="mt-2 text-xs leading-relaxed text-white/80">
              Select any module in the network or list to inspect how data circulates across the
              system.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
            {SYSTEM_WEB_CONNECTIONS.map((conn) => (
              <div
                key={conn.from}
                className="rounded-2xl border border-[#25332B]/10 bg-[#F8F7F1] p-4"
              >
                <p className="text-[11px] font-semibold text-[#286B4A]">
                  {conn.from} → {conn.to}
                </p>
                <p className="mt-1 text-xs font-medium leading-relaxed text-[#25332B]">
                  {conn.flow}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
