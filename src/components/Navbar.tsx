import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  onNavigate: (navId: string) => void;
  onOpenDossier: () => void;
}

/**
 * Floating top Liquid Glass pill navigation bar following the 3-zone Top Bar Contract:
 * [Brand wordmark] — [5 single-line nav links] — [1 primary action]
 */
export function Navbar({ activeSection, onNavigate, onOpenDossier }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (navId: string) => {
    setMobileMenuOpen(false);
    onNavigate(navId);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 pt-3 sm:pt-4">
      <div className="portfolio-container">
        <div className="liquid-glass-pill flex h-14 items-center justify-between gap-4 rounded-full px-5 sm:gap-8 sm:px-6">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-sm font-extrabold tracking-[0.14em] text-[#FAFAFA] whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
          >
            PRATHIK S
          </a>

          {/* Zone 2: 5 concise single-line text links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                activeSection === link.id ||
                (link.id === 'publications' && activeSection === 'publications');
              return (
                <a
                  key={link.id}
                  href={`#${link.id === 'publications' ? 'work' : link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#FAFAFA]'
                      : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-px bg-white transition-[transform,opacity] duration-200 origin-left ${
                      isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action (plus mobile menu toggle on small screens) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenDossier}
              className="hidden sm:inline-flex cursor-pointer items-center justify-center rounded-full bg-[#FAFAFA] px-4 py-1.5 text-xs font-semibold text-[#09090B] whitespace-nowrap shrink-0 transition-colors hover:bg-white"
            >
              Resume
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#FAFAFA] transition-colors hover:bg-white/10 md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Compact Mobile Glass Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="liquid-glass-elevated mt-2 rounded-2xl p-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id === 'publications' ? 'work' : link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className="flex min-h-11 items-center justify-between rounded-xl px-3.5 text-sm font-medium text-[#FAFAFA] transition-colors hover:bg-white/[0.06]"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs text-[#A1A1AA]">↗</span>
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDossier();
                }}
                className="mt-2 flex min-h-11 w-full cursor-pointer items-center justify-center rounded-xl bg-[#FAFAFA] px-4 text-sm font-semibold text-[#09090B] transition-colors hover:bg-white"
              >
                View Interactive Resume
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
