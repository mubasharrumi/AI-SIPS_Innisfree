import { useState } from 'react';
import {
  CalendarCheck,
  CheckCircle2,
  FlaskConical,
  LineChart,
  MessageSquareText,
  RotateCcw,
  ScanFace,
  Sparkles,
} from 'lucide-react';

type DashboardCardId = 'profile' | 'routine' | 'checker' | 'progress' | 'recommendations';

interface ChatMessage {
  sender: 'customer' | 'ai';
  text: string;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    sender: 'customer',
    text: 'My skin feels dry recently. What should I do?',
  },
  {
    sender: 'ai',
    text: "Let's review your current routine and skincare products. Are you experiencing dryness throughout the day or mainly after cleansing?",
  },
  {
    sender: 'customer',
    text: 'Mostly after cleansing.',
  },
  {
    sender: 'ai',
    text: "Your routine may benefit from reviewing your cleansing and moisturizing steps. Let's check the products you currently use.",
  },
];

const DASHBOARD_CARDS: {
  id: DashboardCardId;
  title: string;
  meta: string;
  icon: typeof ScanFace;
  detail: string;
}[] = [
  {
    id: 'profile',
    title: 'My Skin Profile',
    meta: 'Self-reported',
    icon: ScanFace,
    detail: 'Focus: Post-cleanse dryness · Preference: Lightweight hydrating textures',
  },
  {
    id: 'routine',
    title: 'My Daily Routine',
    meta: '5 AM / 4 PM steps',
    icon: CalendarCheck,
    detail: 'Morning: Cleanser, Toner, Serum, Moisturizer, SPF · Evening: 4-step recovery',
  },
  {
    id: 'checker',
    title: 'Ingredient Checker',
    meta: 'Usage guidance',
    icon: FlaskConical,
    detail: 'Check formulation notes and recommended usage sequence before layering actives.',
  },
  {
    id: 'progress',
    title: 'Skin Progress',
    meta: 'Week 3 check-in',
    icon: LineChart,
    detail: '6 of 7 days routine consistency logged · Optional photo sharing off by default.',
  },
  {
    id: 'recommendations',
    title: 'AI Recommendations',
    meta: '3 routine ideas',
    icon: Sparkles,
    detail: 'Gentle Amino Cleanser, Green Tea Serum, and Barrier Gel Cream matched to preferences.',
  },
];

export function AssistantInterfaceSection() {
  const [activeCard, setActiveCard] = useState<DashboardCardId>('routine');
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);

  const handleSuggestedAction = (action: 'routine' | 'products' | 'recommendations') => {
    if (action === 'routine') {
      setActiveCard('routine');
      setMessages((prev) => [
        ...prev,
        { sender: 'customer', text: 'Review My Routine' },
        {
          sender: 'ai',
          text: 'Shown on the right: Your current cleanser and moisturizing steps. Consider applying serum on damp skin right after cleansing.',
        },
      ]);
    } else if (action === 'products') {
      setActiveCard('checker');
      setMessages((prev) => [
        ...prev,
        { sender: 'customer', text: 'Check My Products' },
        {
          sender: 'ai',
          text: 'Your current cleanser and serum list is ready in the Ingredient Checker. Review product instructions when introducing new actives.',
        },
      ]);
    } else {
      setActiveCard('recommendations');
      setMessages((prev) => [
        ...prev,
        { sender: 'customer', text: 'Explore Recommendations' },
        {
          sender: 'ai',
          text: 'Based on your preference for lightweight hydration, I highlighted mild cleanser and barrier-cream options below.',
        },
      ]);
    }
  };

  const resetChat = () => {
    setMessages(INITIAL_MESSAGES);
    setActiveCard('routine');
  };

  const selectedCardObj =
    DASHBOARD_CARDS.find((c) => c.id === activeCard) ?? DASHBOARD_CARDS[1];

  return (
    <section
      id="assistant-interface"
      className="border-b border-[#25332B]/10 bg-[#F8F7F1] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#286B4A]">
              Section 04 · Interactive Application Workspace
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#25332B] sm:text-4xl">
              The AI-SIPS Assistant Interface
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#25332B]/80">
              An integrated desktop and mobile assistant combining conversational skincare guidance
              with live routine cards.
            </p>
          </div>

          <p className="text-xs font-medium text-[#25332B]/70">
            Illustrative Interface · Not Real Diagnostic Results
          </p>
        </div>

        {/* Realistic Application Window Frame */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-[#25332B]/15 bg-white shadow-xl">
          {/* App Window Top Chrome */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#25332B]/10 bg-[#E9E3D7]/45 px-6 py-4">
            <div>
              <p className="font-display text-lg font-bold text-[#153F2E]">Good morning, Mina!</p>
              <p className="text-xs text-[#25332B]/75">
                Welcome to your personal skincare assistant.
              </p>
            </div>
            <button
              type="button"
              onClick={resetChat}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#25332B]/15 bg-white px-3 py-1.5 text-xs font-medium text-[#25332B] transition-colors hover:border-[#153F2E] hover:text-[#153F2E]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Demo Chat</span>
            </button>
          </div>

          {/* 5 Dashboard Cards Strip */}
          <div className="grid grid-cols-1 gap-3 border-b border-[#25332B]/10 bg-[#F8F7F1] p-5 sm:grid-cols-2 lg:grid-cols-5">
            {DASHBOARD_CARDS.map((card) => {
              const Icon = card.icon;
              const isSelected = card.id === activeCard;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setActiveCard(card.id)}
                  aria-pressed={isSelected}
                  className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-150 ${
                    isSelected
                      ? 'border-[#153F2E] bg-[#153F2E] text-white shadow-sm'
                      : 'border-[#25332B]/10 bg-white text-[#25332B] hover:border-[#286B4A]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <Icon
                      className={`h-4 w-4 ${isSelected ? 'text-[#A8BDA7]' : 'text-[#286B4A]'}`}
                    />
                    <span
                      className={`text-[11px] font-medium ${
                        isSelected ? 'text-[#A8BDA7]' : 'text-[#25332B]/60'
                      }`}
                    >
                      {card.meta}
                    </span>
                  </div>
                  <p className="mt-3 font-display text-sm font-bold">{card.title}</p>
                </button>
              );
            })}
          </div>

          {/* Main Split: Prominent AI Chat Window + Sample AI-Generated Routine Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left: AI-SIPS Assistant Chat */}
            <div className="flex flex-col justify-between border-b border-[#25332B]/10 p-6 lg:col-span-7 lg:border-b-0 lg:border-r">
              <div>
                <div className="flex items-center justify-between border-b border-[#25332B]/10 pb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#153F2E] text-white">
                      <MessageSquareText className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-display text-sm font-bold text-[#153F2E]">
                        AI-SIPS Assistant
                      </p>
                      <p className="text-[11px] text-[#25332B]/65">
                        Illustrative Skincare Conversation
                      </p>
                    </div>
                  </div>
                </div>

                {/* Chat Thread */}
                <div className="mt-4 max-h-[300px] space-y-3 overflow-y-auto pr-1">
                  {messages.map((msg, i) => (
                    <div
                      key={`${msg.sender}-${i}`}
                      className={`flex ${
                        msg.sender === 'customer' ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed sm:text-sm ${
                          msg.sender === 'customer'
                            ? 'rounded-tr-sm bg-[#E9E3D7] text-[#25332B]'
                            : 'rounded-tl-sm bg-[#F8F7F1] text-[#25332B] border border-[#25332B]/10'
                        }`}
                      >
                        <p className="mb-1 text-[10px] font-semibold text-[#286B4A]">
                          {msg.sender === 'customer' ? 'Mina (Customer)' : 'AI-SIPS'}
                        </p>
                        <p>{msg.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Suggested Action Buttons */}
              <div className="mt-5 border-t border-[#25332B]/10 pt-4">
                <p className="text-[11px] font-semibold text-[#25332B]/70">Suggested Actions</p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleSuggestedAction('routine')}
                    className="rounded-lg bg-[#153F2E] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#286B4A]"
                  >
                    Review My Routine
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSuggestedAction('products')}
                    className="rounded-lg border border-[#153F2E]/25 bg-[#F8F7F1] px-3.5 py-2 text-xs font-semibold text-[#153F2E] transition-colors hover:bg-[#153F2E] hover:text-white"
                  >
                    Check My Products
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSuggestedAction('recommendations')}
                    className="rounded-lg border border-[#153F2E]/25 bg-[#F8F7F1] px-3.5 py-2 text-xs font-semibold text-[#153F2E] transition-colors hover:bg-[#153F2E] hover:text-white"
                  >
                    Explore Recommendations
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Sample AI-Generated Routine Card + Selected Card Context */}
            <div className="flex flex-col justify-between bg-[#F8F7F1]/70 p-6 lg:col-span-5">
              <div>
                <div className="rounded-2xl border border-[#25332B]/10 bg-white p-4">
                  <p className="text-[11px] font-semibold text-[#286B4A]">
                    Active Workspace Panel · {selectedCardObj.title}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#25332B]/85">
                    {selectedCardObj.detail}
                  </p>
                </div>

                {/* Sample AI-Generated Routine Card */}
                <div className="mt-4 rounded-2xl border border-[#153F2E]/20 bg-white p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-semibold text-[#286B4A]">
                        Sample AI-Generated Routine Card
                      </p>
                      <h3 className="mt-0.5 font-display text-base font-bold text-[#153F2E]">
                        Gentle Hydration Support (AM)
                      </h3>
                    </div>
                    <CheckCircle2 className="h-5 w-5 text-[#286B4A]" />
                  </div>

                  <ol className="mt-4 space-y-2 text-xs">
                    {[
                      { step: '01', name: 'Mild Amino Cleanser', note: 'Lukewarm rinse' },
                      { step: '02', name: 'Hyaluronic Balancing Toner', note: 'Apply to damp skin' },
                      { step: '03', name: 'Green Tea Seed Serum', note: 'Lightweight humectant' },
                      { step: '04', name: 'Soothing Barrier Cream', note: 'Locks in moisture' },
                      { step: '05', name: 'Daily Mild UV Sunscreen', note: 'Final morning step' },
                    ].map((row) => (
                      <li
                        key={row.step}
                        className="flex items-center justify-between rounded-xl bg-[#F8F7F1] px-3 py-2"
                      >
                        <span className="font-semibold text-[#25332B]">
                          <span className="mr-2 tabular-nums text-[#286B4A]">{row.step}</span>
                          {row.name}
                        </span>
                        <span className="text-[11px] text-[#25332B]/65">{row.note}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <p className="mt-4 text-[11px] leading-relaxed text-[#25332B]/65">
                Important: These are illustrative assistant interactions and sample routine
                suggestions, not real diagnostic results.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
