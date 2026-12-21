import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { IMAGES, INSIGHT_BRANCHES } from '../data/bookmyqData';
import { EditorialImage } from './BrandMarks';
import type { ModalIntent } from './HeroSection';

interface BusinessInsightsSectionProps {
  onOpenModal: (intent: ModalIntent) => void;
}

export function BusinessInsightsSection({ onOpenModal }: BusinessInsightsSectionProps) {
  const [branchId, setBranchId] = useState<(typeof INSIGHT_BRANCHES)[number]['id']>('all');

  const branch = INSIGHT_BRANCHES.find((b) => b.id === branchId) ?? INSIGHT_BRANCHES[0];

  return (
    <section id="insights" className="bg-white border-b border-[#CAC0B0]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-10 lg:py-14">
        {/* Header + Interactive Branch Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-5 border-b border-[#CAC0B0]">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#385197]">
              06. Business Insights &amp; Benefits
            </p>
            <h2 className="mt-2 font-[var(--font-display)] font-bold text-[30px] sm:text-[36px] leading-[1.12] tracking-tight text-[#404040]">
              Measurable lift across chair utilisation, retention, and revenue.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Inspect branch insights"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F2EEE7] border border-[#CAC0B0] overflow-x-auto max-w-full"
          >
            {INSIGHT_BRANCHES.map((item) => {
              const active = item.id === branchId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setBranchId(item.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#385197] text-white'
                      : 'text-[#404040]/75 hover:text-[#404040]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Consolidated 12-Column Analytics, Utilisation & Revenue Grid */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 7 Cols: Consolidated Utilisation + Revenue Metrics */}
          <div className="lg:col-span-7 bg-[#F2EEE7] border border-[#CAC0B0] rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5">
            {/* Top 4 Consolidated Outcome KPIs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-4 border-b border-[#CAC0B0]">
              <div>
                <p className="text-xs text-[#404040]/75">Daily Revenue</p>
                <p className="mt-1 font-[var(--font-display)] font-bold text-2xl text-[#404040] tabular-nums">
                  {branch.revenueToday}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#404040]/75">Chair Utilisation</p>
                <p className="mt-1 font-[var(--font-display)] font-bold text-2xl text-[#385197] tabular-nums">
                  {branch.utilizationPct}%
                </p>
              </div>
              <div>
                <p className="text-xs text-[#404040]/75">No-Show Change</p>
                <p className="mt-1 font-[var(--font-display)] font-bold text-2xl text-[#404040] tabular-nums">
                  {branch.noShowDrop}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#404040]/75">Campaign ROAS</p>
                <p className="mt-1 font-[var(--font-display)] font-bold text-2xl text-[#385197] tabular-nums">
                  {branch.campaignRoas}
                </p>
              </div>
            </div>

            {/* Hourly Capacity Utilisation Bars */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <p className="text-sm font-semibold text-[#404040]">
                  Live Slot Utilisation by Daypart
                </p>
                <span className="text-xs text-[#404040]/75 tabular-nums">
                  Off-peak lift {branch.offPeakLift} · Campaign lift {branch.projectedLift}
                </span>
              </div>

              <div className="space-y-2.5">
                {branch.hourlyFill.map((band) => (
                  <div key={band.slot} className="grid grid-cols-12 items-center gap-3">
                    <span className="col-span-3 sm:col-span-2 text-xs text-[#404040]/75 tabular-nums">
                      {band.slot}
                    </span>
                    <div className="col-span-7 sm:col-span-8 h-2.5 rounded-full bg-white overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-[width] duration-300 ${
                          band.slot === '1–4 PM' ? 'bg-[#FFCC3F]' : 'bg-[#385197]'
                        }`}
                        style={{ width: `${band.pct}%` }}
                      />
                    </div>
                    <span className="col-span-2 text-xs font-semibold text-right text-[#404040] tabular-nums">
                      {band.pct}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Q Pilot Executive Readout — Crisp Single-Line Highlight */}
            <div className="pt-4 border-t border-[#CAC0B0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-[#404040]/85 truncate min-w-0">
                <span className="font-semibold text-[#404040]">Q Pilot Summary · </span>
                {branch.qPilotSummary}
              </p>
              <span className="text-xs font-semibold text-[#385197] tabular-nums whitespace-nowrap shrink-0">
                {branch.overflowSaved}
              </span>
            </div>
          </div>

          {/* Right 5 Cols: Editorial Visual + Executive Benefit Ledger */}
          <div className="lg:col-span-5 bg-[#F2EEE7] border border-[#CAC0B0] rounded-2xl overflow-hidden flex flex-col justify-between">
            <div className="relative h-44 bg-[#404040]">
              <EditorialImage
                src={IMAGES.multibranchOps}
                alt="Operations executives reviewing live branch revenue and specialist utilization"
                fallbackTitle="Executive Operations Analytics"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#404040]/90 via-transparent to-transparent"
              />
              <div className="absolute bottom-3.5 left-5 right-5 text-white">
                <p className="text-xs font-semibold text-[#FFCC3F]">{branch.footprint}</p>
                <p className="mt-1 font-[var(--font-display)] font-bold text-base leading-snug">
                  Lobby wait steady at {branch.lobbySla} · Zero leaks
                </p>
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              <dl className="divide-y divide-[#CAC0B0]">
                <div className="pb-2.5 flex items-baseline justify-between gap-4">
                  <dt className="text-xs text-[#404040]/75">Revenue recovery</dt>
                  <dd className="text-sm font-semibold text-[#404040] text-right">
                    Auto-filled cancellations &amp; gaps
                  </dd>
                </div>
                <div className="py-2.5 flex items-baseline justify-between gap-4">
                  <dt className="text-xs text-[#404040]/75">Channel attribution</dt>
                  <dd className="text-sm font-semibold text-[#404040] text-right">
                    WhatsApp, DLT SMS &amp; Email ROAS
                  </dd>
                </div>
                <div className="pt-2.5 flex items-baseline justify-between gap-4">
                  <dt className="text-xs text-[#404040]/75">Rollout velocity</dt>
                  <dd className="text-sm font-semibold text-[#404040] text-right">
                    2.4× faster multi-branch launch
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() =>
                  onOpenModal({ mode: 'briefing', topic: 'ROI & Multi-Branch Insights Briefing' })
                }
                className="w-full py-2.5 px-4 rounded-xl bg-[#404040] text-white text-xs font-semibold hover:bg-[#385197] transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <span>Request Custom ROI Model</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
