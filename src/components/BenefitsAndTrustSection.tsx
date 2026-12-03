import {
  BookOpenCheck,
  DatabaseZap,
  HeartHandshake,
  LockKeyhole,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
} from 'lucide-react';
import { BUSINESS_BENEFITS, TRUST_PRINCIPLES } from '../data/aisipsData';

const BENEFIT_ICONS = [Sparkles, HeartHandshake, RefreshCw, Users];
const TRUST_ICONS = [UserCheck, DatabaseZap, LockKeyhole, BookOpenCheck, ShieldCheck];

export function BenefitsAndTrustSection() {
  return (
    <>
      {/* SECTION 7 — Expected Business Benefits */}
      <section id="benefits" className="border-b border-[#26352C]/10 bg-[#F7F5EE] py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#174D35]">
              Section 07 · Strategic Value Proposition
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#26352C] sm:text-4xl">
              Expected Business Benefits
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#26352C]/80">
              Proposed outcomes designed to guide Innisfree’s transition from single-transaction
              interactions toward sustained customer care.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BUSINESS_BENEFITS.map((benefit, idx) => {
              const Icon = BENEFIT_ICONS[idx] ?? Sparkles;
              return (
                <article
                  key={benefit.number}
                  className="flex flex-col justify-between rounded-2xl border border-[#26352C]/10 bg-white p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-display text-xs font-semibold tabular-nums text-[#174D35]">
                        {benefit.number}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7F5EE] text-[#174D35]">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-bold text-[#26352C]">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-[#174D35]">
                      {benefit.description}
                    </p>
                  </div>

                  <p className="mt-4 border-t border-[#26352C]/10 pt-3 text-xs leading-relaxed text-[#26352C]/75">
                    {benefit.mechanism}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl border border-[#174D35]/20 bg-white px-6 py-5">
            <p className="font-display text-base font-semibold text-[#174D35] sm:text-lg">
              AI-SIPS aims to transform Innisfree’s customer relationship from transactional selling
              into continuous personalized engagement.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 8 — Responsible AI and Customer Trust */}
      <section
        id="responsible-ai"
        className="border-b border-[#26352C]/10 bg-white py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#174D35]">
              Section 08 · Governance &amp; Privacy Guardrails
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#26352C] sm:text-4xl">
              Responsible AI and Customer Trust
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {TRUST_PRINCIPLES.map((principle, idx) => {
              const Icon = TRUST_ICONS[idx] ?? ShieldCheck;
              return (
                <div
                  key={principle.id}
                  className="rounded-2xl border border-[#26352C]/10 bg-[#F7F5EE] p-5"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#174D35]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-sm font-bold text-[#26352C]">
                    {principle.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#26352C]/75">
                    {principle.detail}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl bg-[#E8E1D5]/65 px-6 py-4">
            <p className="font-display text-base font-semibold text-[#174D35]">
              Personalization must always respect customer privacy, transparency, and safety.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
