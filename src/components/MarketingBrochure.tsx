import { useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Bell,
  Building2,
  CalendarDays,
  Check,
  Columns2,
  Download,
  Heart,
  Loader2,
  MapPin,
  MessageSquare,
  Printer,
  QrCode,
  Rows2,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { IMAGES, Q_MASCOT_IMAGE } from '../data/bookmyqData';
import { EditorialImage, QMonogram } from './BrandMarks';
import type { ModalIntent } from './HeroSection';

interface MarketingBrochureProps {
  onBackToSite: () => void;
  onOpenModal: (intent: ModalIntent) => void;
}

type LayoutMode = 'spread' | 'stacked';

const COVER_PILLARS = [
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

const CUSTOMER_APP_HIGHLIGHTS = [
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
    desc: 'Queue countdowns, room calls & feedback.',
  },
] as const;

const BROCHURE_VERTICALS = [
  {
    name: 'Healthcare & Clinics',
    metric: 'Zero Clashes',
    points: ['Doctor & room lock', 'Intake & FIFO triage'],
  },
  {
    name: 'Beauty, Wellness & Salon',
    metric: '+28% Ticket Yield',
    points: ['Signature tiers & UPI', '45-day WA win-backs'],
  },
  {
    name: 'Sports & Recreation',
    metric: '+22% Off-Peak Fill',
    points: ['Peak & daytime rates', 'Waitlist & QR entry'],
  },
] as const;

export function MarketingBrochure({ onBackToSite, onOpenModal }: MarketingBrochureProps) {
  const [layout, setLayout] = useState<LayoutMode>('spread');
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);
  const [downloadNote, setDownloadNote] = useState<string | null>(null);
  const page1Ref = useRef<HTMLElement | null>(null);
  const page2Ref = useRef<HTMLElement | null>(null);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = async () => {
    if (isDownloadingPdf || !page1Ref.current || !page2Ref.current) return;
    setIsDownloadingPdf(true);
    setDownloadNote(null);

    try {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      const captureOptions = {
        pixelRatio: 2,
        cacheBust: true,
        backgroundColor: '#ffffff',
        skipAutoScale: true,
      };

      const [page1Img, page2Img] = await Promise.all([
        toPng(page1Ref.current, captureOptions),
        toPng(page2Ref.current, captureOptions),
      ]);

      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
        compress: true,
      });

      const pageW = pdf.internal.pageSize.getWidth();
      const pageH = pdf.internal.pageSize.getHeight();
      const margin = 6;
      const maxW = pageW - margin * 2;
      const maxH = pageH - margin * 2;

      const addFittedPage = (dataUrl: string, el: HTMLElement, isFirst: boolean) => {
        if (!isFirst) pdf.addPage();
        const rect = el.getBoundingClientRect();
        const ratio = rect.width / rect.height;
        let renderW = maxW;
        let renderH = renderW / ratio;
        if (renderH > maxH) {
          renderH = maxH;
          renderW = renderH * ratio;
        }
        const x = (pageW - renderW) / 2;
        const y = (pageH - renderH) / 2;
        pdf.addImage(dataUrl, 'PNG', x, y, renderW, renderH, undefined, 'FAST');
      };

      addFittedPage(page1Img, page1Ref.current, true);
      addFittedPage(page2Img, page2Ref.current, false);

      pdf.save('BookmyQ-Marketing-Brochure.pdf');
      setDownloadNote('PDF downloaded');
      window.setTimeout(() => setDownloadNote(null), 3500);
    } catch {
      window.print();
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F2EEE7] text-[#404040] print:bg-white">
      {/* Clean Bright Brochure Toolbar (Hidden in Print / PDF) */}
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#CAC0B0] print:hidden">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onBackToSite}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#404040]/80 hover:text-[#385197] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Website</span>
            </button>
            <span aria-hidden="true" className="text-[#CAC0B0] hidden sm:inline">
              /
            </span>
            <span className="hidden sm:inline text-xs font-semibold text-[#404040]">
              BookmyQ 2-Page Marketing Brochure
            </span>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <div
              role="tablist"
              aria-label="Brochure preview layout"
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#F2EEE7] border border-[#CAC0B0]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={layout === 'spread'}
                onClick={() => setLayout('spread')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  layout === 'spread'
                    ? 'bg-[#385197] text-white'
                    : 'text-[#404040] hover:text-[#385197]'
                }`}
              >
                <Columns2 className="w-3.5 h-3.5" />
                <span>Foldable Spread</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={layout === 'stacked'}
                onClick={() => setLayout('stacked')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  layout === 'stacked'
                    ? 'bg-[#385197] text-white'
                    : 'text-[#404040] hover:text-[#385197]'
                }`}
              >
                <Rows2 className="w-3.5 h-3.5" />
                <span>2 Single Pages</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#CAC0B0] text-[#404040] text-xs font-semibold hover:border-[#385197] hover:text-[#385197] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={isDownloadingPdf}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#385197] text-white text-xs font-semibold hover:bg-[#404040] disabled:opacity-70 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isDownloadingPdf ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Preparing PDF...</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5 text-[#FFCC3F]" />
                  <span>{downloadNote ?? 'Download 2-Page PDF'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Warm Alabaster Canvas displaying the 2 Brand Brochure Sheets */}
      <div
        className={`mx-auto px-4 sm:px-8 py-8 sm:py-12 print:max-w-none print:p-0 ${
          layout === 'spread' ? 'max-w-[1400px]' : 'max-w-[820px]'
        }`}
      >
        <div
          className={
            layout === 'spread'
              ? 'grid grid-cols-1 xl:grid-cols-2 gap-8 items-stretch print:block print:space-y-0'
              : 'space-y-10 print:space-y-0'
          }
        >
          {/* ================================================================= */}
          {/* PAGE 1: HIGH-IMPACT EDITORIAL FRONT COVER (BRIGHT & PHOTO-LED)    */}
          {/* ================================================================= */}
          <article
            ref={page1Ref}
            className="brochure-page bg-white rounded-2xl overflow-hidden shadow-xl border border-[#CAC0B0] flex flex-col justify-between print:rounded-none print:shadow-none print:border-0"
          >
            {/* Signature Marigold Top Accent Bar */}
            <div className="h-2 bg-[#FFCC3F] w-full" aria-hidden="true" />

            {/* Top Editorial Cover Header + Bold Headline */}
            <div className="px-7 sm:px-9 pt-6 pb-5 bg-white">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#CAC0B0]/70">
                <div className="inline-flex items-center gap-3">
                  <span className="w-9 h-9 rounded-lg bg-[#385197] inline-flex items-center justify-center shrink-0">
                    <QMonogram className="w-5 h-5 text-[#FFCC3F]" />
                  </span>
                  <div className="leading-tight">
                    <span className="block font-extrabold text-xl tracking-tight text-[#404040]">
                      Bookmy<span className="text-[#385197]">Q</span>
                    </span>
                    <span className="block text-[11px] font-medium text-[#385197] mt-0.5">
                      Connected Service Operations &amp; Growth
                    </span>
                  </div>
                </div>
                <span className="text-[11px] font-semibold tracking-wide text-[#404040]/70">
                  AI SERVICE OPERATIONS
                </span>
              </div>

              {/* Bold Editorial Cover Headline */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
                <div className="sm:col-span-8">
                  <h1 className="font-extrabold text-[36px] sm:text-[42px] leading-[1.05] tracking-tight text-[#404040]">
                    Turn every booking into{' '}
                    <span className="text-[#385197]">smarter growth.</span>
                  </h1>
                </div>
                <div className="sm:col-span-4 sm:text-right">
                  <p className="text-xs text-[#404040]/80 leading-relaxed">
                    Great service deserves better than chaos. Customer app, live queues &amp;
                    WhatsApp AI—unified.
                  </p>
                </div>
              </div>
            </div>

            {/* HERO CENTERPIECE: Full-Width Sunlit Editorial Photo + Floating Live Proof */}
            <div className="px-7 sm:px-9">
              <div className="relative h-[285px] sm:h-[310px] rounded-2xl overflow-hidden border border-[#CAC0B0]/70 bg-[#F2EEE7]">
                <EditorialImage
                  src={IMAGES.calmReception}
                  alt="Bright sunlit luxury wellness reception desk with effortless mobile check-in"
                  fallbackTitle="BookmyQ Calm Reception Experience"
                  className="w-full h-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#404040]/70 via-transparent to-transparent"
                />

                {/* Top-Right High-Impact Marigold Callout Block */}
                <div className="absolute top-4 right-4 rounded-xl bg-[#FFCC3F] text-[#404040] px-4 py-2.5 shadow-lg border border-white/50">
                  <p className="font-extrabold text-2xl leading-none tracking-tight tabular-nums">
                    -38%
                  </p>
                  <p className="mt-1 text-[11px] font-bold uppercase tracking-wide">
                    Fewer No-Shows
                  </p>
                </div>

                {/* Bottom-Left Floating Q-Assistant Live Booking Confirmation */}
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-[340px] rounded-xl bg-white/95 backdrop-blur-xs p-3 shadow-lg border border-[#CAC0B0]/70 flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-[#385197] bg-[#F2EEE7] shrink-0">
                    <img
                      src={Q_MASCOT_IMAGE}
                      alt="Q-Assistant Mascot"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#385197]">
                        <BadgeCheck className="w-3.5 h-3.5 text-[#385197]" />
                        <span>Confirmed in 1.2s</span>
                      </span>
                      <span className="text-[11px] font-semibold text-[#404040]/65 tabular-nums">
                        #4821
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-bold text-[#404040] truncate">
                      Hydrafacial · Suite 02 · UPI Paid
                    </p>
                    <p className="text-xs text-[#404040]/75 truncate">
                      Live alert sent to BookmyQ Customer App
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 3 High-Impact Core Pillars (Leading with BookmyQ Customer App) */}
            <div className="px-7 sm:px-9 py-6 flex-1 flex flex-col justify-center">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {COVER_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="rounded-xl bg-[#F2EEE7] border border-[#CAC0B0]/80 p-4 flex flex-col justify-between"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="w-8 h-8 rounded-lg bg-[#385197] text-white inline-flex items-center justify-center">
                          <Icon className="w-4 h-4" />
                        </span>
                        <span className="text-[11px] font-bold text-[#385197] tabular-nums">
                          {pillar.num}
                        </span>
                      </div>
                      <div className="mt-3">
                        <h2 className="font-bold text-base text-[#404040] leading-snug">{pillar.title}</h2>
                        <p className="mt-1 text-xs text-[#404040]/80 leading-relaxed">{pillar.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* High-Impact Brand #385197 Proof & CTA Footer Band */}
            <div className="bg-[#385197] text-white px-7 sm:px-9 py-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="grid grid-cols-4 gap-4 sm:gap-5 flex-1">
                  {[
                    { val: '+34%', lbl: 'Off-Peak Fill' },
                    { val: '<15m', lbl: 'Lobby Wait' },
                    { val: '6.8×', lbl: 'Campaign ROAS' },
                    { val: '2.4×', lbl: 'Branch Launch' },
                  ].map((stat) => (
                    <div key={stat.lbl}>
                      <p className="font-extrabold text-xl sm:text-2xl text-[#FFCC3F] leading-none tabular-nums">
                        {stat.val}
                      </p>
                      <p className="mt-1 text-[11px] font-medium text-[#F2EEE7]/90 whitespace-nowrap">
                        {stat.lbl}
                      </p>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onOpenModal({ mode: 'trial', planLabel: '14-Day Free Trial' })}
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#FFCC3F] text-[#404040] text-xs font-extrabold tracking-wide hover:bg-[#F2EEE7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>START FREE TRIAL</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </article>

          {/* ================================================================= */}
          {/* PAGE 2: STOREFRONT, Q-ASSISTANT, CUSTOMER APP & VERTICALS         */}
          {/* ================================================================= */}
          <article
            ref={page2Ref}
            className="brochure-page bg-white rounded-2xl overflow-hidden shadow-xl border border-[#CAC0B0] flex flex-col justify-between print:rounded-none print:shadow-none print:border-0"
          >
            {/* Top Signature Brand Blue Bar */}
            <div className="h-2 bg-[#385197] w-full" aria-hidden="true" />

            {/* Top Sunlit Visual Duo: Web & Mobile Storefront + Multi-Branch Scale */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 px-6 sm:px-8 pt-6">
              <div className="relative h-44 rounded-xl overflow-hidden border border-[#CAC0B0]/70">
                <EditorialImage
                  src={IMAGES.storefrontWebMobile}
                  alt="BookmyQ branded customer storefront displayed on both desktop web browser and mobile smartphone"
                  fallbackTitle="Web & Mobile Storefront"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#404040]/88 via-transparent to-transparent"
                />
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <p className="text-[11px] font-bold tracking-wider text-[#FFCC3F] uppercase">
                    Web &amp; Mobile Storefront
                  </p>
                  <p className="font-bold text-base leading-snug mt-0.5">
                    Branded portals live in 5 min.
                  </p>
                </div>
              </div>

              <div className="relative h-44 rounded-xl overflow-hidden border border-[#CAC0B0]/70">
                <EditorialImage
                  src={IMAGES.multibranchOps}
                  alt="Executives scaling multi-branch operations with BookmyQ"
                  fallbackTitle="Multi-Branch Command"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#404040]/85 via-transparent to-transparent"
                />
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <p className="text-[11px] font-bold tracking-wider text-[#FFCC3F] uppercase">
                    Multi-Branch Scale
                  </p>
                  <p className="font-bold text-base leading-snug mt-0.5">
                    Launch new outlets 2.4× faster.
                  </p>
                </div>
              </div>
            </div>

            {/* Middle Body: Q-Assistant + Dedicated BookmyQ Customer App + 3 Industries */}
            <div className="px-6 sm:px-8 py-5 flex-1 flex flex-col justify-between gap-4">
              {/* Warm #F2EEE7 Q-Assistant Mascot & WhatsApp Feature */}
              <div className="rounded-2xl bg-[#F2EEE7] border border-[#CAC0B0] p-4 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-6 space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#385197] bg-white shrink-0">
                      <img
                        src={Q_MASCOT_IMAGE}
                        alt="BookmyQ Q-Assistant Mascot"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold tracking-wider text-[#385197] uppercase">
                        Meet Q-Assistant AI
                      </p>
                      <h2 className="font-bold text-base text-[#404040] leading-snug">
                        24/7 WhatsApp Concierge
                      </h2>
                    </div>
                  </div>
                  <p className="text-xs text-[#404040]/80 leading-relaxed">
                    Answers on your verified WhatsApp number, confirms slots in 1.2s, collects UPI
                    advances, and refills cancellations automatically.
                  </p>
                </div>

                {/* Sunlit Lifestyle WhatsApp Photo + Brand Confirmation Overlay */}
                <div className="sm:col-span-6 relative rounded-xl overflow-hidden h-32 border border-[#CAC0B0]/70">
                  <EditorialImage
                    src={IMAGES.whatsappGuest}
                    alt="Guest effortlessly confirming a booking on WhatsApp"
                    fallbackTitle="WhatsApp AI Booking"
                    className="w-full h-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#404040]/70 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-2 left-2 right-2 rounded-lg bg-white/95 backdrop-blur-xs px-2.5 py-2 shadow-md border border-[#CAC0B0]/60">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#385197]">
                        <BadgeCheck className="w-3.5 h-3.5 text-[#385197]" />
                        <span>Q-Assistant · Confirmed #4821</span>
                      </span>
                      <Sparkles className="w-3 h-3 text-[#FFCC3F] fill-[#FFCC3F]" />
                    </div>
                    <p className="mt-0.5 text-xs font-semibold text-[#404040] truncate">
                      Deep Tissue Renewal · Tue 2:00 PM · Suite 02
                    </p>
                  </div>
                </div>
              </div>

              {/* Dedicated BookmyQ Customer App Spotlight (iOS & Android) */}
              <div className="rounded-2xl bg-[#385197] text-white p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/15">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-lg bg-[#FFCC3F] text-[#404040] inline-flex items-center justify-center shrink-0">
                      <Smartphone className="w-4 h-4" />
                    </span>
                    <div>
                      <h3 className="font-bold text-base leading-snug text-white">
                        BookmyQ Customer App
                      </h3>
                      <p className="text-xs text-[#F2EEE7]/85">
                        One mobile app for end users to discover, book &amp; track every visit
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-extrabold tracking-wider text-[#FFCC3F] uppercase">
                    iOS &amp; Android Download
                  </span>
                </div>

                <div className="mt-3.5 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {CUSTOMER_APP_HIGHLIGHTS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="rounded-xl bg-white/10 border border-white/15 p-3"
                      >
                        <Icon className="w-4 h-4 text-[#FFCC3F]" />
                        <p className="mt-1.5 font-bold text-xs text-white leading-snug">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs text-[#F2EEE7]/85 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Tailored Industry Solutions — Clean 3-Column Website Highlights */}
              <div>
                <div className="flex items-baseline justify-between gap-3 mb-2.5">
                  <h3 className="font-bold text-base text-[#404040] leading-snug">
                    Tailored for high-touch service industries
                  </h3>
                  <span className="text-[11px] font-bold text-[#385197] whitespace-nowrap shrink-0">
                    PRE-BUILT TEMPLATES
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {BROCHURE_VERTICALS.map((vert) => (
                    <div
                      key={vert.name}
                      className="rounded-xl border border-[#CAC0B0] overflow-hidden bg-white flex flex-col"
                    >
                      <div className="bg-[#F2EEE7] px-3.5 py-2 border-b border-[#CAC0B0]/70">
                        <p className="font-bold text-xs text-[#404040] leading-snug">
                          {vert.name}
                        </p>
                        <p className="mt-0.5 font-extrabold text-sm text-[#385197] tabular-nums">
                          {vert.metric}
                        </p>
                      </div>
                      <ul className="px-3 py-2.5 space-y-1 flex-1">
                        {vert.points.map((pt) => (
                          <li
                            key={pt}
                            className="flex items-center gap-1.5 text-[11px] text-[#404040]/85 whitespace-nowrap"
                          >
                            <Check className="w-3 h-3 text-[#385197] shrink-0" />
                            <span className="truncate">{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Brand #404040 Charcoal Back-Cover QR Contact Bar */}
            <div className="bg-[#404040] text-white px-7 sm:px-9 py-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold tracking-wider text-[#FFCC3F] uppercase">
                  BookmyQ by IntellQ · Plans from ₹1,599/mo · 14-Day Free Trial
                </p>
                <p className="mt-0.5 font-extrabold text-base text-white">
                  bookmyq.intellq.com
                </p>
                <p className="text-xs text-[#F2EEE7]/80 mt-0.5">
                  connect@intellq.com · Multi-Country Tax Invoicing (GST/VAT) · Feedback Alerts
                </p>
              </div>

              <button
                type="button"
                onClick={() => onOpenModal({ mode: 'trial', planLabel: '14-Day Free Trial' })}
                aria-label="Scan or click to launch 14-day free trial"
                className="w-14 h-14 rounded-xl bg-[#FFCC3F] text-[#404040] flex items-center justify-center shrink-0 hover:bg-[#F2EEE7] transition-colors cursor-pointer"
              >
                <QrCode className="w-10 h-10" />
              </button>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
