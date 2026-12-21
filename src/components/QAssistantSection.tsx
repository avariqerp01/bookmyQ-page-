import { useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  Check,
  CheckCheck,
  Plus,
  Send,
  Sparkles,
} from 'lucide-react';
import {
  Q_CONNECT_WHATSAPP_SCENARIOS,
  Q_CONNECT_WORKSPACE_PROMPTS,
  Q_MASCOT_IMAGE,
  Q_PILOT_ALERTS,
  type QConnectWhatsappScenario,
} from '../data/bookmyqData';
import type { ModalIntent } from './HeroSection';

interface QAssistantSectionProps {
  onOpenModal: (intent: ModalIntent) => void;
}

type ScreenTab = 'whatsapp' | 'qpilot' | 'workspace';

const Q_PILOT_BRANCH_METRICS = {
  all: {
    label: 'All Branches',
    revenue: '₹6,42,800',
    revenueSub: '+18.4% vs last week',
    utilization: '85.4%',
    utilizationSub: '14 active outlets',
    appts: '318',
    apptsSub: '29 waitlist recovered',
    waitSla: '11 min',
    waitSub: 'Target < 15 min SLA',
  },
  koramangala: {
    label: 'Koramangala',
    revenue: '₹1,14,500',
    revenueSub: '+24.1% Signature lift',
    utilization: '91.2%',
    utilizationSub: '12 suites active',
    appts: '64',
    apptsSub: '8 waitlists promoted',
    waitSla: '9 min',
    waitSub: '0 SLA breaches',
  },
  indiranagar: {
    label: 'Indiranagar',
    revenue: '₹82,400',
    revenueSub: 'NOON15 lift active',
    utilization: '84.0%',
    utilizationSub: '8 suites active',
    appts: '47',
    apptsSub: '6 overflow routed',
    waitSla: '12 min',
    waitSub: 'Suite 3 standby ready',
  },
} as const;

export function QAssistantSection({ onOpenModal }: QAssistantSectionProps) {
  const [activeScreen, setActiveScreen] = useState<ScreenTab>('whatsapp');
  const [waScenarioId, setWaScenarioId] = useState<QConnectWhatsappScenario['id']>('book');
  const [pilotBranch, setPilotBranch] = useState<keyof typeof Q_PILOT_BRANCH_METRICS>('all');
  const [triggeredAlerts, setTriggeredAlerts] = useState<Record<string, boolean>>({});
  const [activePromptId, setActivePromptId] = useState<string | null>(null);
  const [mascotFailed, setMascotFailed] = useState(false);

  const waScenario =
    Q_CONNECT_WHATSAPP_SCENARIOS.find((s) => s.id === waScenarioId) ??
    Q_CONNECT_WHATSAPP_SCENARIOS[0];
  const pilotMetrics = Q_PILOT_BRANCH_METRICS[pilotBranch];
  const activePrompt = Q_CONNECT_WORKSPACE_PROMPTS.find((p) => p.id === activePromptId) ?? null;

  const toggleAlertAction = (id: string) => {
    setTriggeredAlerts((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="q-assistant" className="bg-white border-b border-[#CAC0B0]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-10 lg:py-14">
        {/* Top Mascot-Led Editorial Introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pb-6 border-b border-[#CAC0B0]">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#385197]">
              04. AI-Powered Q-Connect &amp; Q-Assistant
            </p>
            <h2 className="mt-2 font-[var(--font-display)] font-bold text-[30px] sm:text-[36px] leading-[1.12] tracking-tight text-[#404040]">
              Meet Q-Assistant—your 24/7 booking concierge and ops copilot.
            </h2>
            <p className="mt-2.5 text-[15px] text-[#404040]/75 leading-relaxed max-w-2xl">
              Explore the original Q-Connect screens in action: WhatsApp Cloud API booking for
              customers, Q Pilot AI capacity alerts for managers, and the Q-Connect copilot
              workspace backed by live branch evidence.
            </p>
          </div>

          {/* Prominent Mascot Identity Card */}
          <div className="lg:col-span-5 bg-[#F2EEE7] border border-[#CAC0B0] rounded-2xl p-4 sm:p-5 flex items-center gap-4">
            <div className="w-20 h-20 rounded-full overflow-hidden bg-white border-2 border-[#385197]/30 shrink-0 flex items-center justify-center">
              {mascotFailed ? (
                <Sparkles className="w-9 h-9 text-[#385197]" />
              ) : (
                <img
                  src={Q_MASCOT_IMAGE}
                  alt="BookmyQ Q-Assistant and Q-Connect AI Mascot"
                  referrerPolicy="no-referrer"
                  onError={() => setMascotFailed(true)}
                  className="w-full h-full object-cover"
                />
              )}
            </div>

            <div className="min-w-0">
              <p className="font-[var(--font-display)] font-bold text-base text-[#404040]">
                Q-Assistant · Q-Connect AI
              </p>
              <p className="mt-1 text-sm text-[#404040]/75">
                24/7 on your official WhatsApp &amp; BookmyQ Control Panel.
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-xs font-semibold tabular-nums text-[#385197]">
                <span>1.2s reply</span>
                <span aria-hidden="true">·</span>
                <span>24/7 active</span>
                <span aria-hidden="true">·</span>
                <span>-38% no-shows</span>
              </div>
            </div>
          </div>
        </div>

        {/* Original Q-Connect 3-Screen Selector Bar */}
        <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Original Q-Connect screens"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F2EEE7] border border-[#CAC0B0] overflow-x-auto max-w-full"
          >
            {(
              [
                { id: 'whatsapp', label: '01. Q-Connect WhatsApp' },
                { id: 'qpilot', label: '02. Q Pilot AI Insights' },
                { id: 'workspace', label: '03. Q-Connect Workspace' },
              ] as const
            ).map((tab) => {
              const selected = activeScreen === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveScreen(tab.id)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-[#385197] text-white'
                      : 'text-[#404040]/75 hover:text-[#404040]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() =>
              onOpenModal({ mode: 'trial', planLabel: 'Growth · Q-Connect & Q-Assistant AI' })
            }
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#385197] text-white text-xs font-semibold hover:bg-[#404040] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
          >
            <span>Connect Your WhatsApp Number</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* SCREEN 01: Sleek Proportioned Q-Connect WhatsApp Phone + Live Scenario Controls */}
        {activeScreen === 'whatsapp' && (
          <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch animate-scene-in">
            {/* Left 5 Cols: Sleek Realistic Smartphone on Warm Alabaster Stage */}
            <div className="lg:col-span-5 bg-[#F2EEE7] border border-[#CAC0B0] rounded-2xl p-5 flex items-center justify-center">
              <div className="w-full max-w-[290px] rounded-[34px] border-[7px] border-[#404040] bg-[#F2EEE7] overflow-hidden shadow-xl flex flex-col">
                {/* Phone Status Bar + Sleek Notch */}
                <div className="bg-[#385197] text-white/90 px-5 pt-2 pb-1 flex items-center justify-between text-[10px] font-semibold tabular-nums">
                  <span>9:41</span>
                  <span aria-hidden="true" className="w-16 h-3.5 rounded-full bg-[#404040]" />
                  <span>5G · 100%</span>
                </div>

                {/* Brand #385197 Chat Header with Mascot */}
                <div className="bg-[#385197] text-white px-3.5 pb-2.5 pt-1 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-8 h-8 rounded-full overflow-hidden bg-white border-[1.5px] border-[#FFCC3F] shrink-0">
                      <img
                        src={Q_MASCOT_IMAGE}
                        alt="Q-Assistant Mascot"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1">
                        <p className="font-semibold text-xs tracking-tight truncate">Q-Assistant</p>
                        <BadgeCheck className="w-3.5 h-3.5 text-[#FFCC3F] shrink-0" aria-hidden="true" />
                      </div>
                      <p className="text-[10px] text-[#F2EEE7]/85 truncate">
                        Verified Business · Online
                      </p>
                    </div>
                  </div>
                  <span className="text-[9px] font-bold text-[#FFCC3F] whitespace-nowrap shrink-0">
                    24/7 AI
                  </span>
                </div>

                {/* Dotted Conversation Canvas in #F2EEE7 */}
                <div
                  className="px-2.5 pt-2.5 pb-2 space-y-2 flex-1 flex flex-col justify-between bg-[#F2EEE7]"
                  style={{
                    backgroundImage: 'radial-gradient(rgba(56, 81, 151, 0.09) 1px, transparent 1px)',
                    backgroundSize: '12px 12px',
                  }}
                >
                  <div className="space-y-2">
                    <div className="text-center">
                      <span className="inline-block px-2 py-0.5 rounded bg-white/90 text-[#404040]/70 text-[9px] font-medium border border-[#CAC0B0]/60">
                        Today · BookmyQ WhatsApp AI
                      </span>
                    </div>

                    {/* Guest Bubble in #FFCC3F/35 */}
                    <div className="flex justify-end">
                      <div className="max-w-[88%] bg-[#FFCC3F]/35 text-[#404040] rounded-xl rounded-tr-none px-2.5 py-1.5 text-[11px] border border-[#FFCC3F]/60">
                        <p className="leading-snug">{waScenario.guestMessage}</p>
                        <div className="mt-0.5 flex items-center justify-end gap-1 text-[9px] text-[#404040]/70 tabular-nums">
                          <span>{waScenario.guestTime}</span>
                          <CheckCheck className="w-3 h-3 text-[#385197]" aria-hidden="true" />
                        </div>
                      </div>
                    </div>

                    {/* Q-Assistant Reply */}
                    <div className="flex justify-start">
                      <div className="max-w-[90%] bg-white text-[#404040] rounded-xl rounded-tl-none px-2.5 py-1.5 text-[11px] border border-[#CAC0B0]/70">
                        <p className="leading-snug">{waScenario.assistantReply}</p>
                        <p className="mt-0.5 text-right text-[9px] text-[#404040]/60 tabular-nums">
                          {waScenario.replyTime}
                        </p>
                      </div>
                    </div>

                    {/* Optional Guest Confirmation Bubble */}
                    {waScenario.guestConfirm && (
                      <div className="flex justify-end">
                        <div className="max-w-[80%] bg-[#FFCC3F]/35 text-[#404040] rounded-xl rounded-tr-none px-2.5 py-1 text-[11px] border border-[#FFCC3F]/60">
                          <p className="leading-snug">{waScenario.guestConfirm}</p>
                          <div className="mt-0.5 flex items-center justify-end gap-1 text-[9px] text-[#404040]/70 tabular-nums">
                            <span>{waScenario.confirmTime}</span>
                            <CheckCheck className="w-3 h-3 text-[#385197]" aria-hidden="true" />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Structured Confirmation Card */}
                    <div className="flex justify-start">
                      <div className="w-[95%] bg-white rounded-xl rounded-tl-none border border-[#385197]/30 overflow-hidden">
                        <div className="h-1 bg-[#385197]" />
                        <div className="p-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[9px] font-bold text-[#385197] tracking-wide">
                              {waScenario.cardStatus}
                            </span>
                            <Sparkles className="w-3 h-3 text-[#FFCC3F] fill-[#FFCC3F] shrink-0" aria-hidden="true" />
                          </div>
                          <p className="mt-0.5 font-semibold text-[11px] text-[#404040]">
                            {waScenario.cardTitle}
                          </p>
                          <div className="mt-0.5 flex items-center gap-1 text-[10px] text-[#404040]/75">
                            <CalendarCheck className="w-3 h-3 text-[#385197] shrink-0" aria-hidden="true" />
                            <span className="truncate">{waScenario.cardMeta}</span>
                          </div>
                          <div className="mt-1.5 pt-1 border-t border-[#CAC0B0]/50 flex items-center justify-between gap-2 text-[9px]">
                            <span className="text-[#385197] font-semibold truncate">
                              {waScenario.cardFooter}
                            </span>
                            <span className="text-[#404040]/65 tabular-nums shrink-0">
                              {waScenario.cardTime}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Input Bar + Sleek Home Indicator */}
                  <div className="pt-1.5">
                    <div className="bg-white rounded-full px-3 py-1.5 flex items-center justify-between gap-2 border border-[#CAC0B0]/80">
                      <span className="text-[10px] text-[#404040]/60 truncate">
                        Message Q-Assistant...
                      </span>
                      <span className="w-5 h-5 rounded-full bg-[#385197] text-white inline-flex items-center justify-center text-[10px] font-bold shrink-0">
                        →
                      </span>
                    </div>
                    <div
                      aria-hidden="true"
                      className="w-20 h-1 rounded-full bg-[#404040]/25 mx-auto mt-2"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right 7 Cols: Scenario Switcher + Synchronized Backend Execution */}
            <div className="lg:col-span-7 bg-[#F2EEE7] border border-[#CAC0B0] rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5">
              <div>
                <p className="text-xs font-semibold text-[#385197]">
                  Original Q-Connect WhatsApp Flows
                </p>
                <h3 className="mt-1.5 font-[var(--font-display)] font-bold text-[22px] sm:text-[24px] leading-[1.2] text-[#404040]">
                  Switch live customer conversations on your verified WhatsApp number.
                </h3>
                <p className="mt-2 text-[15px] text-[#404040]/75 leading-relaxed">
                  Every message checks real specialist and suite availability, locks bookings
                  without clashes, and hands complex requests straight to your front desk.
                </p>

                <div className="mt-4 space-y-2">
                  {Q_CONNECT_WHATSAPP_SCENARIOS.map((sc) => {
                    const active = sc.id === waScenarioId;
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => setWaScenarioId(sc.id)}
                        className={`w-full p-3 rounded-xl border text-left transition-colors flex items-center justify-between gap-4 cursor-pointer ${
                          active
                            ? 'bg-[#385197] border-[#385197] text-white'
                            : 'bg-white border-[#CAC0B0] text-[#404040] hover:border-[#385197]'
                        }`}
                      >
                        <div>
                          <p className="font-[var(--font-display)] font-semibold text-sm">
                            {sc.label}
                          </p>
                          <p
                            className={`mt-0.5 text-xs ${
                              active ? 'text-[#F2EEE7]/85' : 'text-[#404040]/70'
                            }`}
                          >
                            {sc.cardTitle} · {sc.tag}
                          </p>
                        </div>
                        <span
                          className={`text-xs font-semibold whitespace-nowrap shrink-0 ${
                            active ? 'text-[#FFCC3F]' : 'text-[#385197]'
                          }`}
                        >
                          {active ? 'Viewing' : 'Preview →'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-5 border-t border-[#CAC0B0]">
                <p className="text-xs font-medium text-[#404040]/75 mb-3">
                  Synced automatically to your front desk
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {waScenario.syncSteps.map((st) => (
                    <div
                      key={st.label}
                      className="rounded-xl bg-white border border-[#CAC0B0] p-3.5"
                    >
                      <p className="text-[11px] font-semibold text-[#385197] flex items-center gap-1">
                        <Check className="w-3.5 h-3.5 shrink-0" />
                        <span>{st.label}</span>
                      </p>
                      <p className="mt-1 text-xs text-[#404040] leading-snug">{st.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SCREEN 02: Q Pilot AI Insights & Ops Screen with Mascot */}
        {activeScreen === 'qpilot' && (
          <div className="mt-5 bg-white border border-[#CAC0B0] rounded-2xl overflow-hidden animate-scene-in">
            {/* Browser Chrome Strip */}
            <div className="px-5 py-2.5 bg-[#F2EEE7] border-b border-[#CAC0B0] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-[#404040]/75">
                <span>bookmyq.intellq.com/control-panel/q-pilot</span>
              </div>
              <div className="flex items-center gap-1.5">
                {(Object.keys(Q_PILOT_BRANCH_METRICS) as (keyof typeof Q_PILOT_BRANCH_METRICS)[]).map(
                  (key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setPilotBranch(key)}
                      className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        pilotBranch === key
                          ? 'bg-[#385197] text-white'
                          : 'bg-white border border-[#CAC0B0] text-[#404040]/75 hover:text-[#404040]'
                      }`}
                    >
                      {Q_PILOT_BRANCH_METRICS[key].label}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              {/* Brand #404040 Q Pilot AI Insights Banner with Mascot */}
              <div className="bg-[#404040] text-[#F2EEE7] rounded-xl p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#CAC0B0]/25">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-[#FFCC3F] bg-white shrink-0">
                      <img
                        src={Q_MASCOT_IMAGE}
                        alt="Q Pilot AI Insights Mascot"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-[var(--font-display)] font-bold text-base text-white">
                        Q Pilot AI Insights
                      </p>
                      <p className="text-xs text-[#F2EEE7]/75">
                        Real-time capacity alerts, no-show protection &amp; revenue recovery
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveScreen('workspace')}
                    className="text-xs font-semibold text-[#FFCC3F] hover:underline inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
                  >
                    <span>Open Q-Connect Workspace</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* 3 Q Pilot Actionable Alert Cards */}
                <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
                  {Q_PILOT_ALERTS.map((alert) => {
                    const done = Boolean(triggeredAlerts[alert.id]);
                    return (
                      <div
                        key={alert.id}
                        className="bg-white/8 rounded-xl p-4 border border-[#CAC0B0]/25 flex flex-col justify-between gap-4"
                      >
                        <div>
                          <p className="text-[11px] font-semibold text-[#FFCC3F]">{alert.category}</p>
                          <p className="mt-1.5 font-[var(--font-display)] font-semibold text-base text-white">
                            {alert.headline}
                          </p>
                          <p className="mt-1 text-xs text-[#F2EEE7]/80 leading-relaxed">
                            {alert.detail}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleAlertAction(alert.id)}
                          className={`w-full py-2 px-3 rounded-lg text-xs font-semibold transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                            done
                              ? 'bg-[#385197] text-white'
                              : 'bg-[#FFCC3F] text-[#404040] hover:bg-[#F2EEE7]'
                          }`}
                        >
                          {done ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>{alert.doneLabel}</span>
                            </>
                          ) : (
                            <span>{alert.actionLabel}</span>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 4 Alabaster Metric Cards Underneath */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-[#F2EEE7] border border-[#CAC0B0] rounded-xl p-4">
                  <p className="text-xs text-[#404040]/75">Collected Revenue</p>
                  <p className="mt-1 font-[var(--font-display)] font-bold text-2xl text-[#404040] tabular-nums">
                    {pilotMetrics.revenue}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#385197] tabular-nums">
                    {pilotMetrics.revenueSub}
                  </p>
                </div>
                <div className="bg-[#F2EEE7] border border-[#CAC0B0] rounded-xl p-4">
                  <p className="text-xs text-[#404040]/75">Capacity Utilization</p>
                  <p className="mt-1 font-[var(--font-display)] font-bold text-2xl text-[#404040] tabular-nums">
                    {pilotMetrics.utilization}
                  </p>
                  <p className="mt-1 text-xs text-[#404040]/75">{pilotMetrics.utilizationSub}</p>
                </div>
                <div className="bg-[#F2EEE7] border border-[#CAC0B0] rounded-xl p-4">
                  <p className="text-xs text-[#404040]/75">Active Appointments</p>
                  <p className="mt-1 font-[var(--font-display)] font-bold text-2xl text-[#404040] tabular-nums">
                    {pilotMetrics.appts}
                  </p>
                  <p className="mt-1 text-xs text-[#404040]/75">{pilotMetrics.apptsSub}</p>
                </div>
                <div className="bg-[#F2EEE7] border border-[#CAC0B0] rounded-xl p-4">
                  <p className="text-xs text-[#404040]/75">Walk-In Queue SLA</p>
                  <p className="mt-1 font-[var(--font-display)] font-bold text-2xl text-[#404040] tabular-nums">
                    {pilotMetrics.waitSla}
                  </p>
                  <p className="mt-1 text-xs text-[#404040]/75">{pilotMetrics.waitSub}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SCREEN 03: Q-Connect / QPilot Agent Workspace Screen with Centered Mascot */}
        {activeScreen === 'workspace' && (
          <div className="mt-5 bg-white border border-[#CAC0B0] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[420px] animate-scene-in">
            {/* Left Sidebar */}
            <aside className="lg:col-span-3 bg-[#F2EEE7] border-b lg:border-b-0 lg:border-r border-[#CAC0B0] p-4 flex flex-col justify-between gap-4">
              <div>
                <button
                  type="button"
                  onClick={() => setActivePromptId(null)}
                  className="w-full py-2.5 px-3.5 rounded-lg bg-[#385197] text-white text-xs font-semibold hover:bg-[#404040] transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>New conversation</span>
                </button>

                <p className="mt-5 text-[11px] font-medium text-[#404040]/75 px-1">
                  Recent branch briefs
                </p>

                <div className="mt-2 space-y-1">
                  {Q_CONNECT_WORKSPACE_PROMPTS.map((item) => {
                    const selected = activePromptId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActivePromptId(item.id)}
                        className={`w-full text-left px-3 py-2.5 rounded-lg text-xs transition-colors cursor-pointer ${
                          selected
                            ? 'bg-white border border-[#CAC0B0] font-semibold text-[#404040]'
                            : 'text-[#404040]/75 hover:bg-white/80 hover:text-[#404040]'
                        }`}
                      >
                        <p className="truncate">{item.prompt}</p>
                        <p className="mt-0.5 text-[10px] text-[#404040]/60 truncate">
                          {item.time}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-3 border-t border-[#CAC0B0] text-[11px] text-[#404040]/75">
                Changes require confirmation · Cited to live branch rosters
              </div>
            </aside>

            {/* Main Q-Connect Workspace Canvas */}
            <div className="lg:col-span-9 flex flex-col justify-between bg-white">
              {/* Brand #385197 Top Header Bar with Mascot */}
              <div className="bg-[#385197] text-white px-5 py-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-full overflow-hidden bg-white border-2 border-[#FFCC3F] shrink-0">
                    <img
                      src={Q_MASCOT_IMAGE}
                      alt="Q-Connect Copilot Mascot"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-[var(--font-display)] font-bold text-sm">Q-Connect</span>
                      <span className="text-[10px] font-bold text-[#FFCC3F]">COPILOT</span>
                    </div>
                    <p className="text-[11px] text-[#F2EEE7]/80 truncate">
                      Agent Workspace · plans, acts on your confirmation, follows through
                    </p>
                  </div>
                </div>
                <span className="hidden sm:inline text-[11px] text-[#F2EEE7]/75">
                  context: bookmyq-control-panel
                </span>
              </div>

              {/* Center Mascot Welcome OR Active Cited Conversation */}
              <div className="flex-1 p-6 sm:p-8 flex flex-col justify-center">
                {activePrompt ? (
                  <div className="max-w-2xl mx-auto w-full space-y-5 animate-scene-in">
                    <div className="flex justify-end">
                      <div className="rounded-2xl rounded-tr-sm bg-[#404040] text-white px-4 py-3 text-sm max-w-lg">
                        {activePrompt.prompt}
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-full overflow-hidden border border-[#CAC0B0] bg-[#F2EEE7] shrink-0">
                        <img
                          src={Q_MASCOT_IMAGE}
                          alt="Q-Assistant Mascot"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 rounded-2xl rounded-tl-sm bg-[#F2EEE7] border border-[#CAC0B0] p-5">
                        <p className="text-xs font-semibold text-[#385197] mb-1.5">
                          Q-Assistant · Evidence-Backed Response
                        </p>
                        <p className="text-sm text-[#404040] leading-relaxed">
                          {activePrompt.answer}
                        </p>
                        <div className="mt-4 pt-3 border-t border-[#CAC0B0] flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#404040]/75">
                          {activePrompt.citations.map((cite, idx) => (
                            <span key={cite} className="inline-flex items-center gap-2">
                              {idx > 0 && <span aria-hidden="true">·</span>}
                              <span>{cite}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="max-w-2xl mx-auto text-center">
                    <div className="w-20 h-20 rounded-full overflow-hidden mx-auto border-2 border-[#385197]/30 bg-[#F2EEE7]">
                      <img
                        src={Q_MASCOT_IMAGE}
                        alt="Q-Assistant Mascot Greeting"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="mt-4 font-[var(--font-display)] font-bold text-[22px] sm:text-[24px] leading-[1.2] text-[#404040]">
                      Hi, I&apos;m Q-Assistant
                    </h3>
                    <p className="mt-1 text-[15px] text-[#404040]/75">
                      Your Autonomous Service Operations Copilot
                    </p>

                    <div className="mt-6 flex flex-wrap justify-center gap-2.5">
                      {Q_CONNECT_WORKSPACE_PROMPTS.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActivePromptId(item.id)}
                          className="px-4 py-2 rounded-xl bg-[#F2EEE7] border border-[#CAC0B0] text-xs font-medium text-[#404040] hover:border-[#385197] hover:text-[#385197] transition-colors cursor-pointer"
                        >
                          {item.prompt}
                        </button>
                      ))}
                    </div>

                    <p className="mt-5 text-xs text-[#404040]/70">
                      Cited directly to live branch, queue &amp; payment records.
                    </p>
                  </div>
                )}
              </div>

              {/* Bottom Input Prompt Strip */}
              <div className="px-6 pb-5 pt-2">
                <div className="rounded-xl border border-[#CAC0B0] bg-[#F2EEE7] px-4 py-3 flex items-center justify-between gap-3">
                  <span className="text-xs text-[#404040]/70 truncate">
                    Ask about bookings, walk-in queues, tax invoices, or feedback scores...
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setActivePromptId(
                        activePromptId
                          ? Q_CONNECT_WORKSPACE_PROMPTS[
                              (Q_CONNECT_WORKSPACE_PROMPTS.findIndex(
                                (p) => p.id === activePromptId
                              ) +
                                1) %
                                Q_CONNECT_WORKSPACE_PROMPTS.length
                            ].id
                          : Q_CONNECT_WORKSPACE_PROMPTS[0].id
                      )
                    }
                    aria-label="Run sample Q-Connect prompt"
                    className="w-8 h-8 rounded-lg bg-[#385197] text-white inline-flex items-center justify-center hover:bg-[#404040] transition-colors shrink-0 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
