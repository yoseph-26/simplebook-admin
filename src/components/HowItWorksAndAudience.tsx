import { motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Bot,
  Building2,
  Cpu,
  NotebookPen,
  Shirt,
  ShoppingBasket,
  Store,
  TrendingUp,
  Warehouse,
} from 'lucide-react';

const FLOW_STEPS = [
  {
    number: '1',
    stage: 'Record',
    description: 'Record daily shop transactions.',
    Icon: NotebookPen,
  },
  {
    number: '2',
    stage: 'Process',
    description: 'Process information through automated bookkeeping.',
    Icon: Cpu,
  },
  {
    number: '3',
    stage: 'Report',
    description: 'Generate instant profit and loss statements.',
    Icon: BarChart3,
  },
  {
    number: '4',
    stage: 'Advise',
    description: 'Provide AI-powered Amharic business guidance.',
    Icon: Bot,
  },
  {
    number: '5',
    stage: 'Grow',
    description: 'Help business owners understand performance and decide clearly.',
    Icon: TrendingUp,
  },
] as const;

const BUSINESS_TYPES = [
  { name: 'Retail Shops', Icon: Store, tint: 'from-[#E4F4EC] to-[#F3FAF6]' },
  { name: 'Minimarkets', Icon: ShoppingBasket, tint: 'from-[#E8F2EE] to-[#F5F9F7]' },
  { name: 'Grocery Stores', Icon: ShoppingBasket, tint: 'from-[#E0F5E9] to-[#F2FAF5]' },
  { name: 'Wholesalers', Icon: Warehouse, tint: 'from-[#E6EFED] to-[#F4F8F7]' },
  { name: 'Clothing Stores', Icon: Shirt, tint: 'from-[#E4F2EF] to-[#F3F9F8]' },
  { name: 'Small Businesses', Icon: Building2, tint: 'from-[#E6F4EC] to-[#F4FAF6]' },
] as const;

export function HowItWorksAndAudienceSection() {
  return (
    <section id="how-it-works" className="bg-white py-20 sm:py-24 border-y border-[#E6EEEA] scroll-mt-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8 space-y-20">
        {/* 5-step transformation flow */}
        <div>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.75rem,2.8vw,2.3rem)] font-extrabold tracking-[-0.025em] text-[#101A18]">
              How SimpleBooks Works
            </h2>
            <p className="mt-2.5 text-[15.5px] leading-[1.6] text-[#52625C]">
              From everyday sales at the counter to clear financial insight — Record, Process,
              Report, Advise, and Grow.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {FLOW_STEPS.map(({ number, stage, description, Icon }, idx) => (
              <motion.div
                key={stage}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.32, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex flex-col items-center rounded-2xl border border-[#E2EAE6] bg-[#F8FAF9] px-4 py-6 text-center"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#123D32] font-[family-name:var(--font-display)] text-[12px] font-bold text-white tabular-nums">
                  {number}
                </span>

                <span className="mt-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DDF5E9] text-[#123D32]">
                  <Icon className="h-5.5 w-5.5" aria-hidden="true" />
                </span>

                <h3 className="mt-4 font-[family-name:var(--font-display)] text-[16px] font-bold text-[#123D32]">
                  {stage}
                </h3>
                <p className="mt-1.5 text-[13px] leading-[1.55] text-[#5C6B66]">
                  {description}
                </p>

                {idx < FLOW_STEPS.length - 1 && (
                  <ArrowRight
                    className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-[#16A378] bg-white rounded-full p-0.5 z-10 border border-[#E2EAE6]"
                    aria-hidden="true"
                  />
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Business categories served */}
        <div>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.7rem,2.6vw,2.15rem)] font-extrabold tracking-[-0.025em] text-[#101A18]">
              Built for Businesses Like Yours.
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.6] text-[#52625C]">
              Whether you run a neighborhood shop or a growing multi-category store in Ethiopia,
              SimpleBooks helps you stay organized and know your numbers.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {BUSINESS_TYPES.map(({ name, Icon, tint }, idx) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="group overflow-hidden rounded-2xl border border-[#E2EAE6] bg-white transition-all duration-150 hover:-translate-y-0.5 hover:border-[#C5DBD0] hover:shadow-[0_12px_26px_-18px_rgba(18,61,50,0.3)]"
              >
                <div
                  className={`flex h-20 items-center justify-center bg-gradient-to-br ${tint} border-b border-[#EBF2EE]`}
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#123D32] shadow-sm transition-transform duration-200 group-hover:scale-105">
                    <Icon className="h-5.5 w-5.5" aria-hidden="true" />
                  </span>
                </div>
                <div className="px-3 py-3 text-center">
                  <p className="font-[family-name:var(--font-display)] text-[13.5px] font-bold text-[#182421]">
                    {name}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
