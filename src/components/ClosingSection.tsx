import { ArrowUp, Layers } from 'lucide-react';

export function ClosingSection() {
  return (
    <>
      {/* SECTION 9 — Final Call to Action */}
      <section className="bg-gradient-to-br from-[#174D35] via-[#174D35] to-[#26352C] py-16 text-white lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-medium text-[#A8BBA3]">
                Section 09 · Conceptual Vision Summary
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                A Smarter Way to Care for Your Skin.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/90">
                AI-SIPS brings together skincare personalization, intelligent recommendations,
                routine management, and connected CRM to build stronger relationships between
                Innisfree and its customers.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#features"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#174D35] transition-colors hover:bg-[#F7F5EE]"
                >
                  <Layers className="h-4 w-4" />
                  <span>Revisit Interactive Features</span>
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

            <div className="rounded-2xl border border-white/15 bg-white/8 p-7 lg:col-span-4">
              <p className="font-display text-lg font-bold tracking-wide text-white">
                INNISFREE × AI-SIPS
              </p>
              <p className="mt-2 text-sm font-medium leading-relaxed text-[#A8BBA3]">
                Personalized Care. Connected Experience. Smarter CRM.
              </p>
              <div className="mt-5 border-t border-white/15 pt-4 text-xs leading-relaxed text-white/75">
                Conceptual prototype created for academic AI-driven management innovation
                demonstration. Features shown represent proposed concepts rather than existing
                production systems.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-[#26352C]/10 bg-[#F7F5EE] py-8 text-xs text-[#26352C]/70">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-4 px-6 sm:flex-row sm:items-center">
          <p className="font-display font-semibold text-[#174D35]">
            Innisfree AI-SIPS · Conceptual Prototype
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="#how-it-works" className="hover:text-[#174D35]">
              How It Works
            </a>
            <a href="#features" className="hover:text-[#174D35]">
              Core Features
            </a>
            <a href="#customer-journey" className="hover:text-[#174D35]">
              Mina’s Journey
            </a>
            <a href="#responsible-ai" className="hover:text-[#174D35]">
              Responsible AI
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
