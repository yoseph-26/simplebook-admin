import { Download, Instagram, Mail, Phone } from 'lucide-react';
import { COMPANY_INFO, DOWNLOAD_URL, formatCurrentCalendarDate } from '../config/siteConfig';
import { Logo } from './Logo';
import { AndroidFrame, AppScreenPreview } from './PhoneMockup';

export type FooterDialogType = 'privacy' | 'terms' | 'contact' | 'social';

interface FinalCtaAndFooterProps {
  onDownloadClick: () => void;
  onOpenDialog: (type: FooterDialogType) => void;
}

function TikTokIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z" />
    </svg>
  );
}

const SOCIAL_ICONS = {
  tiktok: TikTokIcon,
  instagram: Instagram,
} as const;

export function FinalCtaAndFooter({ onDownloadClick, onOpenDialog }: FinalCtaAndFooterProps) {
  const currentYear = new Date().getFullYear();
  const todayLabel = formatCurrentCalendarDate();
  const hasDownloadUrl = Boolean(DOWNLOAD_URL.trim());
  const telHref = COMPANY_INFO.phone
    ? `tel:${COMPANY_INFO.phone.replace(/[^+\d]/g, '')}`
    : undefined;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Final Download Conversion Banner */}
      <section
        id="download"
        className="relative overflow-hidden bg-gradient-to-r from-[#0C241E] via-[#123D32] to-[#0E3128] py-16 sm:py-20 text-white scroll-mt-20"
      >
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
          viewBox="0 0 1440 420"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <path
            d="M0 360 L260 280 L520 310 L780 190 L1060 220 L1440 80"
            stroke="#4CE8A9"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="780" cy="190" r="5" fill="#DDF5E9" />
          <circle cx="1060" cy="220" r="5" fill="#DDF5E9" />
        </svg>

        <div className="relative mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 text-center lg:text-left">
              <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.9rem,3.2vw,2.6rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-white">
                {COMPANY_INFO.tagline}
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.6] text-white/80 max-w-md mx-auto lg:mx-0">
                Start tracking sales, expenses, inventory alerts, and customer debts with
                SimpleBooks — starting at 499 ETB/month.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center justify-center gap-2.5">
              {hasDownloadUrl ? (
                <a
                  href={DOWNLOAD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full bg-[#16A378] px-8 py-4 text-[15px] font-bold text-white whitespace-nowrap shadow-[0_14px_30px_-10px_rgba(22,163,120,0.55)] transition-all duration-150 hover:bg-[#19B988] active:scale-[0.98]"
                >
                  <Download className="h-5 w-5" aria-hidden="true" />
                  <span>Download SimpleBooks</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onDownloadClick}
                  className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full bg-[#16A378] px-8 py-4 text-[15px] font-bold text-white whitespace-nowrap shadow-[0_14px_30px_-10px_rgba(22,163,120,0.55)] transition-all duration-150 hover:bg-[#19B988] active:scale-[0.98]"
                >
                  <Download className="h-5 w-5" aria-hidden="true" />
                  <span>Download SimpleBooks</span>
                </button>
              )}
              <span className="text-[12.5px] font-medium text-[#BFEAD5]">
                Android APK · Amharic &amp; English
              </span>
            </div>

            <div className="hidden lg:flex lg:col-span-3 justify-end">
              <div className="-mb-24 -rotate-6 transition-transform duration-300 hover:rotate-0">
                <AndroidFrame className="h-[310px] w-[170px]">
                  <AppScreenPreview screenId="ai-assistant" />
                </AndroidFrame>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Footer */}
      <footer className="bg-[#0B1412] text-white">
        <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
            {/* Brand & Location */}
            <div className="lg:col-span-4">
              <Logo variant="light" />
              <p className="mt-3 text-[13.5px] font-semibold text-[#8BB3A5]">
                {COMPANY_INFO.tagline}
              </p>
              <p className="mt-3 max-w-xs text-[13px] leading-[1.6] text-white/60">
                {COMPANY_INFO.positioning} Based in {COMPANY_INFO.location}.
              </p>
              <p className="mt-3 text-[12px] text-white/45">
                Co-Founders: Yosef Addisu &amp; Yamlak Fekadu
              </p>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="font-[family-name:var(--font-display)] text-[13px] font-bold text-white">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-white/65">
                {[
                  { label: 'Home', id: 'home' },
                  { label: 'Features', id: 'features' },
                  { label: 'App Showcase', id: 'showcase' },
                  { label: 'How It Works', id: 'how-it-works' },
                  { label: 'Founding Team', id: 'team' },
                ].map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.id);
                      }}
                      className="transition-colors hover:text-[#7FE2BB]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Product */}
            <div className="lg:col-span-2">
              <h3 className="font-[family-name:var(--font-display)] text-[13px] font-bold text-white">
                Product
              </h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-white/65">
                <li>
                  {hasDownloadUrl ? (
                    <a
                      href={DOWNLOAD_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-[#7FE2BB]"
                    >
                      Download APK
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={onDownloadClick}
                      className="transition-colors hover:text-[#7FE2BB]"
                    >
                      Download APK
                    </button>
                  )}
                </li>
                <li>
                  <a
                    href="#pricing"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('pricing');
                    }}
                    className="transition-colors hover:text-[#7FE2BB]"
                  >
                    Pricing (ETB)
                  </a>
                </li>
                <li>
                  <a
                    href="#faq"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('faq');
                    }}
                    className="transition-colors hover:text-[#7FE2BB]"
                  >
                    FAQ
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenDialog('contact')}
                    className="transition-colors hover:text-[#7FE2BB]"
                  >
                    Contact Details
                  </button>
                </li>
              </ul>
            </div>

            {/* Real Contact & Social Links */}
            <div id="contact" className="lg:col-span-4 scroll-mt-24">
              <h3 className="font-[family-name:var(--font-display)] text-[13px] font-bold text-white">
                Connect &amp; Contact
              </h3>
              <div className="mt-4 flex items-center gap-3">
                {COMPANY_INFO.socials.map((social) => {
                  const Icon = SOCIAL_ICONS[social.id as keyof typeof SOCIAL_ICONS];
                  if (social.url) {
                    return (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`SimpleBooks on ${social.label}`}
                        className="inline-flex h-10 items-center gap-2 rounded-full bg-white/10 px-4 text-[13px] font-semibold text-white transition-colors hover:bg-[#16A378]"
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span>{social.label}</span>
                      </a>
                    );
                  }
                  return null;
                })}
              </div>

              <div className="mt-5 space-y-2.5 text-[13px] text-white/75">
                {COMPANY_INFO.phone && (
                  <a
                    href={telHref}
                    className="flex items-center gap-2.5 transition-colors hover:text-[#7FE2BB] tabular-nums"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#4CE8A9]" aria-hidden="true" />
                    <span>{COMPANY_INFO.phone}</span>
                  </a>
                )}
                {COMPANY_INFO.email && (
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="flex items-center gap-2.5 transition-colors hover:text-[#7FE2BB]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#4CE8A9]" aria-hidden="true" />
                    <span>{COMPANY_INFO.email}</span>
                  </a>
                )}
                <p className="text-[12.5px] text-white/55">{COMPANY_INFO.location}</p>
              </div>
            </div>
          </div>

          {/* Bottom row with automatic copyright year and date */}
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-[12.5px] text-white/55 sm:flex-row">
            <p>
              © {currentYear} {COMPANY_INFO.brandName}. All rights reserved.{' '}
              <span aria-hidden="true" className="mx-1.5 text-white/25">
                ·
              </span>
              <span>{todayLabel}</span>
            </p>
            <div className="flex items-center gap-4">
              {COMPANY_INFO.privacyPolicyUrl ? (
                <a
                  href={COMPANY_INFO.privacyPolicyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  Privacy Policy
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenDialog('privacy')}
                  className="transition-colors hover:text-white"
                >
                  Privacy Policy
                </button>
              )}
              <span aria-hidden="true" className="text-white/25">
                |
              </span>
              {COMPANY_INFO.termsUrl ? (
                <a
                  href={COMPANY_INFO.termsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  Terms and Conditions
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenDialog('terms')}
                  className="transition-colors hover:text-white"
                >
                  Terms and Conditions
                </button>
              )}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
