/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Check, Clock, Download, ExternalLink, Info } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturesAndShowcaseSection, TrustAndValueSection } from './components/FeaturesAndShowcase';
import { HowItWorksAndAudienceSection } from './components/HowItWorksAndAudience';
import { WhyAndAboutSection } from './components/WhyAndAbout';
import { TractionAndMarketSection } from './components/TractionAndMarket';
import { PricingAndFaqSection } from './components/PricingAndFaq';
import { TeamSection } from './components/TeamSection';
import { FinalCtaAndFooter, type FooterDialogType } from './components/FinalCtaAndFooter';
import { ModalDialog } from './components/ModalDialog';
import { COMPANY_INFO, DOWNLOAD_URL, type PricingTier } from './config/siteConfig';

type ActiveModal =
  | { kind: 'download'; tier?: PricingTier }
  | { kind: FooterDialogType }
  | null;

export default function App() {
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);

  const hasConfiguredApk = Boolean(DOWNLOAD_URL.trim());

  const handleDownloadAction = (tier?: PricingTier) => {
    setActiveModal({ kind: 'download', tier });
  };

  const scrollToFeatures = () => {
    const el = document.getElementById('features');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const getModalTitle = (): string => {
    if (!activeModal) return '';
    switch (activeModal.kind) {
      case 'download':
        return activeModal.tier
          ? `${activeModal.tier.name} Plan — ${activeModal.tier.priceEtb.toLocaleString('en-US')} ${activeModal.tier.billingPeriod}`
          : 'Download SimpleBooks for Android';
      case 'privacy':
        return 'Privacy Policy';
      case 'terms':
        return 'Terms and Conditions';
      case 'contact':
        return 'Contact SimpleBooks';
      case 'social':
        return 'Official Social Channels';
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8FAF9] text-[#182421] flex flex-col">
        <Navbar onDownloadClick={() => handleDownloadAction()} />

        <main className="flex-1">
          <HeroSection
            onDownloadClick={() => handleDownloadAction()}
            onExploreFeatures={scrollToFeatures}
          />
          <TrustAndValueSection />
          <FeaturesAndShowcaseSection />
          <HowItWorksAndAudienceSection />
          <WhyAndAboutSection />
          <TractionAndMarketSection />
          <PricingAndFaqSection onSelectPlan={(tier) => handleDownloadAction(tier)} />
          <TeamSection />
        </main>

        <FinalCtaAndFooter
          onDownloadClick={() => handleDownloadAction()}
          onOpenDialog={(type) => setActiveModal({ kind: type })}
        />

        <ModalDialog
          open={activeModal !== null}
          onClose={() => setActiveModal(null)}
          title={getModalTitle()}
        >
          {activeModal?.kind === 'download' && (
            <div className="space-y-4">
              {activeModal.tier && (
                <div className="rounded-xl border border-[#DCE8E1] bg-[#F7FBF9] p-4">
                  <p className="text-[13px] font-semibold text-[#123D32]">
                    {activeModal.tier.target}
                  </p>
                  <ul className="mt-2.5 space-y-1.5">
                    {activeModal.tier.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2 text-[13px] text-[#3F574E]"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#16A378]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-[12px] text-[#5C6B66]">
                    Online payment checkout is not processed on this website. Start by downloading
                    the SimpleBooks Android app below.
                  </p>
                </div>
              )}

              {hasConfiguredApk ? (
                <>
                  <p className="text-[14px] leading-[1.6] text-[#455650]">
                    The official SimpleBooks Android APK is ready to download.
                  </p>
                  <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setActiveModal(null)}
                      className="rounded-xl border border-[#D4E2DB] px-4 py-2.5 text-[13.5px] font-semibold text-[#123D32] hover:bg-[#F2F7F4]"
                    >
                      Close
                    </button>
                    <a
                      href={DOWNLOAD_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#123D32] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#0C2A22]"
                    >
                      <Download className="h-4 w-4" />
                      <span>Download APK</span>
                      <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                    </a>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-start gap-3 rounded-xl bg-[#EEF9F3] border border-[#D4ECDF] p-4">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#16A378]" aria-hidden="true" />
                    <div className="space-y-1">
                      <p className="text-[14px] font-bold text-[#123D32]">
                        Download link not yet configured
                      </p>
                      <p className="text-[13.5px] leading-[1.6] text-[#3F574E]">
                        The official SimpleBooks Android APK download URL has not been set yet. Once
                        configured, clicking Download SimpleBooks will start the APK download
                        directly.
                      </p>
                    </div>
                  </div>
                  <p className="text-[12.5px] text-[#6B7A74]">
                    To connect your APK, update{' '}
                    <code className="rounded bg-[#F1F5F3] px-1.5 py-0.5 font-mono text-[12px] text-[#123D32]">
                      DOWNLOAD_URL
                    </code>{' '}
                    in{' '}
                    <code className="rounded bg-[#F1F5F3] px-1.5 py-0.5 font-mono text-[12px] text-[#123D32]">
                      src/config/siteConfig.ts
                    </code>
                    .
                  </p>
                  <div className="flex items-center justify-end gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveModal(null);
                        scrollToFeatures();
                      }}
                      className="rounded-xl border border-[#D4E2DB] px-4 py-2.5 text-[13.5px] font-semibold text-[#123D32] hover:bg-[#F2F7F4]"
                    >
                      Explore Features
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveModal(null)}
                      className="rounded-xl bg-[#123D32] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#0C2A22]"
                    >
                      Got It
                    </button>
                  </div>
                </>
              )}
            </div>
          )}

          {activeModal?.kind === 'privacy' && (
            <div className="space-y-3 text-[14px] leading-[1.65] text-[#455650]">
              <p>
                Placeholder for the official SimpleBooks Privacy Policy URL. Update{' '}
                <code className="rounded bg-[#F1F5F3] px-1 py-0.5 font-mono text-[12px] text-[#123D32]">
                  COMPANY_INFO.privacyPolicyUrl
                </code>{' '}
                in{' '}
                <code className="rounded bg-[#F1F5F3] px-1 py-0.5 font-mono text-[12px] text-[#123D32]">
                  src/config/siteConfig.ts
                </code>{' '}
                once finalized.
              </p>
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="rounded-xl bg-[#123D32] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#0C2A22]"
                >
                  Close
                </button>
              </div>
            </div>
          )}

          {activeModal?.kind === 'terms' && (
            <div className="space-y-3 text-[14px] leading-[1.65] text-[#455650]">
              <p>
                Placeholder for the official SimpleBooks Terms and Conditions URL. Update{' '}
                <code className="rounded bg-[#F1F5F3] px-1 py-0.5 font-mono text-[12px] text-[#123D32]">
                  COMPANY_INFO.termsUrl
                </code>{' '}
                in{' '}
                <code className="rounded bg-[#F1F5F3] px-1 py-0.5 font-mono text-[12px] text-[#123D32]">
                  src/config/siteConfig.ts
                </code>{' '}
                once finalized.
              </p>
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="rounded-xl bg-[#123D32] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#0C2A22]"
                >
                  Close
                </button>
              </div>
            </div>
          )}

          {(activeModal?.kind === 'contact' || activeModal?.kind === 'social') && (
            <div className="space-y-4">
              <div className="flex items-start gap-3 rounded-xl bg-[#F4F8F6] border border-[#E2EAE6] p-4">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#123D32]" aria-hidden="true" />
                <div className="space-y-2 text-[13.5px] leading-[1.6] text-[#455650]">
                  <p className="font-semibold text-[#123D32]">
                    {COMPANY_INFO.brandName} · {COMPANY_INFO.location}
                  </p>
                  <div className="space-y-1">
                    {COMPANY_INFO.phone && (
                      <p>
                        Phone:{' '}
                        <a
                          href={`tel:${COMPANY_INFO.phone.replace(/[^+\d]/g, '')}`}
                          className="font-semibold text-[#123D32] underline-offset-2 hover:underline tabular-nums"
                        >
                          {COMPANY_INFO.phone}
                        </a>
                      </p>
                    )}
                    {COMPANY_INFO.email && (
                      <p>
                        Email:{' '}
                        <a
                          href={`mailto:${COMPANY_INFO.email}`}
                          className="font-semibold text-[#123D32] underline-offset-2 hover:underline"
                        >
                          {COMPANY_INFO.email}
                        </a>
                      </p>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {COMPANY_INFO.socials.map(
                      (social) =>
                        social.url && (
                          <a
                            key={social.id}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#C9DBD2] bg-white px-3 py-1.5 text-[12.5px] font-semibold text-[#123D32] hover:bg-[#EEF9F3]"
                          >
                            <span>{social.label}</span>
                            <ExternalLink className="h-3 w-3 opacity-70" />
                          </a>
                        ),
                    )}
                  </div>
                  <p className="text-[12.5px] text-[#5C6B66]">
                    Co-Founders: Yosef Addisu &amp; Yamlak Fekadu
                  </p>
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="rounded-xl bg-[#123D32] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#0C2A22]"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </ModalDialog>
      </div>
    </MotionConfig>
  );
}
