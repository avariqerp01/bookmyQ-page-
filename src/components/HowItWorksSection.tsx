import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Pause, Play } from 'lucide-react';
import { BOOKING_JOURNEY_STEPS } from '../data/bookmyqData';
import { EditorialImage } from './BrandMarks';
import type { ModalIntent } from './HeroSection';

interface HowItWorksSectionProps {
  onOpenModal: (intent: ModalIntent) => void;
}

const AUTO_STEP_MS = 6500;

export function HowItWorksSection({ onOpenModal }: HowItWorksSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoAdvance, setAutoAdvance] = useState(true);

  const step = BOOKING_JOURNEY_STEPS[activeIdx];

  useEffect(() => {
    if (!autoAdvance) return;
    const timer = window.setInterval(() => {
      setActiveIdx((idx) => (idx + 1) % BOOKING_JOURNEY_STEPS.length);
    }, AUTO_STEP_MS);

    return () => window.clearInterval(timer);
  }, [autoAdvance]);

  const selectStage = (idx: number) => {
    setActiveIdx(idx);
    setAutoAdvance(false);
  };

  return (
    <section
      id="how-it-works"
      className="bg-white text-[#404040] border-b border-[#CAC0B0]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-10 lg:py-14">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-5 border-b border-[#CAC0B0]">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#385197]">
              02. How BookmyQ Works
            </p>
            <h2 className="mt-2 font-[var(--font-display)] font-bold text-[30px] sm:text-[36px] leading-[1.12] tracking-tight text-[#404040]">
              The end-to-end booking journey, automated from arrival to close.
            </h2>
          </div>

          <div className="flex flex-col sm:items-end gap-3">
            <p className="text-[15px] text-[#404040]/75 max-w-md lg:text-right leading-relaxed">
              Follow how a single visit flows seamlessly across discovery, live check-in, room
              dispatch, and automated retention.
            </p>
            <button
              type="button"
              onClick={() => setAutoAdvance((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#F2EEE7] border border-[#CAC0B0] text-xs font-semibold text-[#404040] hover:border-[#385197] hover:text-[#385197] transition-colors self-start sm:self-auto cursor-pointer"
            >
              {autoAdvance ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#385197]" />
                  <span>Pause Guided Tour</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current text-[#385197]" />
                  <span>Auto-Play 4 Stages</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Distinct Bright Editorial Split: Vertical 4-Stage Spine (Left) + Daylight Storyboard & Synced Ledger (Right) */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left 5 Cols: Connected Vertical 4-Stage Interactive Timeline */}
          <div
            role="tablist"
            aria-label="End-to-end booking journey stages"
            className="lg:col-span-5 relative flex flex-col justify-between gap-2.5"
          >
            {/* Subtle Vertical Spine Line */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute left-7 top-7 bottom-7 w-px bg-[#CAC0B0]"
            />

            {BOOKING_JOURNEY_STEPS.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => selectStage(idx)}
                  className={`relative text-left rounded-2xl p-4 border transition-colors cursor-pointer flex items-start gap-3.5 ${
                    isActive
                      ? 'bg-[#385197] border-[#385197] text-white shadow-md'
                      : 'bg-[#F2EEE7] border-[#CAC0B0] text-[#404040] hover:border-[#385197]'
                  }`}
                >
                  <span
                    className={`relative z-10 w-8 h-8 rounded-full text-xs font-extrabold inline-flex items-center justify-center shrink-0 tabular-nums mt-0.5 ${
                      isActive
                        ? 'bg-[#FFCC3F] text-[#404040]'
                        : 'bg-white border border-[#CAC0B0] text-[#385197]'
                    }`}
                  >
                    {item.number}
                  </span>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p
                        className={`font-[var(--font-display)] font-bold text-base leading-snug ${
                          isActive ? 'text-white' : 'text-[#404040]'
                        }`}
                      >
                        {item.stageLabel}
                      </p>
                      <span
                        className={`text-xs font-bold tabular-nums whitespace-nowrap shrink-0 ${
                          isActive ? 'text-[#FFCC3F]' : 'text-[#385197]'
                        }`}
                      >
                        {item.metricValue}
                      </span>
                    </div>

                    <p
                      className={`mt-1 text-sm leading-relaxed ${
                        isActive ? 'text-[#F2EEE7]/90' : 'text-[#404040]/75'
                      }`}
                    >
                      {item.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right 7 Cols: Bright Unobstructed Photo + Structured Operational Blueprint */}
          <div
            key={step.id}
            className="lg:col-span-7 rounded-2xl border border-[#CAC0B0] bg-[#F2EEE7] overflow-hidden flex flex-col justify-between animate-scene-in"
          >
            {/* Clean Bright Full-Color Stage Photograph (Zero Dark Scrim Over Content) */}
            <div className="relative h-48 sm:h-52 bg-[#404040] overflow-hidden">
              <EditorialImage
                src={step.image}
                alt={step.imageAlt}
                fallbackTitle={step.stageLabel}
                className="w-full h-full object-cover object-center"
              />
              {/* Crisp Floating Marigold Proof Block */}
              <div className="absolute top-3.5 right-3.5 rounded-xl bg-[#FFCC3F] text-[#404040] px-3.5 py-2 shadow-lg border border-white/60">
                <p className="font-[var(--font-display)] font-extrabold text-xl leading-none tabular-nums">
                  {step.metricValue}
                </p>
                <p className="mt-1 text-xs font-semibold leading-tight">{step.metricLabel}</p>
              </div>

              {/* Clean Bottom-Left Stage Pill Tag */}
              <div className="absolute bottom-3.5 left-3.5 rounded-lg bg-white/95 backdrop-blur-xs border border-[#CAC0B0] px-3 py-1">
                <span className="text-xs font-bold text-[#385197] tabular-nums">
                  Stage {step.number} · {step.stageLabel}
                </span>
              </div>
            </div>

            {/* Bright Operational Stage Detail + Synchronized Desk Automation Ledger */}
            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
              <div>
                <h3 className="font-[var(--font-display)] font-bold text-[22px] sm:text-[24px] leading-[1.2] tracking-tight text-[#404040]">
                  {step.title}
                </h3>
                <p className="mt-2 text-[15px] text-[#404040]/80 leading-relaxed">
                  {step.narration}
                </p>

                {/* Crisp White Operational Execution Table */}
                <div className="mt-4 rounded-xl bg-white border border-[#CAC0B0] divide-y divide-[#CAC0B0]/70">
                  {step.liveEvents.map((ev) => (
                    <div
                      key={`${step.id}-${ev.time}`}
                      className="px-4 py-2.5 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <CheckCircle2 className="w-4 h-4 text-[#385197] shrink-0" />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#404040] leading-snug">
                            {ev.action}
                          </p>
                          <p className="text-xs text-[#404040]/70 tabular-nums">
                            {ev.time} · {ev.actor}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-[#385197] bg-[#F2EEE7] border border-[#CAC0B0]/80 rounded-md px-2.5 py-1 whitespace-nowrap shrink-0">
                        {ev.outcome}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#CAC0B0] flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  {BOOKING_JOURNEY_STEPS.map((dot, idx) => (
                    <button
                      key={dot.id}
                      type="button"
                      onClick={() => selectStage(idx)}
                      aria-label={`View stage ${dot.number}: ${dot.stageLabel}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === activeIdx ? 'w-8 bg-[#385197]' : 'w-2.5 bg-[#CAC0B0] hover:bg-[#404040]/50'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onOpenModal({ mode: 'briefing', topic: `Live Demo · ${step.stageLabel}` })
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#385197] text-white text-xs font-semibold hover:bg-[#404040] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Book Live Walkthrough</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
