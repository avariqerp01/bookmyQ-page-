import { useState } from 'react';
import {
  ArrowRight,
  Bell,
  CalendarDays,
  Check,
  Clock,
  Heart,
  MapPin,
  Monitor,
  Plus,
  Search,
  ShieldCheck,
  Smartphone,
  Users,
} from 'lucide-react';
import { CAPABILITY_GROUPS, IMAGES, type CapabilityGroupId } from '../data/bookmyqData';
import { EditorialImage } from './BrandMarks';
import type { ModalIntent } from './HeroSection';

interface CapabilitiesSectionProps {
  onOpenModal: (intent: ModalIntent) => void;
}

type StoreTheme = 'wellness' | 'clinic' | 'express';
type StoreView = 'showcase' | 'customize';
type AppTab = 'nearby' | 'favourites' | 'bookings' | 'alerts';

interface NearbyEnterprise {
  id: string;
  name: string;
  category: string;
  distance: string;
  wait: string;
  nextSlot: string;
}

const NEARBY_ENTERPRISES: NearbyEnterprise[] = [
  {
    id: 'aura',
    name: 'Aura Skin & Spa Sanctuary',
    category: 'Beauty & Wellness · Koramangala',
    distance: '0.8 km',
    wait: '6 min wait',
    nextSlot: '2:00 PM',
  },
  {
    id: 'meridian',
    name: 'Meridian Dental & Ortho',
    category: 'Healthcare Clinic · Indiranagar',
    distance: '1.4 km',
    wait: '9 min wait',
    nextSlot: '3:15 PM',
  },
  {
    id: 'apex',
    name: 'Apex Padel & Turf Arena',
    category: 'Sports & Recreation · HSR Layout',
    distance: '2.1 km',
    wait: 'Open now',
    nextSlot: '5:00 PM',
  },
];

const APP_BOOKINGS = {
  upcoming: [
    {
      id: 'BMQ-4821',
      enterprise: 'Aura Skin & Spa Sanctuary',
      service: 'Signature Hydrafacial · Suite 02',
      when: 'Tue, 2:00 PM',
      status: 'Confirmed · Token #14',
    },
    {
      id: 'BMQ-4850',
      enterprise: 'Meridian Dental & Ortho',
      service: '6-Month Dental Review · Dr. Meera',
      when: 'Fri, 11:30 AM',
      status: 'Deposit Paid · Intake Ready',
    },
  ],
  past: [
    {
      id: 'BMQ-4412',
      enterprise: 'Aura Skin & Spa Sanctuary',
      service: 'Botanical Scalp Ritual (45 min)',
      when: 'Last Month · ₹2,100',
      status: 'Completed · Tax Invoice',
    },
    {
      id: 'BMQ-4198',
      enterprise: 'Apex Padel & Turf Arena',
      service: 'Court 03 · 60 min Evening Slot',
      when: '2 Months Ago · ₹1,400',
      status: 'Completed · Rebook 1-Tap',
    },
  ],
} as const;

const APP_ALERTS = [
  {
    id: 'a1',
    time: 'Just now',
    title: 'Your turn is up next · Token #14',
    detail: 'Suite 02 at Aura Skin & Spa is prepped — head to reception in 4 mins.',
    tag: 'Live Queue',
  },
  {
    id: 'a2',
    time: '12 min ago',
    title: 'Booking Confirmed · #BMQ-4821',
    detail: 'Signature Hydrafacial locked for Tue 2:00 PM with ₹1,000 UPI advance.',
    tag: 'Confirmed',
  },
  {
    id: 'a3',
    time: 'Yesterday',
    title: 'Share feedback · Meridian Dental',
    detail: 'How was your visit with Dr. Meera Iyer? Rate & view your tax invoice.',
    tag: 'Feedback Alert',
  },
] as const;

const STORE_THEMES: Record<
  StoreTheme,
  {
    label: string;
    bg: string;
    surface: string;
    accent: string;
    accentText: string;
    heading: string;
    tagline: string;
  }
> = {
  wellness: {
    label: 'Warm Wellness',
    bg: 'bg-[#F2EEE7]',
    surface: 'bg-white border-[#CAC0B0]',
    accent: 'bg-[#385197]',
    accentText: 'text-[#385197]',
    heading: 'Aura Skin & Spa Sanctuary',
    tagline: 'Koramangala · Indiranagar · Live booking & QR check-in',
  },
  clinic: {
    label: 'Minimal Clinic',
    bg: 'bg-white',
    surface: 'bg-[#F2EEE7] border-[#CAC0B0]',
    accent: 'bg-[#385197]',
    accentText: 'text-[#385197]',
    heading: 'Meridian Dental & Ortho',
    tagline: 'Board-certified specialists · Instant slot confirmation',
  },
  express: {
    label: 'Express Queue',
    bg: 'bg-[#404040]',
    surface: 'bg-white/10 border-[#CAC0B0]/30',
    accent: 'bg-[#FFCC3F]',
    accentText: 'text-[#FFCC3F]',
    heading: 'Atelier Grooming Bar',
    tagline: 'Walk-in FIFO tokens & 30-minute express chairs',
  },
};

interface QueueGuest {
  token: string;
  name: string;
  service: string;
  waitMin: number;
  state: 'In Room' | 'Called' | 'Waiting';
}

const INITIAL_QUEUE: QueueGuest[] = [
  { token: 'W-18', name: 'Ananya Verma', service: 'Hydrafacial · Suite 02', waitMin: 0, state: 'In Room' },
  { token: 'W-19', name: 'Rohan Kapoor', service: 'Scalp Ritual · Suite 04', waitMin: 2, state: 'Called' },
  { token: 'W-20', name: 'Priya Nair', service: 'LED Recovery', waitMin: 9, state: 'Waiting' },
  { token: 'W-21', name: 'Vikram Rao', service: 'Skin Consult', waitMin: 14, state: 'Waiting' },
];

const ROSTER_SLOTS = [
  { time: '11:00 AM', specialist: 'Dr. Meera Iyer', room: 'Suite 02 · Hydra Device', status: 'Locked · 60m + 10m buffer' },
  { time: '12:10 PM', specialist: 'Dr. Meera Iyer', room: 'Suite 02 · Turnaround', status: 'Sanitization gap protected' },
  { time: '12:20 PM', specialist: 'Arjun Menon', room: 'Suite 04 · Laser Bay', status: '2-way Google Cal synced' },
  { time: '01:00 PM', specialist: 'Kavya Nair', room: 'Suite 01 · Consult', status: 'Available · Zero conflict' },
];

const RBAC_ROLES = [
  { role: 'Owner', scope: 'All branches · Payouts · Tax · Audit Logs', mfa: '2FA Enforced' },
  { role: 'Regional Lead', scope: 'Assigned city outlets · Rosters · Campaigns', mfa: '2FA Enforced' },
  { role: 'Front Desk', scope: 'Live FIFO Queue · Check-In · UPI Deposits', mfa: 'Branch Scoped' },
  { role: 'Specialist', scope: 'Own calendar · Intake notes · Room status', mfa: 'Self Scoped' },
];

export function CapabilitiesSection({ onOpenModal }: CapabilitiesSectionProps) {
  const [activeId, setActiveId] = useState<CapabilityGroupId>('customer-app');
  const [appTab, setAppTab] = useState<AppTab>('nearby');
  const [searchQuery, setSearchQuery] = useState('');
  const [favouriteIds, setFavouriteIds] = useState<string[]>(['aura', 'meridian']);
  const [bookingFilter, setBookingFilter] = useState<'upcoming' | 'past'>('upcoming');
  const [storeView, setStoreView] = useState<StoreView>('showcase');
  const [storeTheme, setStoreTheme] = useState<StoreTheme>('wellness');
  const [showWait, setShowWait] = useState(true);
  const [queueList, setQueueList] = useState<QueueGuest[]>(INITIAL_QUEUE);
  const [nextTokenNum, setNextTokenNum] = useState(22);

  const activeGroup = CAPABILITY_GROUPS.find((g) => g.id === activeId) ?? CAPABILITY_GROUPS[0];
  const themeConfig = STORE_THEMES[storeTheme];
  const isDarkTheme = storeTheme === 'express';

  const toggleFavourite = (id: string) => {
    setFavouriteIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const filteredNearby = NEARBY_ENTERPRISES.filter((ent) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return ent.name.toLowerCase().includes(q) || ent.category.toLowerCase().includes(q);
  });

  const favouriteList = NEARBY_ENTERPRISES.filter((ent) => favouriteIds.includes(ent.id));

  const handleIssueWalkIn = () => {
    const token = `W-${nextTokenNum}`;
    setNextTokenNum((n) => n + 1);
    setQueueList((prev) => [
      ...prev,
      {
        token,
        name: `Walk-in Guest #${nextTokenNum}`,
        service: 'Express Consultation',
        waitMin: Math.max(8, prev.filter((g) => g.state === 'Waiting').length * 6 + 6),
        state: 'Waiting',
      },
    ]);
  };

  const handleCallNext = () => {
    setQueueList((prev) => {
      const nextWaitingIdx = prev.findIndex((g) => g.state === 'Waiting');
      if (nextWaitingIdx === -1) return INITIAL_QUEUE;
      return prev.map((g, idx) => {
        if (g.state === 'Called') return { ...g, state: 'In Room', waitMin: 0 };
        if (idx === nextWaitingIdx) return { ...g, state: 'Called', waitMin: 1 };
        if (g.state === 'Waiting') return { ...g, waitMin: Math.max(4, g.waitMin - 5) };
        return g;
      });
    });
  };

  return (
    <section id="capabilities" className="bg-[#F2EEE7] border-b border-[#CAC0B0]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-10 lg:py-14">
        {/* Header + 6 Consolidated Capability Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-5 border-b border-[#CAC0B0]">
          <div className="max-w-xl">
            <p className="text-xs font-semibold text-[#385197]">03. Key Capabilities</p>
            <h2 className="mt-2 font-[var(--font-display)] font-bold text-[30px] sm:text-[36px] leading-[1.12] tracking-tight text-[#404040]">
              Six core pillars powering customers and branches.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Key capability groups"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-white border border-[#CAC0B0] overflow-x-auto max-w-full"
          >
            {CAPABILITY_GROUPS.map((group) => {
              const selected = group.id === activeId;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(group.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-[#385197] text-white'
                      : 'text-[#404040]/75 hover:text-[#404040]'
                  }`}
                >
                  {group.index} {group.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* 12-Column Interactive Capability Detail + Live Preview */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left 5 Cols: Capability Details & Quantified Proof */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#385197]">
                {activeGroup.index} {activeGroup.name}
              </p>
              <h3 className="mt-2 font-[var(--font-display)] font-bold text-[22px] sm:text-[24px] leading-[1.2] tracking-tight text-[#404040]">
                {activeGroup.headline}
              </h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#404040]/75">
                {activeGroup.summary}
              </p>

              <ul className="mt-4 space-y-2 pt-4 border-t border-[#CAC0B0]">
                {activeGroup.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-[#404040]">
                    <Check className="w-4 h-4 text-[#385197] mt-0.5 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 pt-4 border-t border-[#CAC0B0] flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-[var(--font-display)] font-bold text-2xl sm:text-3xl text-[#385197] tabular-nums">
                  {activeGroup.metric}
                </p>
                <p className="mt-0.5 text-xs text-[#404040]/75 max-w-[230px]">
                  {activeGroup.metricLabel}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenModal({ mode: 'trial', planLabel: `14-Day Trial · ${activeGroup.name}` })
                }
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#404040] text-white text-xs font-semibold hover:bg-[#385197] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore {activeGroup.name}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right 7 Cols: Interactive Workspace / Mobile App Preview */}
          <div className="lg:col-span-7 bg-white border border-[#CAC0B0] rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
            {activeId === 'customer-app' && (
              <div className="flex-1 flex flex-col justify-between gap-5">
                {/* Customer App Header & Interactive Tabs */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#CAC0B0]">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-lg bg-[#385197] text-[#FFCC3F] inline-flex items-center justify-center shrink-0">
                      <Smartphone className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-base font-bold text-[#404040] leading-snug">BookmyQ Customer App</p>
                      <p className="text-xs text-[#404040]/70">
                        Available on iOS App Store &amp; Google Play
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 bg-[#F2EEE7] p-1 rounded-lg border border-[#CAC0B0]">
                    {(
                      [
                        { id: 'nearby', label: 'Nearby', icon: MapPin },
                        { id: 'favourites', label: 'Favourites', icon: Heart },
                        { id: 'bookings', label: 'Bookings', icon: CalendarDays },
                        { id: 'alerts', label: 'Live Alerts', icon: Bell },
                      ] as const
                    ).map((t) => {
                      const Icon = t.icon;
                      const active = appTab === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setAppTab(t.id)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                            active
                              ? 'bg-[#385197] text-white'
                              : 'text-[#404040]/75 hover:text-[#404040]'
                          }`}
                        >
                          <Icon className="w-3 h-3" />
                          <span>{t.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* App Tab 1: Search Nearby Enterprises */}
                {appTab === 'nearby' && (
                  <div className="space-y-3.5">
                    <div className="relative">
                      <Search className="w-4 h-4 text-[#404040]/55 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search nearby clinics, salons, spas or sports turfs..."
                        aria-label="Search nearby enterprises"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F2EEE7] border border-[#CAC0B0] text-xs text-[#404040] focus:outline-none focus:border-[#385197]"
                      />
                    </div>

                    <div className="space-y-2.5">
                      {filteredNearby.map((ent) => {
                        const isFav = favouriteIds.includes(ent.id);
                        return (
                          <div
                            key={ent.id}
                            className="rounded-xl bg-[#F2EEE7]/70 border border-[#CAC0B0] px-4 py-3 flex flex-wrap items-center justify-between gap-3"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <p className="text-sm font-bold text-[#404040] truncate">
                                  {ent.name}
                                </p>
                                <span className="text-[11px] font-semibold text-[#385197] tabular-nums shrink-0">
                                  {ent.distance}
                                </span>
                              </div>
                              <p className="text-xs text-[#404040]/75 mt-0.5">
                                {ent.category} · <span className="font-semibold text-[#404040]">{ent.wait}</span>
                              </p>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => toggleFavourite(ent.id)}
                                aria-label={isFav ? `Remove ${ent.name} from favourites` : `Save ${ent.name} as favourite`}
                                className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                                  isFav
                                    ? 'bg-[#FFCC3F] border-[#FFCC3F] text-[#404040]'
                                    : 'bg-white border-[#CAC0B0] text-[#404040]/60 hover:text-[#385197]'
                                }`}
                              >
                                <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  onOpenModal({ mode: 'trial', planLabel: `BookmyQ App · ${ent.name}` })
                                }
                                className="px-3 py-1.5 rounded-lg bg-[#385197] text-white text-xs font-semibold hover:bg-[#404040] transition-colors cursor-pointer"
                              >
                                Book {ent.nextSlot}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* App Tab 2: Saved Favourite Enterprises */}
                {appTab === 'favourites' && (
                  <div className="space-y-3">
                    <p className="text-xs text-[#404040]/75">
                      Pinned enterprises stay ready for 1-tap repeat booking.
                    </p>
                    {favouriteList.length === 0 ? (
                      <div className="rounded-xl bg-[#F2EEE7] border border-[#CAC0B0] p-6 text-center text-xs text-[#404040]/75">
                        Tap the heart icon on any nearby enterprise to save it to your favourites.
                      </div>
                    ) : (
                      <div className="space-y-2.5">
                        {favouriteList.map((ent) => (
                          <div
                            key={ent.id}
                            className="rounded-xl bg-[#F2EEE7] border border-[#CAC0B0] px-4 py-3.5 flex items-center justify-between gap-3"
                          >
                            <div>
                              <p className="text-sm font-bold text-[#404040]">{ent.name}</p>
                              <p className="text-xs text-[#404040]/75 mt-0.5">
                                {ent.category} · Next available {ent.nextSlot}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                onOpenModal({ mode: 'trial', planLabel: `1-Tap Rebook · ${ent.name}` })
                              }
                              className="px-3.5 py-1.5 rounded-lg bg-[#FFCC3F] text-[#404040] text-xs font-bold hover:bg-[#385197] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                            >
                              Book Again
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* App Tab 3: Past & Upcoming Bookings */}
                {appTab === 'bookings' && (
                  <div className="space-y-3.5">
                    <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#F2EEE7] border border-[#CAC0B0]">
                      <button
                        type="button"
                        onClick={() => setBookingFilter('upcoming')}
                        className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                          bookingFilter === 'upcoming'
                            ? 'bg-[#385197] text-white'
                            : 'text-[#404040]/75 hover:text-[#404040]'
                        }`}
                      >
                        Upcoming ({APP_BOOKINGS.upcoming.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setBookingFilter('past')}
                        className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                          bookingFilter === 'past'
                            ? 'bg-[#385197] text-white'
                            : 'text-[#404040]/75 hover:text-[#404040]'
                        }`}
                      >
                        Past Visits ({APP_BOOKINGS.past.length})
                      </button>
                    </div>

                    <div className="space-y-2.5">
                      {APP_BOOKINGS[bookingFilter].map((item) => (
                        <div
                          key={item.id}
                          className="rounded-xl bg-[#F2EEE7]/75 border border-[#CAC0B0] px-4 py-3.5 flex flex-wrap items-center justify-between gap-3"
                        >
                          <div>
                            <p className="text-[11px] font-bold text-[#385197] tabular-nums">
                              #{item.id} · {item.when}
                            </p>
                            <p className="text-sm font-bold text-[#404040] mt-0.5">
                              {item.enterprise}
                            </p>
                            <p className="text-xs text-[#404040]/75">{item.service}</p>
                          </div>
                          <span className="text-xs font-semibold text-[#404040] bg-white border border-[#CAC0B0] rounded-lg px-2.5 py-1">
                            {item.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* App Tab 4: Live Notifications & Alerts */}
                {appTab === 'alerts' && (
                  <div className="space-y-2.5">
                    {APP_ALERTS.map((alert) => (
                      <div
                        key={alert.id}
                        className="rounded-xl bg-[#F2EEE7] border border-[#CAC0B0] px-4 py-3.5 flex items-start justify-between gap-3"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-bold uppercase text-[#385197]">
                              {alert.tag}
                            </span>
                            <span className="text-[10px] text-[#404040]/60 tabular-nums">
                              · {alert.time}
                            </span>
                          </div>
                          <p className="text-sm font-bold text-[#404040] mt-0.5">{alert.title}</p>
                          <p className="text-xs text-[#404040]/75 mt-0.5">{alert.detail}</p>
                        </div>
                        <Bell className="w-4 h-4 text-[#385197] shrink-0 mt-1" />
                      </div>
                    ))}
                  </div>
                )}

                <div className="pt-3 border-t border-[#CAC0B0] flex flex-wrap items-center justify-between gap-2 text-xs text-[#404040]/75">
                  <span>Live sync with queue, WhatsApp AI &amp; storefront</span>
                  <span className="font-semibold text-[#385197]">Free download · iOS &amp; Android</span>
                </div>
              </div>
            )}

            {activeId === 'storefront' && (
              <div className="flex-1 flex flex-col justify-between gap-4">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-[#CAC0B0]">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-lg bg-[#385197] text-[#FFCC3F] inline-flex items-center justify-center shrink-0">
                      <Monitor className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-base font-bold text-[#404040] leading-snug">
                        Web &amp; Mobile Customer Storefront
                      </p>
                      <p className="text-xs text-[#404040]/70">
                        bookmyq.intellq.com/your-brand · Responsive desktop &amp; mobile
                      </p>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1 bg-[#F2EEE7] p-1 rounded-lg border border-[#CAC0B0]">
                    <button
                      type="button"
                      onClick={() => setStoreView('showcase')}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        storeView === 'showcase'
                          ? 'bg-[#385197] text-white'
                          : 'text-[#404040]/75 hover:text-[#404040]'
                      }`}
                    >
                      Web &amp; Mobile Preview
                    </button>
                    <button
                      type="button"
                      onClick={() => setStoreView('customize')}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        storeView === 'customize'
                          ? 'bg-[#385197] text-white'
                          : 'text-[#404040]/75 hover:text-[#404040]'
                      }`}
                    >
                      Theme Customizer
                    </button>
                  </div>
                </div>

                {storeView === 'showcase' ? (
                  <div className="flex-1 flex flex-col justify-between gap-4">
                    <div className="relative rounded-xl overflow-hidden border border-[#CAC0B0] bg-[#F2EEE7] h-[250px] sm:h-[285px]">
                      <EditorialImage
                        src={IMAGES.storefrontWebMobile}
                        alt="BookmyQ branded customer booking storefront displayed side by side on a laptop web browser and mobile smartphone"
                        fallbackTitle="Web & Mobile Customer Storefront"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="rounded-xl bg-[#F2EEE7] border border-[#CAC0B0] px-3.5 py-2.5">
                        <p className="text-xs font-bold text-[#385197]">Desktop Web Portal</p>
                        <p className="mt-0.5 text-xs text-[#404040]/80 truncate">
                          Menu, live slots &amp; UPI checkout
                        </p>
                      </div>
                      <div className="rounded-xl bg-[#F2EEE7] border border-[#CAC0B0] px-3.5 py-2.5">
                        <p className="text-xs font-bold text-[#385197]">Mobile Storefront</p>
                        <p className="mt-0.5 text-xs text-[#404040]/80 truncate">
                          QR booking—no app install
                        </p>
                      </div>
                      <div className="rounded-xl bg-[#F2EEE7] border border-[#CAC0B0] px-3.5 py-2.5">
                        <p className="text-xs font-bold text-[#385197]">Live Wait Sync</p>
                        <p className="mt-0.5 text-xs text-[#404040]/80 truncate">
                          Real-time wait &amp; room status
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex-1 flex flex-col justify-between gap-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-1.5">
                        {(['wellness', 'clinic', 'express'] as StoreTheme[]).map((key) => (
                          <button
                            key={key}
                            type="button"
                            onClick={() => setStoreTheme(key)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                              storeTheme === key
                                ? 'bg-[#385197] text-white'
                                : 'bg-[#F2EEE7] text-[#404040]/75 hover:text-[#404040]'
                            }`}
                          >
                            {STORE_THEMES[key].label}
                          </button>
                        ))}
                      </div>
                      <label className="inline-flex items-center gap-1.5 text-xs text-[#404040]/75 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={showWait}
                          onChange={(e) => setShowWait(e.target.checked)}
                          className="accent-[#385197]"
                        />
                        <span>Show live lobby wait</span>
                      </label>
                    </div>

                    {/* Side-by-side Web + Mobile live theme preview */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-stretch">
                      <div
                        className={`sm:col-span-8 rounded-xl p-4 border transition-colors ${themeConfig.bg} ${
                          isDarkTheme ? 'border-[#CAC0B0]/30 text-white' : 'border-[#CAC0B0] text-[#404040]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3 pb-3 border-b border-current/15">
                          <div>
                            <p className={`text-[11px] font-semibold ${themeConfig.accentText}`}>
                              Web · bookmyq.intellq.com/aura
                            </p>
                            <h4 className="mt-0.5 font-[var(--font-display)] font-bold text-sm">
                              {themeConfig.heading}
                            </h4>
                          </div>
                          {showWait && (
                            <span className="text-[11px] font-semibold tabular-nums shrink-0">
                              11m wait
                            </span>
                          )}
                        </div>

                        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {[
                            { name: 'Signature Hydrafacial', dur: '60 min', price: '₹3,200', sig: true },
                            { name: 'Botanical Scalp Ritual', dur: '45 min', price: '₹2,100', sig: false },
                          ].map((svc) => (
                            <div key={svc.name} className={`rounded-lg border p-3 ${themeConfig.surface}`}>
                              <div className="flex items-center justify-between text-[11px]">
                                <span className="opacity-70 tabular-nums">{svc.dur}</span>
                                {svc.sig && (
                                  <span className={`font-semibold ${themeConfig.accentText}`}>
                                    Signature
                                  </span>
                                )}
                              </div>
                              <p className="mt-1 text-xs font-semibold">{svc.name}</p>
                              <div className="mt-2.5 flex items-center justify-between">
                                <span className="text-xs font-semibold tabular-nums">{svc.price}</span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    onOpenModal({ mode: 'trial', planLabel: 'Storefront Trial' })
                                  }
                                  className={`px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer ${
                                    themeConfig.accent
                                  } ${isDarkTheme ? 'text-[#404040]' : 'text-white'}`}
                                >
                                  Book
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Compact Mobile Phone Mirror */}
                      <div
                        className={`sm:col-span-4 rounded-xl p-3.5 border-2 flex flex-col justify-between transition-colors ${themeConfig.bg} ${
                          isDarkTheme ? 'border-[#FFCC3F]/60 text-white' : 'border-[#404040] text-[#404040]'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between text-[10px] font-bold uppercase opacity-75 pb-2 border-b border-current/15">
                            <span>Mobile View</span>
                            {showWait && <span className="tabular-nums">11m wait</span>}
                          </div>
                          <p className="mt-2 text-xs font-bold leading-snug">{themeConfig.heading}</p>
                          <div className={`mt-2 rounded-lg border p-2.5 ${themeConfig.surface}`}>
                            <p className="text-[11px] font-semibold">Signature Hydrafacial</p>
                            <p className="text-[10px] opacity-75 mt-0.5">Today · 4:30 PM · ₹3,200</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            onOpenModal({ mode: 'trial', planLabel: 'Mobile Storefront Trial' })
                          }
                          className={`mt-3 w-full py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer ${
                            themeConfig.accent
                          } ${isDarkTheme ? 'text-[#404040]' : 'text-white'}`}
                        >
                          Book on Mobile
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeId === 'queue' && (
              <div className="flex-1 flex flex-col justify-between gap-5">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#CAC0B0]">
                  <div>
                    <p className="text-sm font-semibold text-[#404040]">
                      Live FIFO Queue &amp; Check-In Desk
                    </p>
                    <p className="text-xs text-[#404040]/75">
                      Issue a walk-in token or call the next guest to a suite.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleIssueWalkIn}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#CAC0B0] text-xs font-semibold text-[#404040] hover:border-[#385197] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Walk-In Token</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleCallNext}
                      className="px-3.5 py-1.5 rounded-lg bg-[#385197] text-white text-xs font-semibold hover:bg-[#404040] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Call Next Guest
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#CAC0B0] text-[11px] font-medium text-[#404040]/70">
                        <th className="py-2 pr-3">Token</th>
                        <th className="py-2 pr-3">Guest</th>
                        <th className="py-2 pr-3">Service</th>
                        <th className="py-2 pr-3 text-right">Est. Wait</th>
                        <th className="py-2 text-right">Stage</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#CAC0B0]/70 text-sm">
                      {queueList.slice(0, 5).map((row) => (
                        <tr key={row.token}>
                          <td className="py-3 pr-3 text-xs font-semibold text-[#404040] tabular-nums">
                            {row.token}
                          </td>
                          <td className="py-3 pr-3 font-medium text-[#404040]">{row.name}</td>
                          <td className="py-3 pr-3 text-xs text-[#404040]/75">{row.service}</td>
                          <td className="py-3 pr-3 text-xs text-right tabular-nums text-[#404040]">
                            {row.waitMin === 0 ? 'Seated' : `${row.waitMin} min`}
                          </td>
                          <td className="py-3 text-right text-xs font-semibold">
                            <span
                              className={
                                row.state === 'Called'
                                  ? 'text-[#385197]'
                                  : row.state === 'In Room'
                                  ? 'text-[#404040]'
                                  : 'text-[#404040]/65'
                              }
                            >
                              {row.state}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="pt-3 border-t border-[#CAC0B0] flex items-center justify-between text-xs text-[#404040]/75 tabular-nums">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#385197]" />
                    Waiting: {queueList.filter((g) => g.state === 'Waiting').length}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#385197]" />
                    Lobby SLA: &lt; 15 min
                  </span>
                </div>
              </div>
            )}

            {activeId === 'rosters' && (
              <div className="flex-1 flex flex-col justify-between gap-5">
                <div className="flex items-center justify-between pb-4 border-b border-[#CAC0B0]">
                  <div>
                    <p className="text-sm font-semibold text-[#404040]">
                      Dual-Resource Specialist &amp; Equipment Lock
                    </p>
                    <p className="text-xs text-[#404040]/75">
                      Reserves specialist, suite &amp; cleanup buffer atomically.
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#385197]">Google + Outlook Sync</span>
                </div>

                <div className="divide-y divide-[#CAC0B0]/70">
                  {ROSTER_SLOTS.map((slot) => (
                    <div
                      key={`${slot.time}-${slot.specialist}`}
                      className="py-3.5 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="text-xs font-semibold text-[#404040] tabular-nums w-16">
                          {slot.time}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-[#404040]">{slot.specialist}</p>
                          <p className="text-xs text-[#404040]/75">{slot.room}</p>
                        </div>
                      </div>
                      <span className="text-xs font-medium text-[#385197]">{slot.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeId === 'multibranch' && (
              <div className="flex-1 flex flex-col justify-between gap-5">
                <div className="flex items-center justify-between pb-4 border-b border-[#CAC0B0]">
                  <div>
                    <p className="text-sm font-semibold text-[#404040]">
                      Cross-Branch Overflow &amp; Blueprint Sync
                    </p>
                    <p className="text-xs text-[#404040]/75">
                      Clone menus in minutes &amp; auto-route peak overflow.
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#385197]">14 Active Outlets</span>
                </div>

                <div className="divide-y divide-[#CAC0B0]/70">
                  {[
                    { branch: 'Koramangala Flagship', load: '94% full', rule: 'Auto-routing overflow to Indiranagar (2.4 km)' },
                    { branch: 'Indiranagar Studio', load: '84% full', rule: 'Received 6 redirected VIP bookings today' },
                    { branch: 'Bandra West Clinic', load: '89% full', rule: 'Synced master catalog + regional tax rules (GST/VAT)' },
                    { branch: 'Jubilee Hills Launch', load: 'Live in 4h', rule: 'Cloned 48 services & 12 room templates' },
                  ].map((item) => (
                    <div
                      key={item.branch}
                      className="py-3.5 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#404040]">{item.branch}</p>
                        <p className="text-xs text-[#404040]/75 mt-0.5">{item.rule}</p>
                      </div>
                      <span className="text-xs font-semibold text-[#385197] tabular-nums">
                        {item.load}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeId === 'governance' && (
              <div className="flex-1 flex flex-col justify-between gap-5">
                <div className="flex items-center justify-between pb-4 border-b border-[#CAC0B0]">
                  <div>
                    <p className="text-sm font-semibold text-[#404040]">
                      Multi-Country Tax Invoicing, Feedback &amp; RBAC
                    </p>
                    <p className="text-xs text-[#404040]/75">
                      Country-based taxes (GST/VAT/Sales Tax), invoices &amp; feedback alerts.
                    </p>
                  </div>
                  <ShieldCheck className="w-5 h-5 text-[#385197]" />
                </div>

                <div className="divide-y divide-[#CAC0B0]/70">
                  {RBAC_ROLES.map((r) => (
                    <div
                      key={r.role}
                      className="py-3.5 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#404040]">{r.role}</p>
                        <p className="text-xs text-[#404040]/75 mt-0.5">{r.scope}</p>
                      </div>
                      <span className="text-xs font-semibold text-[#385197]">{r.mfa}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
