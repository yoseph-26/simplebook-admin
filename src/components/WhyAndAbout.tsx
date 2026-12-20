import { motion } from 'framer-motion';
import {
  Bot,
  CheckCircle2,
  CloudOff,
  Languages,
  Smile,
  Wallet,
} from 'lucide-react';
import { AndroidFrame, AppScreenPreview } from './PhoneMockup';

const WHY_BENEFITS = [
  'Organized digital records replacing scattered paper logs',
  'Clear profit margins instead of guessing from cash in hand',
  'Real-time visibility into low stock and slow-moving items',
  'Tracked customer debts so credit sales are remembered',
  'Instant profit & loss and cash flow reporting',
  'Simple mobile workflow designed for daily shop use',
] as const;

const ETHIOPIAN_ADVANTAGES = [
  {
    title: 'Full Amharic & local-context support',
    description: 'Built around how Ethiopian shop owners record prices, credit, and everyday trade.',
    Icon: Languages,
  },
  {
    title: 'Affordable pricing starting at 499 ETB/month',
    description: 'Clear monthly plans designed to fit micro shops, growing retailers, and larger stores.',
    Icon: Wallet,
  },
  {
    title: 'Offline-friendly synchronization',
    description: 'Keep logging sales and expenses even when mobile internet drops, then sync smoothly.',
    Icon: CloudOff,
  },
  {
    title: 'Integrated AI financial assistant',
    description: 'Ask plain questions about profit, low stock, or customer balances in Amharic or English.',
    Icon: Bot,
  },
  {
    title: 'Simple experience for everyday shop owners',
    description: 'No accounting background needed — fast buttons and plain numbers right on your phone.',
    Icon: Smile,
  },
] as const;

export function WhyAndAboutSection() {
  return (
    <section className="bg-[#F8FAF9] py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8 space-y-6">
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Dark "Why SimpleBooks?" panel */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0D1E1A] via-[#102621] to-[#123D32] p-8 sm:p-10 text-white lg:col-span-7 flex flex-col justify-between"
          >
            <div
              className="pointer-events-none absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-[#16A378]/20 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
              <div className="md:col-span-7">
                <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.75rem,2.8vw,2.3rem)] font-extrabold leading-[1.14] tracking-[-0.025em] text-white">
                  Less Guesswork. Clear Financial Control.
                </h2>
                <p className="mt-3 text-[14.5px] leading-[1.6] text-white/75">
                  SimpleBooks brings bookkeeping, stock alerts, and financial clarity into one calm
                  Android app you can check anytime.
                </p>

                <ul className="mt-7 space-y-3">
                  {WHY_BENEFITS.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#4CE8A9]"
                        aria-hidden="true"
                      />
                      <span className="text-[13.5px] font-medium leading-snug text-white/90">
                        {benefit}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="hidden md:flex md:col-span-5 justify-end">
                <div className="lg:translate-y-4 lg:rotate-3">
                  <AndroidFrame className="h-[365px] w-[192px]">
                    <AppScreenPreview screenId="inventory" />
                  </AndroidFrame>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Competitive Advantages: "Built Specifically for Ethiopian Trade." */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-[2rem] border border-[#E2EAE6] bg-white p-8 sm:p-10 lg:col-span-5 flex flex-col justify-between"
          >
            <div className="relative z-10">
              <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.55rem,2.4vw,1.95rem)] font-extrabold leading-[1.18] tracking-[-0.025em] text-[#101A18]">
                Built Specifically for Ethiopian Trade.
              </h2>

              <ul className="mt-6 space-y-4">
                {ETHIOPIAN_ADVANTAGES.map(({ title, description, Icon }) => (
                  <li key={title} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EEF9F3] text-[#123D32] border border-[#DDF5E9]">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-[14px] font-bold text-[#123D32]">
                        {title}
                      </h3>
                      <p className="mt-0.5 text-[12.5px] leading-[1.55] text-[#52625C]">
                        {description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <svg
              viewBox="0 0 260 80"
              fill="none"
              className="pointer-events-none absolute -bottom-1 right-0 w-52 opacity-[0.07] text-[#123D32]"
              aria-hidden="true"
            >
              <path
                d="M0 80V60H28V44H56V80M70 80V36H94V80M112 80V26L128 14L144 26V80M160 80V40H190V80M204 80V18L212 4L220 18V80M232 80V52H260V80"
                fill="currentColor"
              />
            </svg>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
