export const IMAGES = {
  chaosDesk: '/src/assets/images/hero_chaos_desk_1797778116177.jpg',
  calmReception: '/src/assets/images/hero_calm_reception_1797778115977.jpg',
  queueStudio: '/src/assets/images/video_queue_studio_1797778116291.jpg',
  whatsappGuest: '/src/assets/images/video_whatsapp_guest_1797778127429.jpg',
  multibranchOps: '/src/assets/images/multibranch_operations_1797778118697.jpg',
  storefrontWebMobile: '/src/assets/images/storefront_web_mobile_1797819248257.jpg',
} as const;

export interface HeroAlertCard {
  title: string;
  detail: string;
  status: string;
  tone: 'warning' | 'danger' | 'neutral' | 'positive';
}

export interface HeroReelScene {
  id: string;
  indexLabel: string;
  kicker: string;
  headline: string;
  subcopy: string;
  caption: string;
  image: string;
  imageAlt: string;
  moduleId?: string;
  alerts: HeroAlertCard[];
}

export const HERO_MODULES = [
  {
    id: 'bookmyq-app',
    sceneIndex: 1,
    name: 'BookmyQ Customer App',
    summary: 'Search nearby brands, save favourites & live alerts.',
  },
  {
    id: 'whatsapp-ai',
    sceneIndex: 2,
    name: 'WhatsApp AI',
    summary: 'Automated bookings, reminders & desk handoff.',
  },
  {
    id: 'live-queue',
    sceneIndex: 3,
    name: 'Live Queue',
    summary: 'Walk-in tokens, live waits & clash-free rosters.',
  },
  {
    id: 'store-builder',
    sceneIndex: 4,
    name: 'Store Builder',
    summary: 'Branded web & mobile portals with QR check-in.',
  },
  {
    id: 'q-pilot-ai',
    sceneIndex: 5,
    name: 'Q Pilot AI',
    summary: 'Role-scoped AI copilot for KPIs & recovery.',
  },
] as const;

export const HERO_REEL_SCENES: HeroReelScene[] = [
  {
    id: 'before-bookmyq',
    indexLabel: '01 / 06',
    kicker: '01. Before BookmyQ',
    headline: 'Great service deserves better than chaos.',
    subcopy:
      'Paper tokens, missed WhatsApp messages, double-booked slots, and waiting guests checking their watches.',
    caption: 'just wait.',
    image: IMAGES.chaosDesk,
    imageAlt:
      'Busy clinic and salon reception desk during rush hour with waiting guests and paper appointment logs',
    alerts: [
      {
        title: 'WhatsApp · 14 unread',
        detail: '"Is my slot still confirmed for 4 PM?"',
        status: 'Missed chat',
        tone: 'warning',
      },
      {
        title: 'Conflict · Chair 02',
        detail: 'Two bookings overlap at 11:30 AM',
        status: 'Double-booked',
        tone: 'danger',
      },
      {
        title: 'Walk-in Desk · Paper pad',
        detail: 'Guest #27 waiting 38 min without update',
        status: 'No live queue',
        tone: 'warning',
      },
      {
        title: 'Branch B Spreadsheet',
        detail: 'Out of sync with front-desk register',
        status: 'Manual drift',
        tone: 'neutral',
      },
    ],
  },
  {
    id: 'bookmyq-app',
    indexLabel: '02 / 06',
    kicker: '02. BookmyQ Customer App',
    headline: 'Discover, save, book & track from one app.',
    subcopy:
      'End users download BookmyQ on iOS & Android to search nearby enterprises, save favourite brands, view past and upcoming bookings, and get live turn alerts.',
    caption: 'live token #14 · room ready in 6 min.',
    image: IMAGES.calmReception,
    imageAlt:
      'Serene wellness clinic reception lounge where a guest checks in smoothly via smartphone',
    moduleId: 'bookmyq-app',
    alerts: [
      {
        title: 'Nearby Search · 0.8 km away',
        detail: 'Aura Skin Studio · 6 min wait · Saved to Favourites',
        status: '★ Favourite',
        tone: 'positive',
      },
      {
        title: 'Upcoming & Past Bookings',
        detail: 'Hydrafacial Tue 2:00 PM · 6 past visits & receipts',
        status: 'Synced',
        tone: 'positive',
      },
      {
        title: 'Live Push Alert · Token #14',
        detail: 'Suite 02 is prepped — head to reception in 4 mins',
        status: 'Live Alert',
        tone: 'positive',
      },
    ],
  },
  {
    id: 'whatsapp-ai',
    indexLabel: '03 / 06',
    kicker: '03. WhatsApp AI',
    headline: 'Instant booking right inside chat.',
    subcopy:
      'Q-Assistant answers 24/7 on your verified WhatsApp number, collects UPI deposits, and refills cancellations.',
    caption: 'slot locked in 1.2 seconds.',
    image: IMAGES.whatsappGuest,
    imageAlt:
      'Urban professional sitting by a sunlit cafe window confirming a booking on WhatsApp',
    moduleId: 'whatsapp-ai',
    alerts: [
      {
        title: 'WhatsApp Cloud API',
        detail: '"Book Hydrafacial with Dr. Meera at 4:30 PM"',
        status: 'Confirmed',
        tone: 'positive',
      },
      {
        title: 'Waitlist Auto-Fill',
        detail: '2:00 PM cancellation filled in 48 seconds',
        status: 'Recovered',
        tone: 'positive',
      },
      {
        title: 'Deposit & Invoice',
        detail: '₹1,200 UPI advance collected · Tax invoice sent',
        status: 'Paid',
        tone: 'positive',
      },
    ],
  },
  {
    id: 'live-queue',
    indexLabel: '04 / 06',
    kicker: '04. Live Queue',
    headline: 'Walk-ins and appointments in one flow.',
    subcopy:
      'Separate scheduled arrivals from FIFO walk-in tokens, dispatch room alerts, and keep lobby waits under 15 minutes.',
    caption: 'room 04 ready · calling token #18.',
    image: IMAGES.queueStudio,
    imageAlt:
      'Aesthetic clinic specialist reviewing live tablet queue schedule while welcoming a guest to a treatment suite',
    moduleId: 'live-queue',
    alerts: [
      {
        title: 'FIFO Queue · 4 Waiting',
        detail: 'Average lobby wait steady at 11 minutes',
        status: 'Within SLA',
        tone: 'positive',
      },
      {
        title: 'Room 04 · Turnaround',
        detail: '10-minute cleanup buffer auto-scheduled',
        status: 'Protected',
        tone: 'positive',
      },
      {
        title: 'Specialist Roster',
        detail: 'Zero double-bookings across 18 chairs',
        status: 'Conflict-free',
        tone: 'positive',
      },
    ],
  },
  {
    id: 'store-builder',
    indexLabel: '05 / 06',
    kicker: '05. Store Builder',
    headline: 'Your web & mobile storefront live in minutes.',
    subcopy:
      'Launch responsive web and mobile booking portals with real-time branch wait badges, signature service tiers, and QR check-in menus.',
    caption: 'live across web & mobile.',
    image: IMAGES.storefrontWebMobile,
    imageAlt:
      'Branded BookmyQ customer booking storefront displayed simultaneously on a desktop laptop and a mobile smartphone',
    moduleId: 'store-builder',
    alerts: [
      {
        title: 'Theme · Warm Wellness',
        detail: 'Synced to Koramangala & Indiranagar menus',
        status: 'Live',
        tone: 'positive',
      },
      {
        title: 'Signature Packages',
        detail: '+28% average ticket yield on featured rituals',
        status: 'Converting',
        tone: 'positive',
      },
      {
        title: 'QR Table & Window Stand',
        detail: 'Walk-by guests book directly without app install',
        status: 'Active',
        tone: 'positive',
      },
    ],
  },
  {
    id: 'q-pilot-ai',
    indexLabel: '06 / 06',
    kicker: '06. Q Pilot AI',
    headline: 'Spot gaps before they cost revenue.',
    subcopy:
      'Role-scoped intelligence flags Tuesday afternoon idle chairs, predicts no-show risks, and drafts win-back offers.',
    caption: '+34% off-peak slots recovered.',
    image: IMAGES.multibranchOps,
    imageAlt:
      'Operations directors analyzing multi-branch occupancy and live campaign performance on a laptop',
    moduleId: 'q-pilot-ai',
    alerts: [
      {
        title: 'Idle Window Detected',
        detail: 'Tue 1:00–4:00 PM at 41% occupancy in Branch B',
        status: 'Action ready',
        tone: 'warning',
      },
      {
        title: 'Win-Back Cohort',
        detail: '112 regulars due for 45-day maintenance visit',
        status: '6.8× ROAS',
        tone: 'positive',
      },
      {
        title: 'Multi-Branch Rollup',
        detail: 'All 14 outlets synchronized on one ledger',
        status: 'Governed',
        tone: 'positive',
      },
    ],
  },
];

export const HERO_KPI_PROOF = [
  {
    value: '-38%',
    title: 'Reduction in no-shows',
    detail: 'Automated confirmations & waitlist fills',
  },
  {
    value: '+34%',
    title: 'Off-peak slot fill lift',
    detail: 'Targeted mid-day campaign recovery',
  },
  {
    value: '< 15m',
    title: 'Walk-in lobby SLA',
    detail: 'Real-time FIFO check-in & room call',
  },
  {
    value: '2.4×',
    title: 'Faster branch rollout',
    detail: 'Unified templates & service catalogs',
  },
] as const;

/* Section 2: How BookmyQ Works (4-step End-to-End Booking Journey + Synchronized Film) */
export interface JourneyStep {
  id: string;
  number: string;
  stageLabel: string;
  timecode: string;
  durationSec: number;
  title: string;
  subtitle: string;
  summary: string;
  narration: string;
  image: string;
  imageAlt: string;
  metricValue: string;
  metricLabel: string;
  liveEvents: { time: string; actor: string; action: string; outcome: string }[];
}

export const BOOKING_JOURNEY_STEPS: JourneyStep[] = [
  {
    id: 'discover-book',
    number: '01',
    stageLabel: 'Discover & Book',
    timecode: '00:00 — 00:38',
    durationSec: 9,
    title: 'Clients book effortlessly via QR, Storefront, or WhatsApp.',
    subtitle: 'Step 1 · Instant slot discovery & deposit lock',
    summary: 'Pick a service, lock UPI deposit & complete intake in seconds.',
    narration: 'Overnight WhatsApp bookings, intake & UPI deposits lock straight onto rosters.',
    image: IMAGES.whatsappGuest,
    imageAlt: 'Client effortlessly confirming an appointment on smartphone from a sunlit cafe',
    metricValue: '1.2s',
    metricLabel: 'Median chat-to-confirmed booking',
    liveEvents: [
      { time: '08:42', actor: 'WhatsApp AI', action: 'Confirmed 6 morning consultations', outcome: 'Zero desk calls' },
      { time: '08:50', actor: 'UPI Advance', action: 'Collected ₹1,200 booking deposit', outcome: 'Slot locked' },
      { time: '08:55', actor: 'Digital Intake', action: 'Skin & allergy brief signed online', outcome: 'Ready at desk' },
    ],
  },
  {
    id: 'checkin-queue',
    number: '02',
    stageLabel: 'QR Check-In & Queue',
    timecode: '00:38 — 01:16',
    durationSec: 9,
    title: 'Scheduled arrivals & walk-ins merge into one live FIFO desk.',
    subtitle: 'Step 2 · Calm reception & live lobby wait ETAs',
    summary: 'Scan lobby QR to check in with live FIFO wait countdowns.',
    narration: 'Scheduled guests head straight to suites while walk-ins track live tokens.',
    image: IMAGES.calmReception,
    imageAlt: 'Calm luxury clinic reception counter with guest checking in smoothly on mobile',
    metricValue: '11 min',
    metricLabel: 'Average walk-in lobby SLA',
    liveEvents: [
      { time: '11:10', actor: 'QR Stand', action: 'Ananya Verma checked in for Suite 02', outcome: 'Verified' },
      { time: '11:18', actor: 'FIFO Desk', action: 'Issued Walk-In Token #W-19', outcome: 'ETA 11 min' },
      { time: '11:24', actor: 'Suite 04', action: '10m turnaround buffer protected', outcome: '0 overlaps' },
    ],
  },
  {
    id: 'serve-recover',
    number: '03',
    stageLabel: 'Serve & Auto-Fill',
    timecode: '01:16 — 01:52',
    durationSec: 9,
    title: 'Specialists stay booked while AI refills cancellations & gaps.',
    subtitle: 'Step 3 · Room dispatch & off-peak slot recovery',
    summary: 'One-click room dispatch while AI refills cancellations.',
    narration: 'Specialists focus on care while Q Pilot refills open afternoon chairs.',
    image: IMAGES.queueStudio,
    imageAlt: 'Specialist greeting a guest outside a treatment suite with live tablet schedule',
    metricValue: '+34%',
    metricLabel: 'Off-peak slot fill lift',
    liveEvents: [
      { time: '13:05', actor: 'Room Call', action: 'Dispatched Rohan Kapoor to Suite 04', outcome: 'Seated in 45s' },
      { time: '14:08', actor: 'Waitlist Bot', action: 'Filled 2:30 PM cancellation automatically', outcome: '48s recovery' },
      { time: '14:21', actor: 'Campaigns', action: '4 of 4 afternoon slots booked via WA', outcome: '₹18,400 added' },
    ],
  },
  {
    id: 'bill-retain',
    number: '04',
    stageLabel: 'Invoice & Feedback',
    timecode: '01:52 — 02:30',
    durationSec: 9,
    title: 'Multi-country tax invoicing, feedback alerts & branch close.',
    subtitle: 'Step 4 · Automated invoicing & post-visit feedback',
    summary: 'Country-based tax invoices (GST/VAT), credits & feedback alerts.',
    narration: 'Tax-compliant invoices, feedback prompts & branch totals wrap up automatically.',
    image: IMAGES.multibranchOps,
    imageAlt: 'Operations directors reviewing consolidated multi-branch utilization and revenue',
    metricValue: '85.4%',
    metricLabel: 'Network chair utilization',
    liveEvents: [
      { time: '19:30', actor: 'Tax Invoicing', action: 'Issued 89 country-tax invoices (GST/VAT)', outcome: 'Auto-emailed' },
      { time: '19:35', actor: 'Feedback Alert', action: 'Sent post-visit rating & review prompts', outcome: '4.9★ avg' },
      { time: '19:45', actor: 'Audit Log', action: 'Branch overrides & role permissions sealed', outcome: 'RBAC verified' },
    ],
  },
];

/* Section 3: Key Capabilities (6 Consolidated Capability Groups) */
export type CapabilityGroupId =
  | 'customer-app'
  | 'storefront'
  | 'queue'
  | 'rosters'
  | 'multibranch'
  | 'governance';

export const CAPABILITY_GROUPS: {
  id: CapabilityGroupId;
  index: string;
  name: string;
  headline: string;
  summary: string;
  metric: string;
  metricLabel: string;
  features: string[];
}[] = [
  {
    id: 'customer-app',
    index: '01.',
    name: 'Customer App',
    headline: 'Download, discover nearby enterprises, save favourites & track live alerts.',
    summary:
      'Give every end user a dedicated iOS & Android app to search verified businesses nearby, bookmark their favourite enterprises for 1-tap rebooking, view past and upcoming visits, and receive real-time push notifications.',
    metric: 'iOS & Android',
    metricLabel: 'Direct consumer discovery, repeat booking & live alerts',
    features: [
      'Search nearby enterprises by location, service category, and real-time lobby wait',
      'Save favourite clinics, salons, and studios for instant 1-tap repeat bookings',
      'Complete Past & Upcoming booking timeline with tax invoices & 1-tap feedback',
      'Live push notifications for queue turn countdowns, room calls, and feedback prompts',
    ],
  },
  {
    id: 'storefront',
    index: '02.',
    name: 'Storefront & Catalog',
    headline: 'Branded web & mobile booking storefronts with QR menus.',
    summary:
      'Launch a responsive desktop web and mobile customer storefront in under 5 minutes—complete with live lobby wait badges, service catalogs, and instant slot checkout.',
    metric: 'Web & Mobile',
    metricLabel: 'Branded multi-branch storefront live in under 5 min',
    features: [
      'Responsive desktop web & mobile storefront synced across all branches',
      'Service durations, add-ons, and Signature tier merchandising (+28% ticket yield)',
      'Instant QR window & reception stands with zero app download required',
    ],
  },
  {
    id: 'queue',
    index: '03.',
    name: 'Live FIFO Queue',
    headline: 'Walk-in tokens & scheduled visits on one unified desk.',
    summary:
      'Eliminate crowded counters by issuing live FIFO walk-in tokens, tracking lobby SLAs, and alerting guests the moment their room is prepped.',
    metric: '-42%',
    metricLabel: 'Reduction in walk-in lobby wait times',
    features: [
      'Real-time separation of expected bookings and walk-in queue tokens',
      'One-click room call notifications via App push, WhatsApp, and DLT SMS',
      'Live wait-time publishing synced across lobby displays and customer phones',
    ],
  },
  {
    id: 'rosters',
    index: '04.',
    name: 'Conflict-Free Rosters',
    headline: 'Lock specialists, rooms, and equipment together.',
    summary:
      'Prevent double-bookings permanently with dual-resource locking, mandatory cleanup gaps, and instant two-way Google & Microsoft Outlook calendar sync.',
    metric: 'Zero',
    metricLabel: 'Double-bookings across staff & equipment suites',
    features: [
      'Dual-resource locking across specialists, treatment suites & diagnostic machines',
      'Automated 10–15 min sanitization and preparation buffers between visits',
      'Two-way Google Calendar and Outlook availability synchronization',
    ],
  },
  {
    id: 'multibranch',
    index: '05.',
    name: 'Multi-Branch Control',
    headline: 'Standardize catalogs & route overflow across outlets.',
    summary:
      'Manage one outlet or one hundred from a single control tower—cloning service rules in hours and routing full-schedule overflow to nearby branches.',
    metric: '2.4×',
    metricLabel: 'Faster new branch rollout & onboarding',
    features: [
      'Central catalog blueprints with branch-level pricing and hours overrides',
      'Zero-leak overflow routing when a flagship location hits peak capacity',
      'Consolidated multi-branch payouts, memberships & unified client history',
    ],
  },
  {
    id: 'governance',
    index: '06.',
    name: 'Invoicing, Feedback & RBAC',
    headline: 'Multi-country tax invoicing, feedback alerts & audit trails.',
    summary:
      'Configure country-specific tax types (GST, VAT, Sales Tax), automate checkout invoicing and post-visit feedback notifications, collect digital intake, and enforce role-scoped access.',
    metric: 'Multi-Tax',
    metricLabel: 'Country-based taxes, invoicing & automated feedback',
    features: [
      'Country-based tax invoicing (GST, VAT, Sales Tax) with UPI & card deposits',
      'Automated post-visit feedback notifications via App push, WhatsApp & email',
      'Pre-visit digital intake forms, signed consent & granular RBAC with 2FA',
    ],
  },
];

/* Section 4: AI-Powered Q-Connect & Q-Assistant (Original Screens + Mascot) */
export const Q_MASCOT_IMAGE = '/assets/intellq/qpilot_mascot.png';

export interface QConnectWhatsappScenario {
  id: 'book' | 'reschedule' | 'queue';
  label: string;
  tag: string;
  guestMessage: string;
  guestTime: string;
  assistantReply: string;
  replyTime: string;
  guestConfirm?: string;
  confirmTime?: string;
  cardStatus: string;
  cardTitle: string;
  cardMeta: string;
  cardFooter: string;
  cardTime: string;
  syncSteps: { label: string; detail: string }[];
}

export const Q_CONNECT_WHATSAPP_SCENARIOS: QConnectWhatsappScenario[] = [
  {
    id: 'book',
    label: '01. Instant Slot Lock',
    tag: 'WhatsApp Cloud API',
    guestMessage: 'Hi, can I book a Deep Tissue Renewal this Tuesday around 2 PM?',
    guestTime: '10:30 AM',
    assistantReply:
      'Tuesday 2:00 PM is open with Dr. Ananya (Suite 02). Would you like me to lock this slot?',
    replyTime: '10:30 AM',
    guestConfirm: 'Yes, please confirm!',
    confirmTime: '10:31 AM',
    cardStatus: 'CONFIRMED · #BMQ-4821',
    cardTitle: 'Deep Tissue Renewal (60 min)',
    cardMeta: 'Tue, 2:00 PM · Indiranagar Suite 02',
    cardFooter: '2h WhatsApp reminder & calendar synced',
    cardTime: '10:31 AM',
    syncSteps: [
      { label: 'Roster Lock', detail: 'Dr. Ananya + Suite 02 locked' },
      { label: 'Calendar Sync', detail: 'Google Cal synced in 1.2s' },
      { label: 'Reminder Armed', detail: '2-hour WhatsApp ping set' },
    ],
  },
  {
    id: 'reschedule',
    label: '02. Zero-Touch Reschedule',
    tag: 'Waitlist Recovery',
    guestMessage: 'Can I shift my 4:00 PM Hydra-Glow facial to 5:30 PM today?',
    guestTime: '1:14 PM',
    assistantReply:
      'Updated! Moved to 5:30 PM with Meera K. (Suite 04) and offered 4:00 PM to the waitlist.',
    replyTime: '1:14 PM',
    cardStatus: 'RESCHEDULED · #BMQ-4790',
    cardTitle: 'Hydra-Glow Facial Suite',
    cardMeta: 'Today, 5:30 PM · Koramangala Flagship',
    cardFooter: '4:00 PM gap auto-recovered via waitlist',
    cardTime: '1:14 PM',
    syncSteps: [
      { label: 'Slot Shifted', detail: '5:30 PM locked · Deposit kept' },
      { label: 'Waitlist Ping', detail: '3 waitlist clients alerted' },
      { label: 'Gap Refilled', detail: '4:00 PM refilled in 48s' },
    ],
  },
  {
    id: 'queue',
    label: '03. Live Queue & Token',
    tag: 'Lobby FIFO Sync',
    guestMessage: "Hey, what's the walk-in wait at Bandra West right now?",
    guestTime: '4:05 PM',
    assistantReply:
      'Live wait at Bandra West is 8 mins (2 guests ahead). Issued your digital lobby token:',
    replyTime: '4:05 PM',
    cardStatus: 'FIFO TOKEN · #BW-19',
    cardTitle: 'Clinical Consultation · Desk 1',
    cardMeta: 'Est. Call: 4:13 PM · Bandra West',
    cardFooter: 'Instant WhatsApp ping when room is ready',
    cardTime: '4:05 PM',
    syncSteps: [
      { label: 'FIFO Issued', detail: 'Token #BW-19 (2 ahead)' },
      { label: 'Lobby Sync', detail: 'Desk ETA synced at 8 min' },
      { label: 'Room Call', detail: 'WhatsApp alert armed' },
    ],
  },
];

export const Q_PILOT_ALERTS = [
  {
    id: 'noshow',
    category: 'No-Show Protection',
    headline: '14 Pending Confirmations',
    detail: 'Protect ~₹28,400 via WhatsApp reminders before 5 PM.',
    actionLabel: 'Send 14 Reminders',
    doneLabel: '14 WhatsApp reminders dispatched',
  },
  {
    id: 'queue',
    category: 'Queue Forecast',
    headline: 'Indiranagar Peak at 11 AM',
    detail: 'Route walk-ins to Suite 3 to keep lobby wait < 12m.',
    actionLabel: 'Enable Suite 3 Overflow',
    doneLabel: 'Suite 3 overflow routing active',
  },
  {
    id: 'capacity',
    category: 'Capacity Opportunity',
    headline: '14 Midday Open Slots',
    detail: 'Send NOON15 to 68 regulars · Est. lift +₹92,000.',
    actionLabel: 'Launch NOON15 Offer',
    doneLabel: 'NOON15 campaign queued for 68 regulars',
  },
] as const;

export const Q_CONNECT_WORKSPACE_PROMPTS = [
  {
    id: 'attention',
    prompt: 'What needs my attention before tomorrow morning?',
    time: '09:12 AM · Cited across 14 branches',
    answer:
      '14 high-value bookings have unconfirmed deposits (~₹28,400 at risk) and Indiranagar has 4 open chairs between 2:00–4:30 PM. Q-Assistant can send deposit nudges and trigger the NOON15 win-back cohort on your approval.',
    citations: ['Koramangala Roster · 8 pending', 'Indiranagar Roster · 6 pending', 'Midday Occupancy · 41%'],
  },
  {
    id: 'waitlist',
    prompt: 'Show cancelled slots recovered by Q-Assistant this week',
    time: '09:14 AM · Live Waitlist Ledger',
    answer:
      'Q-Assistant automatically recovered 29 cancelled slots across 3 cities in the past 7 days with a median refill time of 48 seconds, protecting ₹1,18,600 in scheduled service revenue.',
    citations: ['29 Waitlist Fills', '48s Median Refill', '₹1,18,600 Protected'],
  },
  {
    id: 'wait-sla',
    prompt: 'Which branches exceeded our 15-minute walk-in lobby SLA?',
    time: '09:15 AM · Live Queue Telemetry',
    answer:
      'Zero branches breached the 15-minute SLA today. Peak lobby wait reached 12 minutes at Indiranagar at 11:20 AM before automatic Suite 3 overflow routing brought it back down to 9 minutes.',
    citations: ['Koramangala · 9m avg', 'Bandra West · 10m avg', 'Indiranagar · 12m peak'],
  },
  {
    id: 'deposits',
    prompt: 'Summarize today’s tax invoices and post-visit feedback scores',
    time: '09:18 AM · Invoicing & Feedback',
    answer:
      '89 country-compliant tax invoices (₹1,64,200 billed across GST and regional tax rules) were issued automatically today, while post-visit feedback notifications achieved a 74% reply rate and 4.9★ average rating.',
    citations: ['89 Invoices Issued', '74% Feedback Reply', '4.9★ Avg Rating'],
  },
] as const;

/* Section 6: Focused Industry Solutions (Healthcare, Beauty & Salon, Sports & Recreation) */
export interface IndustrySolution {
  id: 'healthcare' | 'beauty' | 'sports';
  index: string;
  name: string;
  sublabel: string;
  metric: string;
  metricDetail: string;
  headline: string;
  summary: string;
  image: string;
  imageAlt: string;
  workflows: string[];
  rules: { label: string; value: string }[];
}

export const INDUSTRY_SOLUTIONS: IndustrySolution[] = [
  {
    id: 'healthcare',
    index: '01.',
    name: 'Healthcare & Clinics',
    sublabel: 'Multi-specialty · Dental · Physiotherapy · Diagnostics',
    metric: 'Zero Double-Bookings',
    metricDetail: 'Across doctors, operatories & diagnostic rooms',
    headline: 'Calm patient lobbies and compliant clinical scheduling.',
    summary:
      'Synchronize doctors, treatment chairs, and diagnostic machines while collecting encrypted pre-visit health intake forms and running structured FIFO triage queues.',
    image: IMAGES.queueStudio,
    imageAlt: 'Modern medical and aesthetic clinic corridor with specialist reviewing tablet schedule',
    workflows: [
      'Doctor + operatory + diagnostic equipment dual-resource locking',
      'Pre-appointment digital patient intake, consent & 6-month recall reminders',
      'Separate scheduled consultations from urgent walk-in FIFO triage queues',
      'HIPAA-aligned role scoping across doctors, nurses, and reception teams',
    ],
    rules: [
      { label: 'Sterilization gap', value: '10–15 min enforced' },
      { label: 'Patient intake', value: 'Pre-visit digital' },
      { label: 'Follow-up recalls', value: '30 / 180-day auto' },
    ],
  },
  {
    id: 'beauty',
    index: '02.',
    name: 'Beauty, Wellness & Salon',
    sublabel: 'Salons · Med-Spas · Dermatology · Aesthetic Studios',
    metric: '+28% Ticket Yield',
    metricDetail: 'Via Signature storefront tiers & 45-day win-backs',
    headline: 'Turn first-time bookings into loyal high-yield regulars.',
    summary:
      'Showcase signature treatments on a warm branded storefront, protect deposits on high-value rituals, and refill mid-week afternoon chairs automatically via WhatsApp.',
    image: IMAGES.calmReception,
    imageAlt: 'Serene wellness spa and salon reception lounge with sunlit travertine counter',
    workflows: [
      'Therapist + treatment room pairing with automatic linen turnaround gaps',
      'Partial UPI deposits & 24-hour reschedule protection to cut no-shows 38%',
      'Membership packages, prepaid session credits & multi-branch redemption',
      'Automated 45-day maintenance win-back campaigns via WhatsApp Cloud API',
    ],
    rules: [
      { label: 'Deposit lock', value: '25% UPI advance' },
      { label: 'Room turnaround', value: '15 min auto-buffer' },
      { label: 'Retention loop', value: '45-day WhatsApp' },
    ],
  },
  {
    id: 'sports',
    index: '03.',
    name: 'Sports & Recreation',
    sublabel: 'Turfs & Courts · Fitness Studios · Recovery & Coaching',
    metric: '+22% Off-Peak Fill',
    metricDetail: 'Through surge-aware pricing & instant waitlists',
    headline: 'Maximize every court hour, class seat, and coaching slot.',
    summary:
      'Automate peak and daytime court rates, bundle coaches or gear rentals cleanly, enforce class caps with instant waitlist fills, and run 1-tap QR door check-in.',
    image: IMAGES.whatsappGuest,
    imageAlt: 'Active member booking a studio and sports session smoothly via smartphone',
    workflows: [
      'Dynamic peak and off-peak pricing per turf, court surface, or studio zone',
      'Bundled coach + court + floodlight or equipment add-on scheduling',
      'Class seat caps with automated priority waitlist promotion on cancellations',
      '100% prepaid UPI clearance and QR entry passes for frictionless check-in',
    ],
    rules: [
      { label: 'Prepayment', value: '100% UPI / Card' },
      { label: 'Slot blocks', value: '30 / 60 min units' },
      { label: 'Waitlist fill', value: 'Instant auto-notify' },
    ],
  },
];

/* Section 7: Consolidated Business Insights & Benefits */
export const INSIGHT_BRANCHES = [
  {
    id: 'all',
    label: 'All 14 Branches',
    footprint: 'Bengaluru · Mumbai · Hyderabad',
    revenueToday: '₹6,42,800',
    utilizationPct: 85,
    noShowDrop: '-38%',
    offPeakLift: '+34%',
    campaignRoas: '6.8×',
    projectedLift: '₹1.45L+',
    lobbySla: '11m',
    overflowSaved: '29 bookings routed',
    hourlyFill: [
      { slot: '9–11 AM', pct: 88 },
      { slot: '11–1 PM', pct: 94 },
      { slot: '1–4 PM', pct: 76 },
      { slot: '4–7 PM', pct: 92 },
      { slot: '7–9 PM', pct: 81 },
    ],
    qPilotSummary: '1–4 PM occupancy lifted 48% → 76% across 14 outlets.',
  },
  {
    id: 'koramangala',
    label: 'Koramangala Flagship',
    footprint: 'Bengaluru · 12 Suites',
    revenueToday: '₹1,14,500',
    utilizationPct: 91,
    noShowDrop: '-44%',
    offPeakLift: '+39%',
    campaignRoas: '7.4×',
    projectedLift: '₹52,000',
    lobbySla: '9m',
    overflowSaved: '8 waitlists promoted',
    hourlyFill: [
      { slot: '9–11 AM', pct: 92 },
      { slot: '11–1 PM', pct: 96 },
      { slot: '1–4 PM', pct: 84 },
      { slot: '4–7 PM', pct: 95 },
      { slot: '7–9 PM', pct: 88 },
    ],
    qPilotSummary: '+31% ticket yield & 2 cancellations auto-filled in 35s.',
  },
  {
    id: 'indiranagar',
    label: 'Indiranagar Studio',
    footprint: 'Bengaluru · 8 Suites',
    revenueToday: '₹82,400',
    utilizationPct: 84,
    noShowDrop: '-36%',
    offPeakLift: '+32%',
    campaignRoas: '6.5×',
    projectedLift: '₹38,500',
    lobbySla: '12m',
    overflowSaved: '6 cross-branch fills',
    hourlyFill: [
      { slot: '9–11 AM', pct: 82 },
      { slot: '11–1 PM', pct: 91 },
      { slot: '1–4 PM', pct: 74 },
      { slot: '4–7 PM', pct: 89 },
      { slot: '7–9 PM', pct: 80 },
    ],
    qPilotSummary: '44% WhatsApp win-back conversion on mid-week afternoons.',
  },
  {
    id: 'bandra',
    label: 'Bandra West Clinic',
    footprint: 'Mumbai · 10 Suites',
    revenueToday: '₹1,38,900',
    utilizationPct: 89,
    noShowDrop: '-41%',
    offPeakLift: '+36%',
    campaignRoas: '7.1×',
    projectedLift: '₹58,200',
    lobbySla: '10m',
    overflowSaved: '11 VIP pre-deposits',
    hourlyFill: [
      { slot: '9–11 AM', pct: 90 },
      { slot: '11–1 PM', pct: 94 },
      { slot: '1–4 PM', pct: 80 },
      { slot: '4–7 PM', pct: 93 },
      { slot: '7–9 PM', pct: 86 },
    ],
    qPilotSummary: '98% mobile pre-intake cut desk check-in to 25 seconds.',
  },
] as const;

/* Section 8: Get Started Pricing & Essential Onboarding FAQs */
export const PRICING_TIERS = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'For single-branch clinics, salons, studios & consultancies.',
    monthlyPrice: '₹1,999',
    annualPrice: '₹1,599',
    periodNote: 'per month · 14-day free trial',
    featured: false,
    ctaLabel: 'Start Starter Trial',
    features: [
      '1 active branch & up to 5 staff schedules',
      'Branded storefront, QR check-in & treatments catalog',
      'Live FIFO walk-in queue desk & 2-way calendar sync',
      'Automated WhatsApp & email booking confirmations',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    tagline: 'Most popular for busy teams automating bookings & retention.',
    monthlyPrice: '₹4,999',
    annualPrice: '₹3,999',
    periodNote: 'per month · 14-day free trial',
    featured: true,
    ctaLabel: 'Start Growth Trial',
    features: [
      'Up to 3 branches & 25 specialist accounts',
      '24/7 Q-Assistant WhatsApp Cloud API concierge',
      'Campaign Studio with DLT SMS, WhatsApp & ROAS tracking',
      'Q Pilot AI no-show recovery & utilization insights',
    ],
  },
  {
    id: 'enterprise',
    name: 'Multi-Branch Enterprise',
    tagline: 'For multi-city chains needing custom webhooks & central governance.',
    monthlyPrice: 'Custom',
    annualPrice: 'Custom',
    periodNote: 'Scoped by branches & integrations',
    featured: false,
    ctaLabel: 'Request Custom Setup',
    features: [
      'Unlimited branches, rooms & specialist seats',
      'Central multi-branch control tower & overflow routing',
      'Custom POS, CRM, payment webhooks & granular RBAC',
      'Dedicated onboarding engineer & SLA guarantee',
    ],
  },
] as const;

export const ESSENTIAL_FAQS = [
  {
    id: 'trial-access',
    question: 'How does the 14-day BookmyQ free trial work?',
    answer:
      'You get full live access—including branded booking storefronts, live FIFO queues, Q-Assistant WhatsApp flows, and staff rosters—with no credit card required. Everything you configure carries seamlessly into your paid plan.',
  },
  {
    id: 'whatsapp-connect',
    question: 'How does Q-Assistant connect to our official WhatsApp Business number?',
    answer:
      'BookmyQ connects directly via the official WhatsApp Cloud API so clients message your verified brand number. Q-Assistant handles 24/7 booking, rescheduling, and deposits, and hands off cleanly to your desk whenever human support is needed.',
  },
  {
    id: 'walkins-calendars',
    question: 'Does BookmyQ handle walk-in queues alongside scheduled appointments?',
    answer:
      'Yes. Pre-booked visits, live FIFO walk-in tokens, room turnaround buffers, and two-way Google or Outlook calendars operate inside one conflict-free desk view.',
  },
  {
    id: 'payments-migration',
    question: 'Does BookmyQ support multi-country taxes, invoicing, and feedback alerts?',
    answer:
      'Yes. Configure country-specific tax types (including GST, VAT, or Sales Tax), generate automated invoices on checkout, trigger post-visit feedback notifications via App or WhatsApp, and import your existing menus and client lists easily.',
  },
] as const;
