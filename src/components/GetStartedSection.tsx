import { useState } from 'react';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { ESSENTIAL_FAQS, PRICING_TIERS } from '../data/bookmyqData';
import type { ModalIntent } from './HeroSection';

interface GetStartedSectionProps {
  onOpenModal: (intent: ModalIntent) => void;
}

export function GetStartedSection({ onOpenModal }: GetStartedSectionProps) {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('annual');
  const [openFaqId, setOpenFaqId] = useState<string>(ESSENTIAL_FAQS[0].id);

  return (
    <section id="get-started" className="bg-[#F2EEE7] border-b border-[#CAC0B0]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-10 lg:py-14">
        {/* Header + Billing Switch */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-5 border-b border-[#CAC0B0]">
          <div className="max-w-xl">
            <p className="text-xs font-semibold text-[#385197]">07. Get Started</p>
            <h2 className="mt-2 font-[var(--font-display)] font-bold text-[30px] sm:text-[36px] leading-[1.12] tracking-tight text-[#404040]">
              Launch live in one afternoon—free for 14 days.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Billing cadence"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-white border border-[#CAC0B0] self-start md:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={billing === 'monthly'}
              onClick={() => setBilling('monthly')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                billing === 'monthly'
                  ? 'bg-[#385197] text-white'
                  : 'text-[#404040]/75 hover:text-[#404040]'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={billing === 'annual'}
              onClick={() => setBilling('annual')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                billing === 'annual'
                  ? 'bg-[#385197] text-white'
                  : 'text-[#404040]/75 hover:text-[#404040]'
              }`}
            >
              Annual · Save 20%
            </button>
          </div>
        </div>

        {/* Clean 3-Tier Plan Matrix */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          {PRICING_TIERS.map((tier) => {
            const displayPrice = billing === 'annual' ? tier.annualPrice : tier.monthlyPrice;
            const isEnterprise = tier.id === 'enterprise';
            return (
              <article
                key={tier.id}
                className={`rounded-2xl p-5 flex flex-col justify-between border ${
                  tier.featured
                    ? 'bg-[#385197] text-white border-[#385197]'
                    : 'bg-white text-[#404040] border-[#CAC0B0]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-[var(--font-display)] font-bold text-[22px] sm:text-[24px] leading-[1.2]">{tier.name}</h3>
                    {tier.featured && (
                      <span className="text-xs font-semibold text-[#FFCC3F]">Most Popular</span>
                    )}
                  </div>
                  <p
                    className={`mt-1.5 text-sm leading-relaxed ${
                      tier.featured ? 'text-[#F2EEE7]/85' : 'text-[#404040]/75'
                    }`}
                  >
                    {tier.tagline}
                  </p>

                  <div
                    className={`mt-4 pb-4 border-b ${
                      tier.featured ? 'border-white/20' : 'border-[#CAC0B0]'
                    }`}
                  >
                    <p className="font-[var(--font-display)] font-bold text-4xl tracking-tight tabular-nums">
                      {displayPrice}
                    </p>
                    <p
                      className={`mt-1 text-xs ${
                        tier.featured ? 'text-[#F2EEE7]/75' : 'text-[#404040]/70'
                      }`}
                    >
                      {isEnterprise
                        ? tier.periodNote
                        : `${tier.periodNote} · Billed ${billing}`}
                    </p>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            tier.featured ? 'text-[#FFCC3F]' : 'text-[#385197]'
                          }`}
                        />
                        <span className={tier.featured ? 'text-white' : 'text-[#404040]'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onOpenModal(
                      isEnterprise
                        ? { mode: 'briefing', topic: 'Multi-Branch Enterprise Setup' }
                        : {
                            mode: 'trial',
                            planLabel: `${tier.name} (${billing}) · 14-Day Free Trial`,
                          }
                    )
                  }
                  className={`mt-5 w-full py-2.5 px-4 rounded-xl text-xs font-semibold transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer ${
                    tier.featured
                      ? 'bg-[#FFCC3F] text-[#404040] hover:bg-[#F2EEE7]'
                      : 'bg-[#404040] text-white hover:bg-[#385197]'
                  }`}
                >
                  <span>{tier.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </article>
            );
          })}
        </div>

        {/* Concise Onboarding FAQs + Final Charcoal CTA Band */}
        <div className="mt-10 pt-8 border-t border-[#CAC0B0] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 divide-y divide-[#CAC0B0] border-t border-b border-[#CAC0B0]">
            {ESSENTIAL_FAQS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    className="w-full py-3 text-left flex items-center justify-between gap-4 cursor-pointer group"
                  >
                    <span className="font-[var(--font-display)] font-semibold text-base text-[#404040] group-hover:text-[#385197] transition-colors">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#404040]/70 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#385197]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-3 pr-6 text-sm text-[#404040]/75 leading-relaxed">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#404040] text-white p-6 flex flex-col justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#FFCC3F]">Ready to modernize your desk?</p>
              <h3 className="mt-1.5 font-[var(--font-display)] font-bold text-[22px] sm:text-[24px] leading-[1.2] tracking-tight">
                Replace booking chaos with calm, connected service.
              </h3>
              <p className="mt-2 text-[15px] text-[#F2EEE7]/85 leading-relaxed">
                Import your existing service catalog, connect your official WhatsApp Business
                number, and go live today—no credit card needed.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenModal({ mode: 'trial', planLabel: '14-Day Free Trial' })}
                className="flex-1 min-w-[170px] py-2.5 px-4 rounded-xl bg-[#FFCC3F] text-[#404040] text-xs font-semibold hover:bg-[#F2EEE7] transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <span>Start 14-Day Free Trial</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onOpenModal({ mode: 'briefing', topic: 'Executive Platform Briefing' })}
                className="py-2.5 px-4 rounded-xl border border-[#CAC0B0]/45 text-white text-xs font-semibold hover:border-white transition-colors whitespace-nowrap cursor-pointer"
              >
                Book a Briefing
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
