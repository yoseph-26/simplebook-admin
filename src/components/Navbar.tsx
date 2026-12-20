import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { DOWNLOAD_URL, NAV_LINKS } from '../config/siteConfig';
import { Logo } from './Logo';

interface NavbarProps {
  onDownloadClick: () => void;
}

export function Navbar({ onDownloadClick }: NavbarProps) {
  const hasDownloadUrl = Boolean(DOWNLOAD_URL.trim());
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F8FAF9]/92 backdrop-blur-md border-b border-[#E2EAE6]'
          : 'bg-[#F8FAF9]/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark & wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="inline-flex items-center whitespace-nowrap shrink-0 rounded-lg focus-visible:outline-offset-4"
          aria-label="SimpleBooks home"
        >
          <Logo />
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="relative py-1 text-[14px] font-medium text-[#3D4F49] whitespace-nowrap shrink-0 transition-colors hover:text-[#123D32] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:scale-x-0 after:bg-[#16A378] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile trigger */}
        <div className="flex items-center gap-3 shrink-0">
          {hasDownloadUrl ? (
            <a
              href={DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#123D32] px-5 py-2.5 text-[13px] font-semibold text-white whitespace-nowrap shrink-0 shadow-sm transition-all duration-150 hover:bg-[#0C2A22] active:scale-[0.98]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download App</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={onDownloadClick}
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#123D32] px-5 py-2.5 text-[13px] font-semibold text-white whitespace-nowrap shrink-0 shadow-sm transition-all duration-150 hover:bg-[#0C2A22] active:scale-[0.98]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download App</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DCE6E1] bg-white text-[#123D32] transition-colors hover:bg-[#EEF9F3] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Animated mobile navigation drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-[#E2EAE6] bg-white md:hidden"
          >
            <nav aria-label="Mobile navigation" className="mx-auto max-w-[1200px] px-5 py-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="flex min-h-[44px] items-center rounded-xl px-3.5 text-[15px] font-semibold text-[#182421] transition-colors hover:bg-[#EEF9F3] hover:text-[#123D32]"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 mt-2 border-t border-[#EBF0ED]">
                {hasDownloadUrl ? (
                  <a
                    href={DOWNLOAD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex w-full min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#123D32] px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#0C2A22]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download SimpleBooks</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onDownloadClick();
                    }}
                    className="flex w-full min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#123D32] px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#0C2A22]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download SimpleBooks</span>
                  </button>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
