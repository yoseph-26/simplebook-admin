import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Minus, Plus } from 'lucide-react';
import { FAQS, PRICING_TIERS, type PricingTier } from '../config/siteConfig';

interface PricingAndFaqProps {
  onSelectPlan: (tier: PricingTier) => void;
}

export function PricingAndFaqSection({ onSelectPlan }: PricingAndFaqProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((current) => (current === id ? null : id));
  };

  return (
    <section className="bg-[#F8FAF9] py-20 sm:py-24 border-t border-[#E6EEEA]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8 space-y-20">
        {/* Real ETB Subscription Pricing */}
        <div id="pricing" className="scroll-mt-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.85rem,3vw,2.4rem)] font-extrabold tracking-[-0.025em] text-[#101A18]">
              Simple, Transparent Pricing in ETB.
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.6] text-[#52625C]">
              Straightforward monthly plans built for Ethiopian small businesses — no hidden fees or
              confusing tiers.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 items-stretch">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`relative flex flex-col rounded-2xl p-7 transition-shadow duration-200 ${
                  tier.recommended
                    ? 'border-2 border-[#123D32] bg-white shadow-[0_20px_42px_-20px_rgba(18,61,50,0.3)]'
                    : 'border border-[#E2EAE6] bg-white hover:shadow-[0_12px_28px_-18px_rgba(18,61,50,0.2)]'
                }`}
              >
                {tier.recommended && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-[#16A378] px-3.5 py-1 text-[11.5px] font-bold text-white whitespace-nowrap shadow-sm">
                    Recommended
                  </span>
                )}

                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-[20px] font-extrabold text-[#123D32]">
                    {tier.name}
                  </h3>
                  <p className="mt-1 text-[13.5px] text-[#5C6B66]">{tier.target}</p>

                  <div className="mt-5 flex items-baseline gap-1.5 pb-5 border-b border-[#EBF2EE]">
                    <span className="font-[family-name:var(--font-display)] text-[34px] font-extrabold leading-none text-[#101A18] tabular-nums">
                      {tier.priceEtb.toLocaleString('en-US')}
                    </span>
                    <span className="text-[14px] font-semibold text-[#52625C]">
                      {tier.billingPeriod}
                    </span>
                  </div>
                </div>

                <ul className="mt-5 flex-1 space-y-3">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-[14px] text-[#2F403B]">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#16A378]"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onSelectPlan(tier)}
                  className={`mt-7 w-full min-h-[46px] rounded-xl px-4 py-3 text-[14px] font-semibold whitespace-nowrap transition-colors duration-150 ${
                    tier.recommended
                      ? 'bg-[#123D32] text-white hover:bg-[#0C2A22]'
                      : 'border border-[#C9DBD2] bg-white text-[#123D32] hover:bg-[#EEF9F3]'
                  }`}
                >
                  {tier.ctaLabel}
                </button>
              </div>
            ))}
          </div>

          <p className="mt-5 text-center text-[12.5px] text-[#64736D]">
            Subscriptions are managed directly through SimpleBooks — online card checkout is not
            processed on this website.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div id="faq" className="mx-auto max-w-3xl scroll-mt-24">
          <div className="text-center">
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.75rem,2.7vw,2.2rem)] font-extrabold tracking-[-0.025em] text-[#101A18]">
              Frequently Asked Questions
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.6] text-[#52625C]">
              Clear answers about features, ETB pricing, Amharic support, and downloading
              SimpleBooks.
            </p>
          </div>

          <div className="mt-8 space-y-2.5">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`overflow-hidden rounded-xl border transition-colors ${
                    isOpen
                      ? 'border-[#16A378]/50 bg-white'
                      : 'border-[#E2EAE6] bg-white hover:border-[#C5DBD0]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${faq.id}`}
                    className="flex w-full min-h-[54px] items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-[family-name:var(--font-display)] text-[14.5px] font-bold text-[#123D32]">
                      {faq.question}
                    </span>
                    <span
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[#123D32]"
                      aria-hidden="true"
                    >
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-answer-${faq.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-4 text-[14px] leading-[1.65] text-[#455650]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
