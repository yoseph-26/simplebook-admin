import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { EARLY_TRACTION, MARKET_OPPORTUNITY } from '../config/siteConfig';

function AnimatedCounter({
  target,
  suffix = '',
}: {
  target: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplayValue(target);
      return;
    }

    const duration = 900;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
}

export function TractionAndMarketSection() {
  return (
    <section className="bg-white py-20 sm:py-24 border-t border-[#E6EEEA]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8 space-y-12">
        {/* Early Traction Panel */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-[2rem] border border-[#DCECE4] bg-gradient-to-br from-[#F1FAF5] via-white to-[#E8F6EE] p-8 sm:p-10"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.7rem,2.7vw,2.2rem)] font-extrabold tracking-[-0.025em] text-[#101A18]">
                Already Making an Impact in Addis Ababa.
              </h2>
              <p className="mt-2 max-w-2xl text-[14.5px] leading-[1.6] text-[#455F56]">
                Early traction achieved during the {EARLY_TRACTION.periodLabel.toLowerCase()}. These
                are recorded historical field-sales results, not live-updating counters.
              </p>
            </div>
            <p className="text-[12.5px] font-semibold text-[#123D32] shrink-0">
              {EARLY_TRACTION.periodLabel}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {EARLY_TRACTION.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-[#DCE8E1] bg-white p-5 sm:p-6"
              >
                <p className="font-[family-name:var(--font-display)] text-[clamp(2rem,3.4vw,2.75rem)] font-extrabold leading-none text-[#123D32]">
                  <AnimatedCounter target={metric.value} suffix={metric.suffix} />
                </p>
                <p className="mt-2.5 text-[13.5px] font-medium leading-snug text-[#455650]">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Market Opportunity Panel (Investor-oriented) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-[2rem] border border-[#E2EAE6] bg-[#101A18] p-8 sm:p-10 text-white"
        >
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.6rem,2.5vw,2.05rem)] font-extrabold tracking-[-0.025em] text-white">
                Market Opportunity
              </h2>
              <p className="mt-2 max-w-2xl text-[14px] leading-[1.6] text-white/70">
                Investor overview of Ethiopia’s small-business landscape and SimpleBooks’ growth
                goals. Figures below are company market estimates and targets, not verified live
                customer statistics.
              </p>
            </div>
            <p className="text-[12px] font-medium text-[#7FE2BB] shrink-0">
              Estimates &amp; targets
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {MARKET_OPPORTUNITY.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-6"
              >
                <p className="text-[12px] font-medium text-[#7FE2BB]">{item.category}</p>
                <p className="mt-2 font-[family-name:var(--font-display)] text-[clamp(1.9rem,3vw,2.5rem)] font-extrabold leading-none text-white tabular-nums">
                  {item.value}
                </p>
                <p className="mt-2 font-[family-name:var(--font-display)] text-[15px] font-bold text-white/95">
                  {item.title}
                </p>
                <p className="mt-1 text-[12px] text-white/55">{item.note}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
