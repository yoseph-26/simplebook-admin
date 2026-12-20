import { motion } from 'framer-motion';
import { BarChart3, CheckCircle2, Download, Languages, Play } from 'lucide-react';
import { COMPANY_INFO, DOWNLOAD_URL, formatCurrentCalendarDate } from '../config/siteConfig';
import { AndroidFrame, AppScreenPreview } from './PhoneMockup';

interface HeroSectionProps {
  onDownloadClick: () => void;
  onExploreFeatures: () => void;
}

export function HeroSection({ onDownloadClick, onExploreFeatures }: HeroSectionProps) {
  const todayLabel = formatCurrentCalendarDate();
  const hasDownloadUrl = Boolean(DOWNLOAD_URL.trim());

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-[#F8FAF9] via-[#F2F8F5] to-[#E2F3EA] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Subtle geometric backdrop */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
        viewBox="0 0 1440 720"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="heroMintGlow" cx="72%" cy="45%" r="48%">
            <stop offset="0%" stopColor="#16A378" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#16A378" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="heroBarFade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#16A378" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#16A378" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="1440" height="720" fill="url(#heroMintGlow)" />
        <rect x="640" y="450" width="38" height="220" rx="6" fill="url(#heroBarFade)" />
        <rect x="694" y="395" width="38" height="275" rx="6" fill="url(#heroBarFade)" />
        <rect x="748" y="330" width="38" height="340" rx="6" fill="url(#heroBarFade)" />
        <path
          d="M610 470 L710 385 L775 305 L815 265"
          stroke="#16A378"
          strokeOpacity="0.16"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left headline & CTAs */}
          <motion.div
            initial={{ opacity: 1, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 text-center lg:text-left"
          >
            <p className="text-[13px] font-semibold text-[#123D32]/80">
              {COMPANY_INFO.location} <span aria-hidden="true">·</span> {todayLabel}
            </p>

            <h1 className="mt-3 font-[family-name:var(--font-display)] text-[clamp(2.4rem,4.5vw,3.9rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#101A18]">
              Know Your Numbers.{' '}
              <span className="text-[#16A378]">Grow Your Business.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-[540px] text-[16px] sm:text-[17px] leading-[1.65] text-[#455650] lg:mx-0">
              Manage your sales, expenses, inventory, customer debts, and business performance with
              one simple mobile application built for Ethiopian businesses.
            </p>

            <div className="mt-8 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:items-center lg:justify-start">
              {hasDownloadUrl ? (
                <a
                  href={DOWNLOAD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-[#123D32] px-7 py-3.5 text-[15px] font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_12px_28px_-10px_rgba(18,61,50,0.45)] transition-all duration-150 hover:bg-[#0C2A22] active:scale-[0.98]"
                >
                  <Download className="h-4.5 w-4.5" aria-hidden="true" />
                  <span>Download SimpleBooks</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onDownloadClick}
                  className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-[#123D32] px-7 py-3.5 text-[15px] font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_12px_28px_-10px_rgba(18,61,50,0.45)] transition-all duration-150 hover:bg-[#0C2A22] active:scale-[0.98]"
                >
                  <Download className="h-4.5 w-4.5" aria-hidden="true" />
                  <span>Download SimpleBooks</span>
                </button>
              )}

              <button
                type="button"
                onClick={onExploreFeatures}
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full border border-[#123D32]/20 bg-white/85 px-7 py-3.5 text-[15px] font-semibold text-[#123D32] whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-white hover:border-[#123D32]/40 active:scale-[0.98]"
              >
                <Play className="h-4 w-4 fill-[#123D32]" aria-hidden="true" />
                <span>Explore Features</span>
              </button>
            </div>

            <p className="mt-5 text-[13px] font-medium text-[#5C6B66]">
              Starting at 499 ETB/month <span aria-hidden="true">·</span> Amharic &amp; English <span aria-hidden="true">·</span> Android
            </p>
          </motion.div>

          {/* Right cleaned-up real SimpleBooks Overview phone mockup */}
          <div className="relative lg:col-span-6 flex items-center justify-center py-4 lg:py-0">
            <motion.div
              initial={{ opacity: 0.92, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <AndroidFrame className="h-[530px] w-[268px] sm:h-[558px] sm:w-[282px] lg:-rotate-2 transition-transform duration-500 hover:rotate-0">
                <AppScreenPreview screenId="overview" />
              </AndroidFrame>

              {/* Floating callouts */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex items-center gap-3 absolute -left-24 bottom-24 rounded-2xl bg-white px-4 py-3 shadow-[0_14px_34px_-12px_rgba(18,61,50,0.18)] border border-[#E2EAE6]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#DDF5E9] text-[#16A378]">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[12.5px] font-bold leading-tight text-[#123D32]">Offline-Ready</p>
                  <p className="text-[11.5px] font-medium leading-tight text-[#5C6B66]">Syncs automatically</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                className="hidden sm:flex items-center gap-3 absolute -right-24 top-14 rounded-2xl bg-white px-4 py-3 shadow-[0_14px_34px_-12px_rgba(18,61,50,0.18)] border border-[#E2EAE6]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#DDF5E9] text-[#123D32]">
                  <Languages className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[12.5px] font-bold leading-tight text-[#123D32]">Amharic Support</p>
                  <p className="text-[11.5px] font-medium leading-tight text-[#5C6B66]">Built for local trade</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                className="hidden sm:flex items-center gap-3 absolute -right-20 bottom-14 rounded-2xl bg-white px-4 py-3 shadow-[0_14px_34px_-12px_rgba(18,61,50,0.18)] border border-[#E2EAE6]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EEF9F3] text-[#123D32]">
                  <BarChart3 className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[12.5px] font-bold leading-tight text-[#123D32]">Instant P&amp;L</p>
                  <p className="text-[11.5px] font-medium leading-tight text-[#5C6B66]">Clear profit view</p>
                </div>
              </motion.div>
            </motion.div>

            <p className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-medium text-[#6B7A74]">
              Illustrative preview based on the SimpleBooks app UI · sample shop figures
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
