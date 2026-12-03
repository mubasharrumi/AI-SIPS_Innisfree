import {
  BookOpenCheck,
  Camera,
  LockKeyhole,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { RESPONSIBLE_AI_PRINCIPLES } from '../data/aisipsData';

const PRINCIPLE_ICONS = [UserCheck, Camera, LockKeyhole, BookOpenCheck, ShieldCheck];

export function ResponsibleAISection() {
  return (
    <section
      id="responsible-ai"
      className="border-b border-[#25332B]/10 bg-[#F8F7F1] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#286B4A]">
            Section 08 · Safety, Privacy &amp; Validation
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#25332B] sm:text-4xl">
            Responsible AI
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {RESPONSIBLE_AI_PRINCIPLES.map((item, idx) => {
            const Icon = PRINCIPLE_ICONS[idx] ?? ShieldCheck;
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-[#25332B]/10 bg-white p-5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F8F7F1] text-[#153F2E]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-sm font-bold text-[#153F2E]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#25332B]/80">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
