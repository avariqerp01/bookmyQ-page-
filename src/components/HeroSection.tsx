import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  ListOrdered,
  MessageSquare,
  Pause,
  Play,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import {
  HERO_KPI_PROOF,
  HERO_MODULES,
  HERO_REEL_SCENES,
  type HeroAlertCard,
} from '../data/bookmyqData';
import { BookmyQBrandMark, EditorialImage, QMonogram } from './BrandMarks';

export type ModalIntent =
  | { mode: 'trial'; planLabel?: string; vertical?: string }
  | { mode: 'signin' }
  | { mode: 'signup' }
  | { mode: 'briefing'; topic?: string };

interface HeroSectionProps {
  onOpenModal: (intent: ModalIntent) => void;
  onScrollToFilm: () => void;
  onOpenBrochure: () => void;
}

const MODULE_ICONS = {
  'bookmyq-app': Smartphone,
  'whatsapp-ai': MessageSquare,
  'live-queue': ListOrdered,
  'store-builder': LayoutGrid,
  'q-pilot-ai': Sparkles,
} as const;

const SCENE_DURATION_MS = 6500;

function statusColorClass(tone: HeroAlertCard['tone']) {
  switch (tone) {
    case 'danger':
      return 'text-[#FFCC3F]';
    case 'warning':
      return 'text-[#FFCC3F]';
    case 'positive':
      return 'text-[#F2EEE7]';
    default:
      return 'text-[#CAC0B0]';
  }
}

function topBarColorClass(tone: HeroAlertCard['tone']) {
  switch (tone) {
    case 'danger':
      return 'bg-[#FFCC3F]';
    case 'warning':
      return 'bg-[#FFCC3F]';
    case 'positive':
      return 'bg-[#385197]';
    default:
      return 'bg-[#CAC0B0]';
  }
}

export function HeroSection({
  onOpenModal,
  onScrollToFilm,
  onOpenBrochure,
}: HeroSectionProps) {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  const currentScene = HERO_REEL_SCENES[sceneIndex];

  useEffect(() => {
    if (!isPlaying) return;
    const tickMs = 50;
    const step = (tickMs / SCENE_DURATION_MS) * 100;

    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev + step >= 100) {
          setSceneIndex((idx) => (idx + 1) % HERO_REEL_SCENES.length);
          return 0;
        }
        return prev + step;
      });
    }, tickMs);

    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const selectScene = (idx: number) => {
    setSceneIndex(idx);
    setProgress(0);
  };

  const stepScene = (delta: number) => {
    setSceneIndex((idx) => (idx + delta + HERO_REEL_SCENES.length) % HERO_REEL_SCENES.length);
    setProgress(0);
  };

  return (
    <section
      id="hero"
      className="bg-[#F2EEE7] border-b border-[#CAC0B0]"
    >
      {/* Attached-style quiet sub-bar directly below the 3-zone header */}
      <div className="border-b border-[#CAC0B0] bg-[#F2EEE7]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-2.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 text-xs font-medium text-[#404040]/75 hover:text-[#404040] transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to IntellQ Framework</span>
            </a>
            <span aria-hidden="true" className="text-[#CAC0B0]">
              ·
            </span>
            <button
              type="button"
              onClick={onOpenBrochure}
              className="text-xs font-semibold text-[#385197] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Marketing Brochure
            </button>
          </div>
        </div>
      </div>

      {/* Main Hero with Full-Width Product Masthead Row above Split Content + Video */}
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-5 lg:py-6">
        {/* Dedicated Full-Width Brand Masthead Row: Logo + Tagline below (Left), Auth & Trial Actions (Right) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 mb-6 border-b border-[#CAC0B0]">
          <div>
            <BookmyQBrandMark size="lg" />
            <p className="mt-1.5 text-[15px] font-medium text-[#385197]">
              Connected Service Operations &amp; Growth
            </p>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              type="button"
              onClick={() => onOpenModal({ mode: 'trial', planLabel: '14-Day Free Trial' })}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#404040] text-[#F2EEE7] text-xs font-semibold hover:bg-[#385197] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Start Free Trial</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#FFCC3F]" />
            </button>
            <button
              type="button"
              onClick={() => onOpenModal({ mode: 'signin' })}
              className="px-3.5 py-2 rounded-lg bg-white border border-[#CAC0B0] text-[#385197] text-xs font-semibold hover:bg-[#F2EEE7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => onOpenModal({ mode: 'signup' })}
              className="px-4 py-2 rounded-lg bg-[#FFCC3F] border border-[#385197]/30 text-[#404040] text-xs font-semibold hover:bg-[#FFCC3F]/85 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Sign Up
            </button>
          </div>
        </div>

        {/* Row Below: Headline & Modules (Left) aligned flush with Cinema Story Player (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Column: Headline, CTA & 5 clickable module rows */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <div className="pb-4">
                <h1 className="font-[var(--font-display)] font-bold text-[36px] sm:text-[42px] leading-[1.1] tracking-tight text-[#404040]">
                  Run your service business smarter.
                </h1>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#404040]/75">
                  One AI-powered platform for bookings, teams, customers, and operations—with
                  intelligent automation, real-time insights, and AI assistance.
                </p>
                <div className="mt-4 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenModal({ mode: 'trial', planLabel: '14-Day Free Trial' })}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#385197] text-white text-xs font-semibold hover:bg-[#404040] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Start 14-Day Trial</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={onScrollToFilm}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#404040] hover:text-[#385197] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current text-[#385197]" />
                    <span>See How It Works</span>
                  </button>
                </div>
              </div>

              <nav aria-label="BookmyQ modules" className="divide-y divide-[#CAC0B0] border-t border-b border-[#CAC0B0]">
                {HERO_MODULES.map((mod) => {
                  const Icon = MODULE_ICONS[mod.id];
                  const isActive = sceneIndex === mod.sceneIndex;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => selectScene(mod.sceneIndex)}
                      className={`w-full py-2.5 px-2.5 -mx-2.5 rounded-lg text-left flex items-start gap-3 transition-colors cursor-pointer group ${
                        isActive ? 'bg-white' : 'hover:bg-white/70'
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 mt-1 shrink-0 transition-colors ${
                          isActive
                            ? 'text-[#385197]'
                            : 'text-[#385197]/75 group-hover:text-[#385197]'
                        }`}
                      />
                      <span className="flex-1 min-w-0">
                        <span className="flex items-center justify-between gap-2">
                          <span className="text-base font-bold text-[#404040] leading-snug">
                            {mod.name}
                          </span>
                          <span
                            className={`text-xs font-semibold tabular-nums transition-opacity ${
                              isActive
                                ? 'text-[#385197] opacity-100'
                                : 'text-[#404040]/60 opacity-0 group-hover:opacity-100'
                            }`}
                          >
                            0{mod.sceneIndex + 1}
                          </span>
                        </span>
                        <span className="block mt-0.5 text-sm leading-relaxed text-[#404040]/75">
                          {mod.summary}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Right Column: Widescreen Charcoal Cinema 6-Scene Story Player */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="relative flex-1 min-h-[400px] lg:min-h-[450px] rounded-2xl overflow-hidden bg-[#404040] text-[#F2EEE7] border border-[#404040] flex flex-col justify-between">
              {/* Background Editorial Scene with Slow Ken Burns Motion */}
              <div
                key={currentScene.id}
                className="absolute inset-0 overflow-hidden"
              >
                <div className={isPlaying ? 'w-full h-full animate-ken-burns' : 'w-full h-full'}>
                  <EditorialImage
                    src={currentScene.image}
                    alt={currentScene.imageAlt}
                    fallbackTitle={currentScene.headline}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                {/* Measured contrast scrim strictly in #404040 */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-[#404040]/95 via-[#404040]/75 to-[#404040]/60"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#404040]/92 via-transparent to-[#404040]/55"
                />
              </div>

              {/* Top Overlay: BookmyQ mark + Scene index counter */}
              <div className="relative z-10 flex items-center justify-between px-6 pt-5 sm:px-7 sm:pt-6">
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-tight text-white">
                  <span className="w-5 h-5 rounded bg-[#F2EEE7] text-[#404040] inline-flex items-center justify-center">
                    <QMonogram className="w-3.5 h-3.5 text-[#385197]" />
                  </span>
                  <span className="font-[var(--font-display)]">BookmyQ</span>
                </div>

                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={onScrollToFilm}
                    className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-[#F2EEE7]/85 hover:text-[#FFCC3F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>Explore 4-step journey</span>
                  </button>
                  <span className="text-xs font-semibold tabular-nums tracking-wider text-[#F2EEE7]/85">
                    {currentScene.indexLabel}
                  </span>
                </div>
              </div>

              {/* Middle Split Inside Cinema Frame: Headline on Left, Glass Live Alert Cards on Right */}
              <div
                key={`content-${currentScene.id}`}
                className="relative z-10 px-6 sm:px-8 py-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center animate-scene-in"
              >
                <div className="md:col-span-6">
                  <p className="text-xs font-semibold tracking-wide text-[#FFCC3F]">
                    {currentScene.kicker}
                  </p>
                  <h2 className="mt-2.5 font-[var(--font-display)] font-bold text-[30px] sm:text-[36px] leading-[1.12] tracking-tight text-white">
                    {currentScene.headline}
                  </h2>
                  <p className="mt-4 text-[15px] leading-relaxed text-[#F2EEE7]/85 max-w-md">
                    {currentScene.subcopy}
                  </p>
                </div>

                <div className="md:col-span-6 space-y-2.5">
                  {currentScene.alerts.map((alert) => (
                    <div
                      key={alert.title}
                      className="rounded-xl bg-[#404040]/88 backdrop-blur-md border border-[#CAC0B0]/30 px-4 py-3 flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className={`w-5 h-0.5 rounded-full mb-2 ${topBarColorClass(alert.tone)}`} />
                        <p className="text-sm font-semibold text-white leading-snug">
                          {alert.title}
                        </p>
                        <p className="mt-0.5 text-sm text-[#F2EEE7]/80 leading-snug">
                          {alert.detail}
                        </p>
                      </div>
                      <span
                        className={`text-xs font-semibold whitespace-nowrap shrink-0 mt-1 ${statusColorClass(
                          alert.tone
                        )}`}
                      >
                        {alert.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Caption & Interactive 6-Chapter Scrubber */}
              <div className="relative z-10 px-6 pb-5 sm:px-7 sm:pb-6 space-y-3.5">
                <div className="flex items-center justify-center">
                  <span className="px-3.5 py-1.5 rounded-md bg-[#404040]/90 border border-[#CAC0B0]/30 text-sm font-medium tracking-wide text-white">
                    {currentScene.caption}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    aria-label={isPlaying ? 'Pause story reel' : 'Play story reel'}
                    className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                  </button>

                  <div className="flex-1 grid grid-cols-6 gap-1.5" role="tablist" aria-label="Story chapters">
                    {HERO_REEL_SCENES.map((scene, idx) => {
                      const isDone = idx < sceneIndex;
                      const isCurrent = idx === sceneIndex;
                      return (
                        <button
                          key={scene.id}
                          type="button"
                          role="tab"
                          aria-selected={isCurrent}
                          aria-label={`Jump to ${scene.kicker}`}
                          onClick={() => selectScene(idx)}
                          className="h-6 flex items-center cursor-pointer group"
                        >
                          <span className="w-full h-1 rounded-full bg-white/25 overflow-hidden block">
                            <span
                              className="block h-full bg-[#FFCC3F] transition-[width] duration-75"
                              style={{
                                width: isDone ? '100%' : isCurrent ? `${progress}%` : '0%',
                              }}
                            />
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => stepScene(-1)}
                      aria-label="Previous chapter"
                      className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepScene(1)}
                      aria-label="Next chapter"
                      className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column KPI Proof Strip directly below the Hero Split */}
        <div className="mt-6 pt-5 border-t border-[#CAC0B0] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-0 lg:divide-x lg:divide-[#CAC0B0]">
          {HERO_KPI_PROOF.map((kpi, idx) => (
            <div
              key={kpi.title}
              className={`flex items-baseline gap-3.5 ${
                idx === 0 ? 'lg:pr-6' : idx === 3 ? 'lg:pl-6' : 'lg:px-6'
              }`}
            >
              <span className="font-[var(--font-display)] font-bold text-2xl sm:text-[26px] tracking-tight text-[#385197] tabular-nums whitespace-nowrap shrink-0">
                {kpi.value}
              </span>
              <div className="min-w-0">
                <p className="text-base font-bold text-[#404040] leading-snug">
                  {kpi.title}
                </p>
                <p className="text-sm text-[#404040]/75 leading-snug mt-0.5">
                  {kpi.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
