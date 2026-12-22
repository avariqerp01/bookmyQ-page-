import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Bell,
  Building2,
  CalendarDays,
  Check,
  Heart,
  MapPin,
  MessageSquare,
  QrCode,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { QMonogram } from './BrandMarks';
import { DEFAULT_BROCHURE_IMAGES, type BrochureImageSet } from '../utils/imageDataUrl';
import type { ModalIntent } from './HeroSection';

/**
 * Exact ISO 216 A4 portrait dimensions at 96 DPI.
 * Ratio: 794 / 1123 = 0.70703 (ISO A4/A3 = 210 / 297 = 0.70707).
 */
export const A4_WIDTH_PX = 794;
export const A4_HEIGHT_PX = 1123;

export const COVER_PILLARS = [
  {
    icon: Smartphone,
    num: '01',
    title: 'BookmyQ Customer App',
    desc: 'Search nearby brands, save favourites, track bookings & get live alerts.',
  },
  {
    icon: MessageSquare,
    num: '02',
    title: '24/7 WhatsApp AI',
    desc: 'Confirms slots in 1.2s, collects UPI deposits & refills cancellations.',
  },
  {
    icon: Building2,
    num: '03',
    title: 'Web, Mobile & Invoicing',
    desc: 'Branded storefronts, <15m QR queues, multi-country tax invoicing & feedback.',
  },
] as const;

export const CUSTOMER_APP_HIGHLIGHTS = [
  {
    icon: MapPin,
    title: 'Search Nearby',
    desc: 'Find verified clinics, salons & arenas by live wait.',
  },
  {
    icon: Heart,
    title: 'Save Favourites',
    desc: 'Pin favourite brands for 1-tap repeat booking.',
  },
  {
    icon: CalendarDays,
    title: 'Past & Upcoming',
    desc: 'Track upcoming slots, visit history & tax invoices.',
  },
  {
    icon: Bell,
    title: 'Alerts & Feedback',
    desc: 'Live queue countdowns, room calls & ratings.',
  },
] as const;

export const BROCHURE_VERTICALS = [
  {
    name: 'Healthcare & Clinics',
    metric: 'Zero Clashes',
    points: ['Doctor & room lock', 'Digital intake & FIFO triage', 'Auto recall reminders'],
  },
  {
    name: 'Beauty, Wellness & Salon',
    metric: '+28% Ticket Yield',
    points: ['Signature tiers & UPI lock', '15 min turnaround buffers', '45-day WA win-backs'],
  },
  {
    name: 'Sports & Recreation',
    metric: '+22% Off-Peak Fill',
    points: ['Peak & daytime court rates', 'Class caps & waitlists', '1-tap QR door entry'],
  },
] as const;

export const BROCHURE_STATS = [
  { val: '+34%', lbl: 'Off-Peak Fill' },
  { val: '<15m', lbl: 'Lobby Wait' },
  { val: '6.8×', lbl: 'Campaign ROAS' },
  { val: '2.4×', lbl: 'Branch Launch' },
] as const;

interface BrochurePageProps {
  onOpenModal?: (intent: ModalIntent) => void;
  interactive?: boolean;
  images?: BrochureImageSet;
}

function SheetImage({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className: string;
}) {
  return (
    <img
      src={src}
      alt={alt}
      loading="eager"
      decoding="sync"
      className={className}
    />
  );
}

export function BrochurePageOne({
  onOpenModal,
  interactive = true,
  images = DEFAULT_BROCHURE_IMAGES,
}: BrochurePageProps) {
  return (
    <article
      style={{ width: `${A4_WIDTH_PX}px`, height: `${A4_HEIGHT_PX}px` }}
      className="brochure-sheet bg-white text-[#404040] flex flex-col justify-between overflow-hidden select-text"
    >
      {/* Signature Marigold Top Accent Bar */}
      <div className="h-[10px] bg-[#FFCC3F] w-full shrink-0" aria-hidden="true" />

      {/* Top Editorial Cover Header + Bold Headline */}
      <div className="px-11 pt-8 pb-6 bg-white shrink-0">
        <div className="flex items-center justify-between gap-4 pb-6 border-b border-[#CAC0B0]/70">
          <div className="inline-flex items-center gap-3.5">
            <span className="w-11 h-11 rounded-xl bg-[#385197] inline-flex items-center justify-center shrink-0">
              <QMonogram className="w-6 h-6 text-[#FFCC3F]" />
            </span>
            <div className="leading-tight">
              <span className="block font-extrabold text-[24px] tracking-tight text-[#404040]">
                Bookmy<span className="text-[#385197]">Q</span>
              </span>
              <span className="block text-[12px] font-semibold text-[#385197] mt-0.5">
                Connected Service Operations &amp; Growth
              </span>
            </div>
          </div>
          <div className="text-right">
            <span className="block text-[11px] font-bold tracking-[0.14em] text-[#404040]/70 uppercase">
              AI Service Operations
            </span>
            <span className="block text-[11px] font-medium text-[#404040]/55 mt-0.5">
              by IntellQ · Page 01 / 02
            </span>
          </div>
        </div>

        {/* Bold Editorial Cover Headline */}
        <div className="mt-7 grid grid-cols-12 gap-6 items-end">
          <div className="col-span-8">
            <p className="text-[11px] font-extrabold tracking-[0.16em] text-[#385197] uppercase mb-2.5">
              One Platform · Every Touchpoint
            </p>
            <h1 className="font-extrabold text-[46px] leading-[1.05] tracking-tight text-[#404040]">
              Turn every booking into{' '}
              <span className="text-[#385197]">smarter growth.</span>
            </h1>
          </div>
          <div className="col-span-4 text-right pb-1">
            <p className="text-[13px] text-[#404040]/80 leading-relaxed">
              Great service deserves better than chaos. Customer app, live queues &amp; WhatsApp
              AI—unified in one platform.
            </p>
          </div>
        </div>
      </div>

      {/* HERO CENTERPIECE: Full-Width Sunlit Editorial Photo + Floating Live Proof */}
      <div className="px-11 flex-1 min-h-0 flex flex-col">
        <div className="relative flex-1 min-h-[380px] rounded-2xl overflow-hidden border border-[#CAC0B0]/80 bg-[#F2EEE7]">
          <SheetImage
            src={images.calmReception}
            alt="Bright sunlit luxury wellness reception desk with effortless mobile check-in"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#404040]/72 via-[#404040]/10 to-transparent"
          />

          {/* Top-Right High-Impact Marigold Callout Block */}
          <div className="absolute top-6 right-6 rounded-xl bg-[#FFCC3F] text-[#404040] px-5 py-3.5 shadow-lg border border-white/60">
            <p className="font-extrabold text-[32px] leading-none tracking-tight tabular-nums">
              -38%
            </p>
            <p className="mt-1.5 text-[11px] font-extrabold uppercase tracking-wider">
              Fewer No-Shows
            </p>
          </div>

          {/* Bottom-Left Floating Q-Assistant Live Booking Confirmation */}
          <div className="absolute bottom-6 left-6 max-w-[390px] rounded-2xl bg-white/95 p-4 shadow-xl border border-[#CAC0B0]/80 flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#385197] bg-[#F2EEE7] shrink-0">
              <SheetImage
                src={images.qMascot}
                alt="Q-Assistant Mascot"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#385197]">
                  <BadgeCheck className="w-4 h-4 text-[#385197] shrink-0" />
                  <span>Confirmed in 1.2s</span>
                </span>
                <span className="text-[11px] font-semibold text-[#404040]/65 tabular-nums">
                  #BMQ-4821
                </span>
              </div>
              <p className="mt-1 text-[13px] font-bold text-[#404040]">
                Hydrafacial · Suite 02 · UPI Paid
              </p>
              <p className="text-[12px] text-[#404040]/75 mt-0.5">
                Live alert sent to BookmyQ Customer App
              </p>
            </div>
          </div>

          {/* Bottom-Right Subtle Location / Context Stamp */}
          <div className="absolute bottom-6 right-6 text-right text-white">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFCC3F]">
              Live Desk Sync
            </p>
            <p className="text-[13px] font-semibold text-white/95 mt-0.5">
              Zero Double-Bookings
            </p>
          </div>
        </div>
      </div>

      {/* 3 High-Impact Core Pillars (Leading with BookmyQ Customer App) */}
      <div className="px-11 py-7 shrink-0">
        <div className="flex items-baseline justify-between gap-3 mb-3.5">
          <p className="text-[11px] font-extrabold tracking-[0.14em] text-[#385197] uppercase">
            Core Platform Pillars
          </p>
          <p className="text-[11px] font-medium text-[#404040]/65">
            Clinics · Salons · Studios · Multi-Branch Chains
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {COVER_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-xl bg-[#F2EEE7] border border-[#CAC0B0]/85 p-5 flex flex-col justify-between min-h-[168px]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="w-10 h-10 rounded-lg bg-[#385197] text-white inline-flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="text-[12px] font-extrabold text-[#385197] tabular-nums">
                    {pillar.num}
                  </span>
                </div>
                <div className="mt-4">
                  <h2 className="font-bold text-[16px] text-[#404040] leading-snug">
                    {pillar.title}
                  </h2>
                  <p className="mt-1.5 text-[12.5px] text-[#404040]/80 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* High-Impact Brand #385197 Proof & CTA Footer Band */}
      <div className="bg-[#385197] text-white px-11 py-7 shrink-0">
        <div className="flex items-center justify-between gap-6">
          <div className="grid grid-cols-4 gap-5 flex-1">
            {BROCHURE_STATS.map((stat) => (
              <div key={stat.lbl}>
                <p className="font-extrabold text-[28px] text-[#FFCC3F] leading-none tabular-nums">
                  {stat.val}
                </p>
                <p className="mt-1.5 text-[11.5px] font-medium text-[#F2EEE7]/92 whitespace-nowrap">
                  {stat.lbl}
                </p>
              </div>
            ))}
          </div>

          {interactive && onOpenModal ? (
            <button
              type="button"
              onClick={() => onOpenModal({ mode: 'trial', planLabel: '14-Day Free Trial' })}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#FFCC3F] text-[#404040] text-[12px] font-extrabold tracking-wide hover:bg-[#F2EEE7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>START FREE TRIAL</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <div className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#FFCC3F] text-[#404040] text-[12px] font-extrabold tracking-wide whitespace-nowrap shrink-0">
              <span>START FREE TRIAL</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export function BrochurePageTwo({
  onOpenModal,
  interactive = true,
  images = DEFAULT_BROCHURE_IMAGES,
}: BrochurePageProps) {
  return (
    <article
      style={{ width: `${A4_WIDTH_PX}px`, height: `${A4_HEIGHT_PX}px` }}
      className="brochure-sheet bg-white text-[#404040] flex flex-col justify-between overflow-hidden select-text"
    >
      {/* Top Signature Brand Blue Bar */}
      <div className="h-[10px] bg-[#385197] w-full shrink-0" aria-hidden="true" />

      {/* Top Running Header */}
      <div className="px-11 pt-6 pb-4 flex items-center justify-between border-b border-[#CAC0B0]/65 shrink-0">
        <div className="inline-flex items-center gap-2.5">
          <QMonogram className="w-5 h-5 text-[#385197]" />
          <span className="font-extrabold text-[15px] tracking-tight text-[#404040]">
            Bookmy<span className="text-[#385197]">Q</span>
            <span className="font-medium text-[#404040]/60 ml-2 text-[12px]">
              Platform Highlights &amp; Industry Playbooks
            </span>
          </span>
        </div>
        <span className="text-[11px] font-semibold text-[#404040]/55 tabular-nums">
          Page 02 / 02
        </span>
      </div>

      {/* Main Content Stack filling the full A4 portrait page cleanly */}
      <div className="px-11 py-6 flex-1 flex flex-col justify-between gap-5 min-h-0">
        {/* Top Sunlit Visual Duo: Web & Mobile Storefront + Multi-Branch Scale */}
        <div className="grid grid-cols-2 gap-4 shrink-0">
          <div className="relative h-[200px] rounded-2xl overflow-hidden border border-[#CAC0B0]/80 bg-[#F2EEE7]">
            <SheetImage
              src={images.storefrontWebMobile}
              alt="BookmyQ branded customer storefront displayed on both desktop web browser and mobile smartphone"
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#404040]/88 via-[#404040]/20 to-transparent"
            />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <p className="text-[11px] font-extrabold tracking-wider text-[#FFCC3F] uppercase">
                Web &amp; Mobile Storefront
              </p>
              <p className="font-bold text-[17px] leading-snug mt-0.5">
                Branded portals live in 5 min.
              </p>
              <p className="text-[11.5px] text-white/85 mt-0.5">
                Live wait badges, add-ons &amp; QR window stands
              </p>
            </div>
          </div>

          <div className="relative h-[200px] rounded-2xl overflow-hidden border border-[#CAC0B0]/80 bg-[#F2EEE7]">
            <SheetImage
              src={images.multibranchOps}
              alt="Executives scaling multi-branch operations with BookmyQ"
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#404040]/88 via-[#404040]/20 to-transparent"
            />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <p className="text-[11px] font-extrabold tracking-wider text-[#FFCC3F] uppercase">
                Multi-Branch Scale
              </p>
              <p className="font-bold text-[17px] leading-snug mt-0.5">
                Launch new outlets 2.4× faster.
              </p>
              <p className="text-[11.5px] text-white/85 mt-0.5">
                Central catalogs, RBAC &amp; overflow routing
              </p>
            </div>
          </div>
        </div>

        {/* Warm #F2EEE7 Q-Assistant Mascot & WhatsApp Feature */}
        <div className="rounded-2xl bg-[#F2EEE7] border border-[#CAC0B0] p-5 grid grid-cols-12 gap-5 items-center shrink-0">
          <div className="col-span-6 space-y-2.5">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#385197] bg-white shrink-0">
                <SheetImage
                  src={images.qMascot}
                  alt="BookmyQ Q-Assistant Mascot"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="text-[11px] font-extrabold tracking-wider text-[#385197] uppercase">
                  Meet Q-Assistant AI
                </p>
                <h2 className="font-bold text-[19px] text-[#404040] leading-snug">
                  24/7 WhatsApp Concierge
                </h2>
              </div>
            </div>
            <p className="text-[12.5px] text-[#404040]/82 leading-relaxed">
              Answers on your verified WhatsApp Business number, confirms slots in 1.2s, collects
              UPI advances, and refills cancellations automatically via waitlist.
            </p>
            <div className="flex items-center gap-4 pt-1 text-[11.5px] font-bold text-[#385197]">
              <span>1.2s Reply Speed</span>
              <span className="text-[#CAC0B0]">•</span>
              <span>48s Waitlist Refill</span>
              <span className="text-[#CAC0B0]">•</span>
              <span>UPI Advance Lock</span>
            </div>
          </div>

          <div className="col-span-6 relative rounded-xl overflow-hidden h-[170px] border border-[#CAC0B0]/80 bg-white">
            <SheetImage
              src={images.whatsappGuest}
              alt="Guest effortlessly confirming a booking on WhatsApp"
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#404040]/70 via-transparent to-transparent"
            />
            <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-white/95 px-3.5 py-2.5 shadow-md border border-[#CAC0B0]/70">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-[#385197]">
                  <BadgeCheck className="w-3.5 h-3.5 text-[#385197] shrink-0" />
                  <span>Q-Assistant · Confirmed #4821</span>
                </span>
                <Sparkles className="w-3.5 h-3.5 text-[#FFCC3F] fill-[#FFCC3F] shrink-0" />
              </div>
              <p className="mt-0.5 text-[12px] font-semibold text-[#404040]">
                Deep Tissue Renewal · Tue 2:00 PM · Suite 02
              </p>
            </div>
          </div>
        </div>

        {/* Dedicated BookmyQ Customer App Spotlight (iOS & Android) */}
        <div className="rounded-2xl bg-[#385197] text-white p-5 shrink-0">
          <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-white/15">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-lg bg-[#FFCC3F] text-[#404040] inline-flex items-center justify-center shrink-0">
                <Smartphone className="w-5 h-5" />
              </span>
              <div>
                <h3 className="font-bold text-[17px] leading-snug text-white">
                  BookmyQ Customer App
                </h3>
                <p className="text-[12px] text-[#F2EEE7]/85">
                  One mobile app for end users to discover, book &amp; track every visit
                </p>
              </div>
            </div>
            <span className="text-[11px] font-extrabold tracking-wider text-[#FFCC3F] uppercase whitespace-nowrap">
              iOS &amp; Android
            </span>
          </div>

          <div className="mt-4 grid grid-cols-4 gap-3">
            {CUSTOMER_APP_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl bg-white/10 border border-white/15 p-3.5"
                >
                  <Icon className="w-4 h-4 text-[#FFCC3F]" />
                  <p className="mt-2 font-bold text-[13px] text-white leading-snug">
                    {item.title}
                  </p>
                  <p className="mt-1 text-[11.5px] text-[#F2EEE7]/85 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tailored Industry Solutions — Clean 3-Column Website Highlights */}
        <div className="shrink-0">
          <div className="flex items-baseline justify-between gap-3 mb-3">
            <h3 className="font-bold text-[17px] text-[#404040] leading-snug">
              Tailored for high-touch service industries
            </h3>
            <span className="text-[11px] font-extrabold tracking-wider text-[#385197] whitespace-nowrap shrink-0 uppercase">
              Pre-Built Templates
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3.5">
            {BROCHURE_VERTICALS.map((vert) => (
              <div
                key={vert.name}
                className="rounded-xl border border-[#CAC0B0] overflow-hidden bg-white flex flex-col"
              >
                <div className="bg-[#F2EEE7] px-4 py-3 border-b border-[#CAC0B0]/75">
                  <p className="font-bold text-[13px] text-[#404040] leading-snug">{vert.name}</p>
                  <p className="mt-1 font-extrabold text-[15px] text-[#385197] tabular-nums">
                    {vert.metric}
                  </p>
                </div>
                <ul className="px-4 py-3 space-y-1.5 flex-1">
                  {vert.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2 text-[11.5px] text-[#404040]/85 leading-snug"
                    >
                      <Check className="w-3.5 h-3.5 text-[#385197] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Brand #404040 Charcoal Back-Cover QR Contact Bar */}
      <div className="bg-[#404040] text-white px-11 py-6 flex items-center justify-between gap-6 shrink-0">
        <div>
          <p className="text-[11px] font-extrabold tracking-[0.12em] text-[#FFCC3F] uppercase">
            BookmyQ by IntellQ · Plans from ₹1,599/mo · 14-Day Free Trial
          </p>
          <p className="mt-1 font-extrabold text-[20px] text-white tracking-tight">
            bookmyq.intellq.com
          </p>
          <p className="text-[12px] text-[#F2EEE7]/82 mt-1">
            connect@intellq.com · Multi-Country Tax Invoicing (GST/VAT) · Feedback Alerts
          </p>
        </div>

        {interactive && onOpenModal ? (
          <button
            type="button"
            onClick={() => onOpenModal({ mode: 'trial', planLabel: '14-Day Free Trial' })}
            aria-label="Scan or click to launch 14-day free trial"
            className="w-16 h-16 rounded-xl bg-[#FFCC3F] text-[#404040] flex items-center justify-center shrink-0 hover:bg-[#F2EEE7] transition-colors cursor-pointer"
          >
            <QrCode className="w-11 h-11" />
          </button>
        ) : (
          <div className="w-16 h-16 rounded-xl bg-[#FFCC3F] text-[#404040] flex items-center justify-center shrink-0">
            <QrCode className="w-11 h-11" />
          </div>
        )}
      </div>
    </article>
  );
}

/**
 * Scales an exact A4 (794 x 1123 px) brochure sheet proportionally to fit
 * any responsive screen container, ensuring the preview is 100% identical to
 * the exported A4 / A3 PDF layout.
 */
export function ScaledBrochureSheet({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(0.75);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(Math.min(1, width / A4_WIDTH_PX));
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={wrapperRef}
      className={`w-full relative overflow-hidden rounded-2xl shadow-xl border border-[#CAC0B0] bg-white print:rounded-none print:shadow-none print:border-0 ${className}`}
      style={{ height: `${Math.round(A4_HEIGHT_PX * scale)}px` }}
    >
      <div
        className="brochure-scale-origin origin-top-left"
        style={{
          width: `${A4_WIDTH_PX}px`,
          height: `${A4_HEIGHT_PX}px`,
          transform: `scale(${scale})`,
        }}
      >
        {children}
      </div>
    </div>
  );
}
