import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { INDUSTRY_SOLUTIONS, type IndustrySolution } from '../data/bookmyqData';
import { EditorialImage } from './BrandMarks';
import type { ModalIntent } from './HeroSection';

interface IndustrySolutionsSectionProps {
  onOpenModal: (intent: ModalIntent) => void;
}

export function IndustrySolutionsSection({ onOpenModal }: IndustrySolutionsSectionProps) {
  const [selectedId, setSelectedId] = useState<IndustrySolution['id']>('healthcare');

  const active =
    INDUSTRY_SOLUTIONS.find((s) => s.id === selectedId) ?? INDUSTRY_SOLUTIONS[0];

  return (
    <section id="industries" className="bg-[#F2EEE7] border-b border-[#CAC0B0]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-10 lg:py-14">
        {/* Header + 3 Core Industry Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-5 border-b border-[#CAC0B0]">
          <div className="max-w-xl">
            <p className="text-xs font-semibold text-[#385197]">05. Industry Solutions</p>
            <h2 className="mt-2 font-[var(--font-display)] font-bold text-[30px] sm:text-[36px] leading-[1.12] tracking-tight text-[#404040]">
              Tailored rulesets for high-touch service industries.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Industry solutions"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-white border border-[#CAC0B0] overflow-x-auto max-w-full"
          >
            {INDUSTRY_SOLUTIONS.map((ind) => {
              const selected = ind.id === selectedId;
              return (
                <button
                  key={ind.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setSelectedId(ind.id)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-[#385197] text-white'
                      : 'text-[#404040]/75 hover:text-[#404040]'
                  }`}
                >
                  {ind.index} {ind.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Focused 12-Column Blueprint Showcase */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left 7 Cols: Deep Vertical Specification */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-4 pb-3.5 border-b border-[#CAC0B0]">
                <div>
                  <p className="text-xs font-semibold text-[#385197]">{active.sublabel}</p>
                  <h3 className="mt-1.5 font-[var(--font-display)] font-bold text-[22px] sm:text-[24px] leading-[1.2] text-[#404040] tracking-tight">
                    {active.headline}
                  </h3>
                </div>
              </div>

              <p className="mt-3 text-[15px] text-[#404040]/75 leading-relaxed">{active.summary}</p>

              <ul className="mt-4 space-y-2">
                {active.workflows.map((wf) => (
                  <li key={wf} className="flex items-start gap-3 text-sm text-[#404040]">
                    <Check className="w-4 h-4 text-[#385197] mt-0.5 shrink-0" />
                    <span>{wf}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Default Domain Rules + Action */}
            <div className="pt-4 border-t border-[#CAC0B0] space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {active.rules.map((rule) => (
                  <div
                    key={rule.label}
                    className="rounded-xl bg-white border border-[#CAC0B0] px-3.5 py-2.5"
                  >
                    <p className="text-xs text-[#404040]/70">{rule.label}</p>
                    <p className="mt-1 text-sm font-semibold text-[#404040] tabular-nums">
                      {rule.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    onOpenModal({
                      mode: 'trial',
                      planLabel: 'Growth · 14-Day Free Trial',
                      vertical: active.name,
                    })
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#385197] text-white text-xs font-semibold hover:bg-[#404040] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Launch {active.name} Template</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenModal({ mode: 'briefing', topic: `${active.name} Walkthrough` })
                  }
                  className="text-xs font-semibold text-[#404040] hover:text-[#385197] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Request {active.name} walkthrough →
                </button>
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Full-Height Editorial Domain Visual + Proof */}
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-[#CAC0B0] min-h-[280px] lg:min-h-full bg-[#404040]">
            <EditorialImage
              src={active.image}
              alt={active.imageAlt}
              fallbackTitle={active.name}
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#404040]/92 via-[#404040]/25 to-transparent"
            />
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <p className="text-xs font-semibold text-[#FFCC3F]">{active.name}</p>
              <p className="mt-1 font-[var(--font-display)] font-bold text-[22px] sm:text-[24px] leading-[1.2] tracking-tight tabular-nums">
                {active.metric}
              </p>
              <p className="mt-1 text-sm text-[#F2EEE7]/90 leading-snug">{active.metricDetail}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
