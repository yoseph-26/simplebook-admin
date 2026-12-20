import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  BarChart3,
  BellRing,
  BookX,
  Bot,
  Boxes,
  ChevronLeft,
  ChevronRight,
  CloudOff,
  CreditCard,
  EyeOff,
  Languages,
  Package,
  Receipt,
  ShoppingCart,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import { APP_SCREENS } from '../config/siteConfig';
import {
  AiVisual,
  DebtVisual,
  ExpenseVisual,
  InventoryVisual,
  ReportVisual,
  SalesVisual,
} from './FeatureVisuals';
import { AndroidFrame, AppScreenPreview } from './PhoneMockup';

const PROBLEMS_SOLVED = [
  {
    title: 'Unclear records',
    description: 'Scattered paper logs lose transactions.',
    Icon: BookX,
  },
  {
    title: 'Unknown profit',
    description: 'Cash in hand hides real margins.',
    Icon: EyeOff,
  },
  {
    title: 'Cash stuck in stock',
    description: 'Slow-moving items trap working capital.',
    Icon: AlertTriangle,
  },
  {
    title: 'Forgotten credit',
    description: 'Unpaid customer debts go uncollected.',
    Icon: CreditCard,
  },
] as const;

const PRIMARY_FEATURES = [
  {
    title: 'Daily Sales & Income Tracking',
    description: 'Record everyday shop sales and incoming cash quickly in one organized log.',
    Icon: ShoppingCart,
    Visual: SalesVisual,
  },
  {
    title: 'Expense Tracking',
    description: 'Capture purchases, utilities, and daily outflows so you always know where money goes.',
    Icon: Receipt,
    Visual: ExpenseVisual,
  },
  {
    title: 'Inventory & Real-Time Stock Alerts',
    description: 'Track product quantities and get alerted when items run low or go out of stock.',
    Icon: Package,
    Visual: InventoryVisual,
  },
  {
    title: 'Customer Debt Tracking',
    description: 'Keep clear balances for every credit sale so unpaid customer debts stay visible.',
    Icon: Users,
    Visual: DebtVisual,
  },
  {
    title: 'Automated P&L & Cash Flow Reports',
    description: 'Turn daily shop records into instant profit and loss statements and cash flow summaries.',
    Icon: BarChart3,
    Visual: ReportVisual,
  },
  {
    title: 'AI Financial Assistant & Stock AI',
    description: 'Ask plain-language questions about profit, low stock, and customer balances in Amharic or English.',
    Icon: Bot,
    Visual: AiVisual,
  },
] as const;

const ADDITIONAL_CAPABILITIES = [
  { label: 'Real-time stock alerts', Icon: BellRing },
  { label: 'Cash flow reports', Icon: TrendingUp },
  { label: 'Inventory performance AI', Icon: Sparkles },
  { label: 'Amharic language support', Icon: Languages },
  { label: 'Offline-friendly synchronization', Icon: CloudOff },
  { label: 'Inventory management', Icon: Boxes },
] as const;

export function TrustAndValueSection() {
  return (
    <section className="border-b border-[#E6EEEA] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.65rem,2.6vw,2.1rem)] font-extrabold leading-[1.18] tracking-[-0.025em] text-[#101A18]">
              Everyday Business Problems, Solved Clearly.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.65] text-[#52625C]">
              SimpleBooks transforms everyday shop activity into financial clarity — helping
              Ethiopian business owners stop guessing and understand their real numbers.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            {PROBLEMS_SOLVED.map(({ title, description, Icon }, idx) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-start lg:items-center lg:text-center"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF9F3] text-[#123D32] border border-[#DDF5E9]">
                  <Icon className="h-5.5 w-5.5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-[15px] font-bold text-[#123D32]">
                  {title}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#5C6B66]">
                  {description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FeaturesAndShowcaseSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const selectIndex = (nextIdx: number) => {
    const normalized = (nextIdx + APP_SCREENS.length) % APP_SCREENS.length;
    setDirection(nextIdx >= activeIndex ? 1 : -1);
    setActiveIndex(normalized);
  };

  const activeScreen = APP_SCREENS[activeIndex];
  const prevScreen = APP_SCREENS[(activeIndex - 1 + APP_SCREENS.length) % APP_SCREENS.length];
  const nextScreen = APP_SCREENS[(activeIndex + 1) % APP_SCREENS.length];

  return (
    <section id="features" className="bg-[#F8FAF9] py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.85rem,3vw,2.5rem)] font-extrabold tracking-[-0.025em] text-[#101A18]">
            Powerful Tools. Simple Experience.
          </h2>
          <p className="mt-3 text-[16px] leading-[1.6] text-[#52625C]">
            Every essential capability Ethiopian shop owners need to record daily activity, protect
            margins, and plan restocking.
          </p>
        </div>

        {/* 6 Core Feature Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {PRIMARY_FEATURES.map(({ title, description, Icon, Visual }, idx) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: (idx % 2) * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col justify-between gap-5 rounded-2xl border border-[#E2EAE6] bg-white p-6 transition-shadow duration-200 hover:shadow-[0_14px_34px_-18px_rgba(18,61,50,0.22)] sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#DDF5E9] text-[#123D32] transition-colors group-hover:bg-[#16A378] group-hover:text-white">
                  <Icon className="h-5.5 w-5.5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-[17px] font-bold text-[#123D32]">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-[#52625C] max-w-[290px]">
                    {description}
                  </p>
                </div>
              </div>
              <div className="flex justify-center sm:justify-end">
                <Visual />
              </div>
            </motion.article>
          ))}
        </div>

        {/* Compact capabilities strip covering all 11 confirmed product features */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {ADDITIONAL_CAPABILITIES.map(({ label, Icon }) => (
            <div
              key={label}
              className="flex items-center gap-2.5 rounded-xl border border-[#E2EAE6] bg-white px-3.5 py-3 text-[12.5px] font-semibold text-[#123D32]"
            >
              <Icon className="h-4 w-4 shrink-0 text-[#16A378]" aria-hidden="true" />
              <span className="leading-snug">{label}</span>
            </div>
          ))}
        </div>

        {/* Real App Screenshot Showcase (Cleaned-up dark SimpleBooks UI) */}
        <div
          id="showcase"
          className="mt-20 overflow-hidden rounded-[2rem] border border-[#DCECE4] bg-gradient-to-br from-[#0F261F] via-[#123D32] to-[#0C201A] px-5 py-12 text-white sm:px-10 sm:py-16 scroll-mt-24"
        >
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.75rem,2.8vw,2.35rem)] font-extrabold tracking-[-0.025em] text-white">
              A Closer Look at SimpleBooks.
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.6] text-white/75">
              Cleaned-up previews of the actual SimpleBooks Android screens with realistic sample
              shop numbers in Ethiopian Birr (ETB).
            </p>
          </div>

          {/* Screen selector tabs */}
          <div
            role="tablist"
            aria-label="SimpleBooks app screens"
            className="mt-8 flex flex-wrap items-center justify-center gap-1.5 rounded-2xl bg-white/8 p-1.5 border border-white/12 w-fit mx-auto"
          >
            {APP_SCREENS.map((screen, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={screen.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`showcase-panel-${screen.id}`}
                  onClick={() => selectIndex(index)}
                  className={`rounded-xl px-3.5 py-2 text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isSelected
                      ? 'bg-[#16A378] text-white shadow-sm'
                      : 'text-white/75 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {screen.label}
                </button>
              );
            })}
          </div>

          {/* Phone stage */}
          <div className="relative mt-10 flex items-center justify-center gap-4 lg:gap-8">
            <button
              type="button"
              onClick={() => selectIndex(activeIndex - 1)}
              aria-label={`Previous screen: ${prevScreen.label}`}
              className="z-20 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-[#16A378] hover:border-[#16A378]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="relative flex items-center justify-center min-h-[510px] sm:min-h-[545px] w-full max-w-[820px]">
              {/* Left preview */}
              <button
                type="button"
                onClick={() => selectIndex(activeIndex - 1)}
                aria-label={`Switch to ${prevScreen.label}`}
                className="hidden md:block absolute left-2 lg:left-8 scale-[0.8] opacity-55 transition-all duration-300 hover:opacity-85 hover:-translate-x-1 rounded-[2.6rem]"
              >
                <div className="pointer-events-none">
                  <AndroidFrame className="h-[490px] w-[248px]">
                    <AppScreenPreview screenId={prevScreen.id} />
                  </AndroidFrame>
                </div>
              </button>

              {/* Active center screen */}
              <div
                id={`showcase-panel-${activeScreen.id}`}
                role="tabpanel"
                className="relative z-10"
              >
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={activeScreen.id}
                    initial={{ opacity: 0, x: direction * 28, scale: 0.96 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: direction * -28, scale: 0.96 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <AndroidFrame className="h-[510px] w-[258px] sm:h-[540px] sm:w-[274px]">
                      <AppScreenPreview screenId={activeScreen.id} />
                    </AndroidFrame>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right preview */}
              <button
                type="button"
                onClick={() => selectIndex(activeIndex + 1)}
                aria-label={`Switch to ${nextScreen.label}`}
                className="hidden md:block absolute right-2 lg:right-8 scale-[0.8] opacity-55 transition-all duration-300 hover:opacity-85 hover:translate-x-1 rounded-[2.6rem]"
              >
                <div className="pointer-events-none">
                  <AndroidFrame className="h-[490px] w-[248px]">
                    <AppScreenPreview screenId={nextScreen.id} />
                  </AndroidFrame>
                </div>
              </button>
            </div>

            <button
              type="button"
              onClick={() => selectIndex(activeIndex + 1)}
              aria-label={`Next screen: ${nextScreen.label}`}
              className="z-20 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-[#16A378] hover:border-[#16A378]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-6 text-center">
            <h3 className="font-[family-name:var(--font-display)] text-[18px] font-bold text-white">
              {activeScreen.title}
            </h3>
            <p className="mx-auto mt-1 max-w-lg text-[14px] text-white/75">
              {activeScreen.description}
            </p>
            <p className="mt-2 text-[11.5px] font-medium text-[#8DE6C2]/80">
              {activeScreen.subtitle} — illustrative interface recreation
            </p>

            <div className="mt-5 flex items-center justify-center gap-2">
              {APP_SCREENS.map((screen, index) => (
                <button
                  key={screen.id}
                  type="button"
                  aria-label={`View ${screen.label}`}
                  onClick={() => selectIndex(index)}
                  className={`h-2 rounded-full transition-all duration-200 ${
                    index === activeIndex
                      ? 'w-7 bg-[#4CE8A9]'
                      : 'w-2 bg-white/25 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
