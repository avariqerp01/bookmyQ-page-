import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ActionDrawerModal } from './components/ActionDrawerModal';
import { IntellQBrandMark } from './components/BrandMarks';
import { BusinessInsightsSection } from './components/BusinessInsightsSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { GetStartedSection } from './components/GetStartedSection';
import { HeroSection, type ModalIntent } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { IndustrySolutionsSection } from './components/IndustrySolutionsSection';
import { MarketingBrochure } from './components/MarketingBrochure';
import { QAssistantSection } from './components/QAssistantSection';

const NAV_LINKS = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Q-Assistant', href: '#q-assistant' },
  { label: 'Industries', href: '#industries' },
  { label: 'Insights', href: '#insights' },
] as const;

export default function App() {
  const [activeView, setActiveView] = useState<'brochure' | 'landing'>('brochure');
  const [modalIntent, setModalIntent] = useState<ModalIntent | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToHowItWorks = () => {
    const el = document.getElementById('how-it-works');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (activeView === 'brochure') {
    return (
      <>
        <MarketingBrochure
          onBackToSite={() => setActiveView('landing')}
          onOpenModal={setModalIntent}
        />
        <ActionDrawerModal intent={modalIntent} onClose={() => setModalIntent(null)} />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F2EEE7] text-[#404040]">
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#CAC0B0]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a href="#hero" className="focus-visible:outline-2 focus-visible:outline-[#385197] rounded">
            <IntellQBrandMark />
          </a>

          {/* Zone 2: 5 Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#404040]/75"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#404040] hover:underline underline-offset-4 decoration-[#385197] transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action Button */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setModalIntent({ mode: 'briefing', topic: 'Executive Platform Briefing' })}
              className="px-4 py-2 rounded-lg bg-[#385197] text-white text-xs font-semibold hover:bg-[#404040] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book a Briefing
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 rounded-lg text-[#404040] hover:bg-[#F2EEE7] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-[#CAC0B0] bg-white px-5 py-4 flex flex-col gap-3"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-sm font-medium text-[#404040]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main className="flex-1">
        {/* 1. Hero — Problem/Solution cinema visual, value prop, CTA & KPI proof */}
        <HeroSection
          onOpenModal={setModalIntent}
          onScrollToFilm={scrollToHowItWorks}
          onOpenBrochure={() => setActiveView('brochure')}
        />

        {/* 2. How BookMyQ Works — End-to-end 4-step journey + synchronized walkthrough film */}
        <HowItWorksSection onOpenModal={setModalIntent} />

        {/* 3. Key Capabilities — Consolidated into 5 interactive capability groups */}
        <CapabilitiesSection onOpenModal={setModalIntent} />

        {/* 4. AI-Powered Q-Assistant — Dedicated WhatsApp AI & Q Pilot differentiator */}
        <QAssistantSection onOpenModal={setModalIntent} />

        {/* 5. Industry Solutions — Healthcare, Beauty & Salon, Sports & Recreation */}
        <IndustrySolutionsSection onOpenModal={setModalIntent} />

        {/* 6. Business Insights & Benefits — Consolidated analytics, utilisation & revenue */}
        <BusinessInsightsSection onOpenModal={setModalIntent} />

        {/* 7. CTA / Get Started — Transparent plans, essential FAQs & conversion banner */}
        <GetStartedSection onOpenModal={setModalIntent} />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#F2EEE7] text-[#404040]/75">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div>
            <IntellQBrandMark />
            <p className="mt-2 text-xs text-[#404040]/75">
              BookmyQ · Connected Service Operations &amp; Growth by IntellQ
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#404040]/75">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#404040] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
            <a
              href="mailto:connect@intellq.com"
              className="hover:text-[#404040] transition-colors whitespace-nowrap"
            >
              connect@intellq.com
            </a>
            <button
              type="button"
              onClick={() => setModalIntent({ mode: 'signin' })}
              className="hover:text-[#404040] transition-colors whitespace-nowrap cursor-pointer"
            >
              Workspace Sign In
            </button>
          </div>

          <p className="text-xs text-[#404040]/75 tabular-nums">
            © {new Date().getFullYear()} IntellQ
          </p>
        </div>
      </footer>

      <ActionDrawerModal intent={modalIntent} onClose={() => setModalIntent(null)} />
    </div>
  );
}
