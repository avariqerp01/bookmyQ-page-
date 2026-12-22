import { useEffect, useRef, useState } from 'react';
import { toCanvas } from 'html-to-image';
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Check,
  Copy,
  Download,
  Loader2,
  MessageSquare,
  Share2,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import { QMonogram } from './BrandMarks';
import {
  DEFAULT_SOCIAL_IMAGES,
  getSocialImageDataUrls,
  type SocialImageSet,
} from '../utils/imageDataUrl';

interface SocialLaunchKitModalProps {
  open: boolean;
  onClose: () => void;
}

type PostId = 'debut-square' | 'before-after' | 'whatsapp-ai' | 'linkedin-banner' | 'story-vertical';

interface PostMeta {
  id: PostId;
  title: string;
  platform: string;
  width: number;
  height: number;
  filename: string;
  captionLabel: string;
  caption: string;
}

const SOCIAL_POSTS: PostMeta[] = [
  {
    id: 'debut-square',
    title: '01 · Brand Debut Post',
    platform: 'Instagram · LinkedIn · Facebook (1080×1080)',
    width: 1080,
    height: 1080,
    filename: 'BookmyQ-IntellQ-Debut-1080x1080.png',
    captionLabel: 'Instagram & Facebook Caption',
    caption: `Great service deserves better than chaos. ✨

Today marks the debut of IntellQ—a new technology brand by Avariq Tech Solutions Pvt. Ltd.—and our very first product: BookmyQ.

Walk into almost any busy clinic, salon, or sports arena and you’ll see unread WhatsApp chats, double-booked chairs, and paper tokens. The teams delivering the service are brilliant—their tools just haven’t caught up.

BookmyQ brings everything into one calm, connected platform:
📱 Customer App (iOS & Android) — discover nearby brands, save favourites & track live wait alerts
💬 24/7 WhatsApp AI (Q-Assistant) — confirms slots in 1.2s, collects UPI deposits & refills cancellations
⏱️ Live FIFO Queues & Branded Storefronts — live in 5 minutes with QR check-in
🧾 Multi-Branch Control & GST/VAT Invoicing

Built for Clinics • Salons & Wellness • Sports & Recreation.
Plans from ₹1,599/mo · 14-day free trial → bookmyq.intellq.com

#BookmyQ #IntellQ #AvariqTechSolutions #ProductLaunch #ServiceOperations #WhatsAppAI #SmartBooking #StartupLaunch`,
  },
  {
    id: 'before-after',
    title: '02 · Before vs. After',
    platform: 'Carousel / Problem–Solution (1080×1080)',
    width: 1080,
    height: 1080,
    filename: 'BookmyQ-Before-After-1080x1080.png',
    captionLabel: 'Carousel Slide Caption',
    caption: `Paper tokens. Unread WhatsApp messages. Double-booked chairs. Guests asking “How much longer?”

We built BookmyQ (by IntellQ · Avariq Tech Solutions Pvt. Ltd.) to replace reception-desk chaos with calm, predictable service flow:
• Scheduled visits & walk-in FIFO tokens in one unified desk
• Zero double-bookings across staff, suites & equipment
• Real-time lobby wait ETAs under 15 minutes

Your service deserves better. Try BookmyQ free for 14 days → bookmyq.intellq.com

#BookmyQ #IntellQ #AvariqTechSolutions #ClinicTech #SalonManagement #QueueManagement #CustomerExperience`,
  },
  {
    id: 'whatsapp-ai',
    title: '03 · Q-Assistant AI',
    platform: 'Feature Spotlight (1080×1080)',
    width: 1080,
    height: 1080,
    filename: 'BookmyQ-QAssistant-AI-1080x1080.png',
    captionLabel: 'Feature Post Caption',
    caption: `Meet Q-Assistant—your 24/7 WhatsApp AI concierge inside BookmyQ.

Clients simply message your verified WhatsApp Business number:
✅ Confirms slots in 1.2 seconds
✅ Collects UPI advance deposits to cut no-shows by 38%
✅ Auto-refills cancelled slots from your waitlist in 48 seconds
✅ Syncs instantly with the BookmyQ Customer App

Powered by IntellQ, a part of Avariq Tech Solutions Pvt. Ltd.
Start your 14-day free trial → bookmyq.intellq.com

#QAssistant #BookmyQ #IntellQ #AvariqTechSolutions #WhatsAppAI #BusinessAutomation #AIForBusiness`,
  },
  {
    id: 'linkedin-banner',
    title: '04 · LinkedIn / X Launch Card',
    platform: 'Landscape Banner (1200×628)',
    width: 1200,
    height: 628,
    filename: 'BookmyQ-IntellQ-LinkedIn-1200x628.png',
    captionLabel: 'LinkedIn Founder / Company Post',
    caption: `Today is a proud milestone for all of us at Avariq Tech Solutions Pvt. Ltd.

We are officially unveiling IntellQ—our dedicated brand focused on practical, human-first AI for everyday businesses—alongside our debut platform, BookmyQ.

Why we built it:
Great clinics, salons, wellness studios, and sports arenas lose hours and loyal customers every week to missed WhatsApp inquiries, double-booked slots, and out-of-sync spreadsheets across branches.

BookmyQ replaces that friction with one connected platform:
• BookmyQ Customer App (iOS & Android) for discovery, favourites & live alerts
• Q-Assistant: 24/7 WhatsApp AI for instant bookings, UPI deposits & waitlist recovery
• Branded web & mobile storefronts live in 5 minutes with QR check-in
• Conflict-free rosters, live FIFO queues, multi-country tax invoicing (GST/VAT) & feedback alerts

This is Day 1 for IntellQ and BookmyQ—and we’re just getting started.

Explore or start a 14-day free trial: bookmyq.intellq.com
Write to us: connect@intellq.com

If you run a service business or know someone tired of reception chaos, drop a comment or DM—we’d love to show you around.

#BookmyQ #IntellQ #AvariqTechSolutions #ProductLaunch #SaaS #IndiaTech #ServiceOperations #AI`,
  },
  {
    id: 'story-vertical',
    title: '05 · Story / Status Frame',
    platform: 'IG Story · WhatsApp Status · Reel Cover (1080×1920)',
    width: 1080,
    height: 1920,
    filename: 'BookmyQ-IntellQ-Story-1080x1920.png',
    captionLabel: 'WhatsApp Broadcast & Story Text',
    caption: `Big news to share! 🎉

At Avariq Tech Solutions Pvt. Ltd., we’re officially introducing IntellQ—and our very first product: BookmyQ.

If you run (or know someone who runs) a clinic, salon, spa, studio, or sports arena, BookmyQ unifies bookings, live walk-in queues, 24/7 WhatsApp AI, a Customer App & GST/VAT invoicing in one simple platform.

Take a look: bookmyq.intellq.com
14-day free trial available · connect@intellq.com`,
  },
];

function BrandHeader({
  light = false,
  compact = false,
}: {
  light?: boolean;
  compact?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-6 w-full">
      <div className="inline-flex items-center gap-4">
        <span
          className={`inline-flex items-center justify-center rounded-2xl shrink-0 ${
            compact ? 'w-12 h-12' : 'w-14 h-14'
          } ${light ? 'bg-[#FFCC3F] text-[#385197]' : 'bg-[#385197] text-[#FFCC3F]'}`}
        >
          <QMonogram className={compact ? 'w-7 h-7' : 'w-8 h-8'} />
        </span>
        <div className="leading-tight">
          <div
            className={`font-extrabold tracking-tight ${
              compact ? 'text-[30px]' : 'text-[34px]'
            } ${light ? 'text-white' : 'text-[#404040]'}`}
          >
            Bookmy<span className={light ? 'text-[#FFCC3F]' : 'text-[#385197]'}>Q</span>
          </div>
          <div
            className={`text-[15px] font-semibold mt-0.5 ${
              light ? 'text-[#F2EEE7]/90' : 'text-[#385197]'
            }`}
          >
            by IntellQ · Avariq Tech Solutions Pvt. Ltd.
          </div>
        </div>
      </div>

      <div
        className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-full border shrink-0 ${
          light
            ? 'bg-white/12 border-white/25 text-white'
            : 'bg-[#F2EEE7] border-[#CAC0B0] text-[#404040]'
        }`}
      >
        <QMonogram className={`w-5 h-5 ${light ? 'text-[#FFCC3F]' : 'text-[#385197]'}`} />
        <span className="text-[15px] font-extrabold tracking-tight">
          Intell<span className={light ? 'text-[#FFCC3F]' : 'text-[#385197]'}>Q</span>
        </span>
        <span
          className={`text-[11px] font-bold uppercase tracking-widest pl-2 border-l ${
            light ? 'border-white/30 text-[#FFCC3F]' : 'border-[#CAC0B0] text-[#385197]'
          }`}
        >
          Debut
        </span>
      </div>
    </div>
  );
}

function PostCreative({
  postId,
  images,
}: {
  postId: PostId;
  images: SocialImageSet;
}) {
  if (postId === 'debut-square') {
    return (
      <div
        style={{ width: 1080, height: 1080 }}
        className="bg-white text-[#404040] flex flex-col justify-between overflow-hidden"
      >
        <div className="h-3 bg-[#FFCC3F] w-full shrink-0" />

        <div className="px-14 pt-10 pb-6 shrink-0">
          <BrandHeader />
          <div className="mt-9">
            <p className="text-[15px] font-extrabold tracking-[0.18em] text-[#385197] uppercase mb-3">
              First Introduction · Day One
            </p>
            <h1 className="font-extrabold text-[66px] leading-[1.03] tracking-tight text-[#404040]">
              Great service deserves{' '}
              <span className="text-[#385197]">better than chaos.</span>
            </h1>
            <p className="mt-5 text-[22px] text-[#404040]/80 leading-snug max-w-[900px]">
              Meet <strong>BookmyQ</strong>—one calm platform for customer bookings, live walk-in
              queues, 24/7 WhatsApp AI &amp; multi-branch growth.
            </p>
          </div>
        </div>

        <div className="px-14 flex-1 min-h-0 flex flex-col pb-7">
          <div className="relative flex-1 rounded-3xl overflow-hidden border-2 border-[#CAC0B0]">
            <img
              src={images.calmReception}
              alt="Sunlit wellness reception desk"
              loading="eager"
              decoding="sync"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#404040]/72 via-transparent to-transparent" />

            <div className="absolute top-6 right-6 rounded-2xl bg-[#FFCC3F] text-[#404040] px-6 py-4 shadow-xl">
              <p className="font-extrabold text-[40px] leading-none tabular-nums">-38%</p>
              <p className="text-[13px] font-extrabold uppercase tracking-wider mt-1">
                Fewer No-Shows
              </p>
            </div>

            <div className="absolute bottom-6 left-6 rounded-2xl bg-white/95 px-5 py-4 shadow-xl border border-[#CAC0B0] flex items-center gap-4">
              <img
                src={images.qMascot}
                alt="Q-Assistant Mascot"
                loading="eager"
                decoding="sync"
                className="w-16 h-16 rounded-full border-2 border-[#385197] object-cover shrink-0"
              />
              <div>
                <p className="text-[14px] font-bold text-[#385197] flex items-center gap-1.5">
                  <BadgeCheck className="w-4 h-4" />
                  <span>Confirmed in 1.2s · #BMQ-4821</span>
                </p>
                <p className="text-[19px] font-extrabold text-[#404040] mt-0.5">
                  Customer App · WhatsApp AI · Live Queue
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#385197] text-white px-14 py-7 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-10">
            {[
              { val: '+34%', lbl: 'Off-Peak Fill' },
              { val: '<15m', lbl: 'Lobby Wait' },
              { val: '2.4×', lbl: 'Faster Rollout' },
            ].map((s) => (
              <div key={s.lbl}>
                <p className="font-extrabold text-[34px] text-[#FFCC3F] leading-none tabular-nums">
                  {s.val}
                </p>
                <p className="text-[14px] text-[#F2EEE7]/90 mt-1">{s.lbl}</p>
              </div>
            ))}
          </div>
          <div className="text-right">
            <p className="text-[13px] font-bold uppercase tracking-widest text-[#FFCC3F]">
              14-Day Free Trial
            </p>
            <p className="text-[24px] font-extrabold mt-0.5">bookmyq.intellq.com</p>
          </div>
        </div>
      </div>
    );
  }

  if (postId === 'before-after') {
    return (
      <div
        style={{ width: 1080, height: 1080 }}
        className="bg-[#F2EEE7] text-[#404040] flex flex-col justify-between overflow-hidden"
      >
        <div className="h-3 bg-[#385197] w-full shrink-0" />

        <div className="px-12 pt-9 pb-6 shrink-0">
          <BrandHeader compact />
          <h1 className="mt-7 font-extrabold text-[54px] leading-[1.05] tracking-tight text-[#404040]">
            Same busy team.{' '}
            <span className="text-[#385197]">Completely different day.</span>
          </h1>
        </div>

        <div className="px-12 flex-1 min-h-0 grid grid-cols-2 gap-6 pb-8">
          {/* BEFORE */}
          <div className="rounded-3xl overflow-hidden bg-white border-2 border-[#CAC0B0] flex flex-col">
            <div className="relative h-[420px]">
              <img
                src={images.chaosDesk}
                alt="Busy reception desk chaos"
                loading="eager"
                decoding="sync"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#404040]/75 via-transparent to-transparent" />
              <span className="absolute top-5 left-5 px-4 py-1.5 rounded-full bg-[#404040] text-[#FFCC3F] text-[14px] font-extrabold uppercase tracking-wider">
                Before BookmyQ
              </span>
            </div>
            <div className="p-7 flex-1 flex flex-col justify-center space-y-3">
              <p className="text-[24px] font-extrabold text-[#404040] leading-tight">
                Reception Chaos
              </p>
              <ul className="space-y-2 text-[19px] text-[#404040]/80">
                <li>• 14 unread WhatsApp inquiries</li>
                <li>• Double-booked chairs &amp; suites</li>
                <li>• Paper walk-in pads, no live ETA</li>
              </ul>
            </div>
          </div>

          {/* AFTER */}
          <div className="rounded-3xl overflow-hidden bg-[#385197] text-white border-2 border-[#385197] flex flex-col">
            <div className="relative h-[420px]">
              <img
                src={images.queueStudio}
                alt="Calm studio queue management"
                loading="eager"
                decoding="sync"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#385197]/80 via-transparent to-transparent" />
              <span className="absolute top-5 left-5 px-4 py-1.5 rounded-full bg-[#FFCC3F] text-[#404040] text-[14px] font-extrabold uppercase tracking-wider">
                With BookmyQ
              </span>
            </div>
            <div className="p-7 flex-1 flex flex-col justify-center space-y-3">
              <p className="text-[24px] font-extrabold text-[#FFCC3F] leading-tight">
                Calm, Connected Flow
              </p>
              <ul className="space-y-2 text-[19px] text-[#F2EEE7]">
                <li>✓ Instant 24/7 WhatsApp AI replies</li>
                <li>✓ Zero clashes across staff &amp; rooms</li>
                <li>✓ Live FIFO queue under 15 minutes</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-[#404040] text-white px-12 py-6 flex items-center justify-between shrink-0">
          <p className="text-[18px] font-semibold text-[#F2EEE7]">
            Clinics · Salons &amp; Spas · Sports &amp; Recreation
          </p>
          <p className="text-[22px] font-extrabold text-[#FFCC3F]">bookmyq.intellq.com</p>
        </div>
      </div>
    );
  }

  if (postId === 'whatsapp-ai') {
    return (
      <div
        style={{ width: 1080, height: 1080 }}
        className="bg-white text-[#404040] flex flex-col justify-between overflow-hidden"
      >
        <div className="h-3 bg-[#FFCC3F] w-full shrink-0" />

        <div className="px-14 pt-10 shrink-0">
          <BrandHeader compact />
        </div>

        <div className="px-14 flex-1 min-h-0 flex flex-col justify-center gap-7 py-6">
          <div className="flex items-center gap-6">
            <img
              src={images.qMascot}
              alt="Q-Assistant Mascot"
              loading="eager"
              decoding="sync"
              className="w-28 h-28 rounded-full border-4 border-[#385197] bg-[#F2EEE7] object-cover shrink-0 shadow-md"
            />
            <div>
              <p className="text-[15px] font-extrabold tracking-[0.16em] text-[#385197] uppercase">
                Meet Q-Assistant AI
              </p>
              <h1 className="font-extrabold text-[54px] leading-[1.06] tracking-tight text-[#404040] mt-1">
                Books slots on WhatsApp{' '}
                <span className="text-[#385197]">in 1.2 seconds.</span>
              </h1>
            </div>
          </div>

          <div className="relative h-[430px] rounded-3xl overflow-hidden border-2 border-[#CAC0B0]">
            <img
              src={images.whatsappGuest}
              alt="Guest booking on WhatsApp"
              loading="eager"
              decoding="sync"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#404040]/72 via-transparent to-transparent" />
            <div className="absolute bottom-7 left-7 right-7 rounded-2xl bg-white/96 p-5 shadow-2xl border border-[#CAC0B0] flex items-center justify-between gap-4">
              <div>
                <p className="text-[16px] font-bold text-[#385197] flex items-center gap-2">
                  <BadgeCheck className="w-5 h-5" />
                  <span>Q-Assistant · Verified WhatsApp Cloud API</span>
                </p>
                <p className="text-[24px] font-extrabold text-[#404040] mt-1">
                  Hydra-Glow Facial · Today 5:30 PM · UPI Deposit Paid
                </p>
              </div>
              <Sparkles className="w-9 h-9 text-[#FFCC3F] fill-[#FFCC3F] shrink-0" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-5">
            {[
              { icon: MessageSquare, val: '1.2s', lbl: 'AI reply & slot lock' },
              { icon: Smartphone, val: '48s', lbl: 'Auto waitlist refill' },
              { icon: Building2, val: 'GST/VAT', lbl: 'Instant tax invoicing' },
            ].map(({ icon: Icon, val, lbl }) => (
              <div
                key={lbl}
                className="rounded-2xl bg-[#F2EEE7] border border-[#CAC0B0] px-6 py-5 flex items-center gap-4"
              >
                <span className="w-12 h-12 rounded-xl bg-[#385197] text-[#FFCC3F] inline-flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6" />
                </span>
                <div>
                  <p className="font-extrabold text-[26px] text-[#404040] leading-none">{val}</p>
                  <p className="text-[14px] font-semibold text-[#404040]/75 mt-1">{lbl}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#385197] text-white px-14 py-6 flex items-center justify-between shrink-0">
          <p className="text-[17px] font-medium text-[#F2EEE7]">
            A product of <strong className="text-white">Avariq Tech Solutions Pvt. Ltd.</strong>
          </p>
          <p className="text-[22px] font-extrabold text-[#FFCC3F]">bookmyq.intellq.com</p>
        </div>
      </div>
    );
  }

  if (postId === 'linkedin-banner') {
    return (
      <div
        style={{ width: 1200, height: 628 }}
        className="bg-white text-[#404040] flex flex-col overflow-hidden"
      >
        <div className="h-2 bg-[#FFCC3F] w-full shrink-0" />
        <div className="flex-1 grid grid-cols-12 min-h-0">
          {/* Left editorial column */}
          <div className="col-span-7 px-12 py-7 flex flex-col justify-between">
            <div className="flex items-center gap-4">
              <div className="inline-flex items-center gap-3 shrink-0">
                <span className="w-11 h-11 rounded-xl bg-[#385197] text-[#FFCC3F] inline-flex items-center justify-center shrink-0">
                  <QMonogram className="w-6 h-6" />
                </span>
                <span className="font-extrabold text-[28px] tracking-tight text-[#404040] leading-none">
                  Bookmy<span className="text-[#385197]">Q</span>
                </span>
              </div>
              <span aria-hidden="true" className="h-7 w-px bg-[#CAC0B0] shrink-0" />
              <span className="text-[14px] font-semibold text-[#385197] leading-snug">
                Connected Service Operations &amp; Growth
              </span>
            </div>

            <div>
              <p className="text-[12.5px] font-extrabold tracking-[0.16em] text-[#385197] uppercase mb-2">
                Official Debut · Day One
              </p>
              <h1 className="font-extrabold text-[46px] leading-[1.05] tracking-tight text-[#404040]">
                Turn every booking into{' '}
                <span className="text-[#385197]">smarter growth.</span>
              </h1>
              <p className="mt-3.5 text-[17px] text-[#404040]/80 leading-snug max-w-[560px]">
                Customer App, 24/7 WhatsApp AI, live walk-in queues, storefronts &amp; GST/VAT
                invoicing—built for clinics, salons &amp; sports arenas.
              </p>
            </div>

            <div className="flex items-center justify-between gap-4 pt-4 border-t border-[#CAC0B0]">
              <div className="flex items-center gap-7">
                <div>
                  <p className="font-extrabold text-[25px] text-[#385197] leading-none">-38%</p>
                  <p className="text-[12px] font-semibold text-[#404040]/70 mt-1">No-Shows</p>
                </div>
                <div>
                  <p className="font-extrabold text-[25px] text-[#385197] leading-none">+34%</p>
                  <p className="text-[12px] font-semibold text-[#404040]/70 mt-1">Off-Peak</p>
                </div>
                <div>
                  <p className="font-extrabold text-[25px] text-[#385197] leading-none">&lt;15m</p>
                  <p className="text-[12px] font-semibold text-[#404040]/70 mt-1">Lobby SLA</p>
                </div>
              </div>
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FFCC3F] text-[#404040] text-[13.5px] font-extrabold shrink-0">
                <span>bookmyq.intellq.com</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Right visual collage */}
          <div className="col-span-5 bg-[#385197] p-5 flex flex-col gap-3.5 justify-between">
            <div className="relative flex-1 rounded-2xl overflow-hidden border border-white/20">
              <img
                src={images.storefrontWebMobile}
                alt="BookmyQ web and mobile storefront"
                loading="eager"
                decoding="sync"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#404040]/75 via-transparent to-transparent" />
              <p className="absolute bottom-3 left-4 text-white text-[13px] font-extrabold tracking-wide">
                Branded Web &amp; Mobile Storefronts
              </p>
            </div>
            <div className="relative flex-1 rounded-2xl overflow-hidden border border-white/20">
              <img
                src={images.multibranchOps}
                alt="Multi-branch operations"
                loading="eager"
                decoding="sync"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#404040]/75 via-transparent to-transparent" />
              <p className="absolute bottom-3 left-4 text-white text-[13px] font-extrabold tracking-wide">
                Multi-Branch Control &amp; Q Pilot AI
              </p>
            </div>
          </div>
        </div>

        {/* Full-Width Footer Bar: IntellQ & Avariq Tech Solutions Pvt. Ltd. */}
        <div className="bg-[#404040] text-white px-12 py-3.5 flex items-center justify-between gap-6 shrink-0">
          <div className="inline-flex items-center gap-3">
            <QMonogram className="w-5 h-5 text-[#FFCC3F] shrink-0" />
            <span className="font-extrabold text-[17px] tracking-tight text-white">
              Intell<span className="text-[#FFCC3F]">Q</span>
            </span>
            <span aria-hidden="true" className="text-white/35">
              |
            </span>
            <span className="text-[14px] font-semibold text-[#F2EEE7]/92">
              Avariq Tech Solutions Pvt. Ltd.
            </span>
          </div>
          <span className="text-[13px] font-semibold text-[#FFCC3F]">
            Official Debut · connect@intellq.com
          </span>
        </div>
      </div>
    );
  }

  // story-vertical (1080 x 1920)
  return (
    <div
      style={{ width: 1080, height: 1920 }}
      className="bg-[#385197] text-white flex flex-col justify-between overflow-hidden"
    >
      <div className="h-4 bg-[#FFCC3F] w-full shrink-0" />

      <div className="px-14 pt-16 pb-8 shrink-0">
        <BrandHeader light />
        <p className="mt-16 text-[18px] font-extrabold tracking-[0.2em] text-[#FFCC3F] uppercase">
          Official Launch · Day One
        </p>
        <h1 className="mt-5 font-extrabold text-[84px] leading-[1.03] tracking-tight text-white">
          Great service deserves{' '}
          <span className="text-[#FFCC3F]">better than chaos.</span>
        </h1>
        <p className="mt-7 text-[30px] text-[#F2EEE7]/92 leading-snug">
          Meet <strong>BookmyQ</strong>—the debut platform from{' '}
          <strong>IntellQ</strong>, powered by Avariq Tech Solutions Pvt. Ltd.
        </p>
      </div>

      <div className="px-14 flex-1 min-h-0 flex flex-col gap-6 pb-10">
        <div className="relative flex-1 rounded-[36px] overflow-hidden border-2 border-white/25">
          <img
            src={images.calmReception}
            alt="Calm BookmyQ reception desk"
            loading="eager"
            decoding="sync"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#404040]/80 via-transparent to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 rounded-3xl bg-white/95 text-[#404040] p-6 flex items-center gap-5 shadow-2xl">
            <img
              src={images.qMascot}
              alt="Q-Assistant Mascot"
              loading="eager"
              decoding="sync"
              className="w-20 h-20 rounded-full border-2 border-[#385197] object-cover shrink-0"
            />
            <div>
              <p className="text-[18px] font-bold text-[#385197] flex items-center gap-2">
                <BadgeCheck className="w-5 h-5" />
                <span>Confirmed in 1.2s · Live Queue Synced</span>
              </p>
              <p className="text-[26px] font-extrabold mt-1">
                Zero double-bookings. Calm lobbies.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 shrink-0">
          {[
            'Customer App (iOS & Android) · Live Alerts & Favourites',
            '24/7 WhatsApp AI · UPI Deposits & Waitlist Recovery',
            'Web Storefronts · FIFO Queues · GST/VAT Invoicing',
          ].map((line) => (
            <div
              key={line}
              className="rounded-2xl bg-white/12 border border-white/20 px-7 py-5 flex items-center gap-4 text-[26px] font-semibold"
            >
              <span className="w-9 h-9 rounded-full bg-[#FFCC3F] text-[#404040] inline-flex items-center justify-center shrink-0">
                <Check className="w-5 h-5 stroke-[3]" />
              </span>
              <span>{line}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#FFCC3F] text-[#404040] px-14 py-12 flex items-center justify-between gap-6 shrink-0">
        <div>
          <p className="text-[18px] font-extrabold uppercase tracking-wider">
            Plans from ₹1,599/mo · 14-Day Free Trial
          </p>
          <p className="font-extrabold text-[44px] leading-tight tracking-tight mt-1">
            bookmyq.intellq.com
          </p>
        </div>
        <span className="w-16 h-16 rounded-full bg-[#404040] text-[#FFCC3F] inline-flex items-center justify-center shrink-0">
          <ArrowRight className="w-8 h-8" />
        </span>
      </div>
    </div>
  );
}

async function waitForPaint() {
  await new Promise<void>((resolve) =>
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
  );
  await new Promise<void>((resolve) => window.setTimeout(resolve, 120));
}

async function waitForImages(container: HTMLElement) {
  const imgs = Array.from(container.querySelectorAll('img'));
  await Promise.all(
    imgs.map(async (img) => {
      if (!img.complete || img.naturalWidth === 0) {
        await new Promise<void>((resolve) => {
          img.addEventListener('load', () => resolve(), { once: true });
          img.addEventListener('error', () => resolve(), { once: true });
          window.setTimeout(resolve, 4000);
        });
      }
      if (typeof img.decode === 'function') {
        try {
          await img.decode();
        } catch {
          // Ignore decode errors
        }
      }
    })
  );
}

export function SocialLaunchKitModal({ open, onClose }: SocialLaunchKitModalProps) {
  const [activeId, setActiveId] = useState<PostId>('debut-square');
  const [status, setStatus] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [exportPost, setExportPost] = useState<{ post: PostMeta; images: SocialImageSet } | null>(
    null
  );
  const [previewImages, setPreviewImages] = useState<SocialImageSet>(DEFAULT_SOCIAL_IMAGES);
  const exportStageRef = useRef<HTMLDivElement | null>(null);

  const activePost = SOCIAL_POSTS.find((p) => p.id === activeId) ?? SOCIAL_POSTS[0];

  useEffect(() => {
    if (!open) return;
    let mounted = true;
    getSocialImageDataUrls()
      .then((imgs) => {
        if (mounted) setPreviewImages(imgs);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, [open]);

  if (!open) return null;

  const flash = (msg: string) => {
    setStatus(msg);
    window.setTimeout(() => setStatus(null), 3200);
  };

  const handleCopyCaption = async () => {
    await navigator.clipboard.writeText(activePost.caption);
    flash('Caption copied to clipboard');
  };

  const downloadSinglePost = async (post: PostMeta, inlined: SocialImageSet) => {
    setExportPost({ post, images: inlined });
    await waitForPaint();
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    if (!exportStageRef.current) throw new Error('Export stage missing');
    await waitForImages(exportStageRef.current);
    await waitForPaint();

    const options = {
      width: post.width,
      height: post.height,
      canvasWidth: post.width,
      canvasHeight: post.height,
      pixelRatio: 1,
      cacheBust: false,
      backgroundColor: '#ffffff',
      skipAutoScale: true,
    };

    // Warm-up pass guarantees embedded base64 photos render inside SVG foreignObject.
    await toCanvas(exportStageRef.current, options);
    const canvas = await toCanvas(exportStageRef.current, options);
    const dataUrl = canvas.toDataURL('image/png');

    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = post.filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleDownloadActive = async () => {
    if (isExporting) return;
    setIsExporting(true);
    try {
      const inlined = await getSocialImageDataUrls();
      await downloadSinglePost(activePost, inlined);
      flash(`Downloaded ${activePost.filename}`);
    } catch {
      flash('Could not export image — please try again');
    } finally {
      setExportPost(null);
      setIsExporting(false);
    }
  };

  const handleDownloadAll = async () => {
    if (isExporting) return;
    setIsExporting(true);
    try {
      const inlined = await getSocialImageDataUrls();
      for (const post of SOCIAL_POSTS) {
        await downloadSinglePost(post, inlined);
        await new Promise<void>((r) => window.setTimeout(r, 250));
      }
      flash('All 5 branded launch images downloaded');
    } catch {
      flash('Export interrupted — please try downloading individually');
    } finally {
      setExportPost(null);
      setIsExporting(false);
    }
  };

  const maxPreviewW = activePost.height > activePost.width ? 320 : 520;
  const maxPreviewH = 490;
  const previewScale = Math.min(maxPreviewW / activePost.width, maxPreviewH / activePost.height);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="BookmyQ & IntellQ Social Launch Kit"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#404040]/65 backdrop-blur-xs p-3 sm:p-6"
    >
      <div className="bg-white border border-[#CAC0B0] rounded-2xl shadow-2xl w-full max-w-[1160px] max-h-[92vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-[#CAC0B0] flex items-center justify-between gap-4 bg-[#F2EEE7]">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-lg bg-[#385197] text-[#FFCC3F] inline-flex items-center justify-center shrink-0">
              <Share2 className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h2 className="font-bold text-base text-[#404040] leading-tight truncate">
                Social Media Debut Kit — BookmyQ &amp; IntellQ
              </h2>
              <p className="text-xs text-[#404040]/70 truncate">
                Ready-to-post PNG graphics with photos, logo &amp; story for Avariq Tech Solutions Pvt. Ltd.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleDownloadAll}
              disabled={isExporting}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#385197] text-white text-xs font-semibold hover:bg-[#404040] disabled:opacity-70 transition-colors whitespace-nowrap cursor-pointer"
            >
              {isExporting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Exporting...</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5 text-[#FFCC3F]" />
                  <span>Download All (5 PNGs)</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close social launch kit"
              className="p-2 rounded-lg text-[#404040]/75 hover:bg-white hover:text-[#404040] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Post selector strip */}
        <div className="px-5 sm:px-6 py-2.5 border-b border-[#CAC0B0]/70 bg-white flex items-center gap-2 overflow-x-auto">
          {SOCIAL_POSTS.map((post) => (
            <button
              key={post.id}
              type="button"
              onClick={() => setActiveId(post.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeId === post.id
                  ? 'bg-[#385197] text-white'
                  : 'bg-[#F2EEE7] text-[#404040] hover:text-[#385197]'
              }`}
            >
              {post.title}
            </button>
          ))}
        </div>

        {status && (
          <div className="px-5 sm:px-6 py-2 bg-[#385197] text-white text-xs font-semibold flex items-center gap-2">
            <Check className="w-3.5 h-3.5 text-[#FFCC3F] shrink-0" />
            <span>{status}</span>
          </div>
        )}

        {/* Content Grid: Branded Visual Preview + Matching Caption */}
        <div className="flex-1 overflow-auto grid grid-cols-1 lg:grid-cols-12 bg-[#E9E3D8]">
          {/* Preview Column */}
          <div className="lg:col-span-7 p-5 sm:p-6 flex flex-col items-center justify-center gap-4">
            <div
              className="rounded-xl shadow-2xl border border-[#CAC0B0] overflow-hidden bg-white"
              style={{
                width: Math.round(activePost.width * previewScale),
                height: Math.round(activePost.height * previewScale),
              }}
            >
              <div
                className="origin-top-left"
                style={{
                  width: activePost.width,
                  height: activePost.height,
                  transform: `scale(${previewScale})`,
                }}
              >
                <PostCreative postId={activePost.id} images={previewImages} />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className="text-[11.5px] font-semibold text-[#404040]/75">
                {activePost.platform}
              </span>
              <button
                type="button"
                onClick={handleDownloadActive}
                disabled={isExporting}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#385197] text-white text-xs font-semibold hover:bg-[#404040] disabled:opacity-70 transition-colors cursor-pointer"
              >
                {isExporting ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Download className="w-3.5 h-3.5 text-[#FFCC3F]" />
                )}
                <span>Download This PNG</span>
              </button>
            </div>
          </div>

          {/* Story & Caption Column */}
          <div className="lg:col-span-5 bg-white border-t lg:border-t-0 lg:border-l border-[#CAC0B0] p-5 sm:p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#385197]">
                  {activePost.captionLabel}
                </p>
                <h3 className="font-bold text-sm text-[#404040] mt-0.5">{activePost.title}</h3>
              </div>
              <button
                type="button"
                onClick={handleCopyCaption}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F2EEE7] border border-[#CAC0B0] text-xs font-semibold text-[#404040] hover:border-[#385197] hover:text-[#385197] transition-colors cursor-pointer shrink-0"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Caption</span>
              </button>
            </div>

            <textarea
              readOnly
              value={activePost.caption}
              aria-label={activePost.captionLabel}
              className="flex-1 min-h-[280px] w-full rounded-xl bg-[#F2EEE7]/70 border border-[#CAC0B0] p-4 text-xs leading-relaxed text-[#404040] resize-none focus:outline-none focus:border-[#385197]"
            />

            <p className="text-[11px] text-[#404040]/70 leading-relaxed">
              <strong>Tip:</strong> Post <strong>01</strong>, <strong>02</strong>, and{' '}
              <strong>03</strong> together as an Instagram/LinkedIn carousel, use{' '}
              <strong>04</strong> for your LinkedIn &amp; X announcement banner, and{' '}
              <strong>05</strong> for Instagram Stories &amp; WhatsApp Status.
            </p>
          </div>
        </div>
      </div>

      {/* In-viewport unscaled export stage behind opaque preparing curtain */}
      {exportPost && (
        <div aria-hidden="true">
          <div
            ref={exportStageRef}
            className="fixed top-0 left-0 z-[55] pointer-events-none"
            style={{ width: exportPost.post.width, height: exportPost.post.height }}
          >
            <PostCreative postId={exportPost.post.id} images={exportPost.images} />
          </div>
          <div className="fixed inset-0 z-[60] bg-[#F2EEE7] flex flex-col items-center justify-center gap-3 px-6 text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#385197] text-[#FFCC3F] flex items-center justify-center shadow-lg">
              <Loader2 className="w-6 h-6 animate-spin" />
            </div>
            <p className="font-bold text-base text-[#404040]">
              Rendering {exportPost.post.title}...
            </p>
            <p className="text-xs text-[#404040]/70">
              Embedding photos, logos &amp; story text at {exportPost.post.width}×
              {exportPost.post.height} px.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
