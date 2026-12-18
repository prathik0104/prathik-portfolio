import { Check, Copy, ExternalLink } from 'lucide-react';
import { CONTACT_CHANNELS } from '../data/portfolioData';

interface FooterContactProps {
  copiedId: string | null;
  onCopy: (id: string, label: string, value: string) => void;
}

export function FooterContact({ copiedId, onCopy }: FooterContactProps) {
  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="portfolio-container relative z-10 scroll-mt-24 pt-20 pb-16 sm:pt-28 sm:pb-20"
    >
      <div className="liquid-glass glass-spotlight rounded-3xl p-6 sm:p-10 lg:p-12 2xl:p-14">
        <div className="max-w-3xl">
          <p className="font-mono text-xs tracking-[0.16em] text-[#A1A1AA]">
            05 / DIRECT CONTACT
          </p>
          <h2
            id="contact-heading"
            className="hero-headline mt-4 text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.04] text-[#FAFAFA]"
          >
            Let&apos;s build something intelligent.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            Open to AI Engineering, Business Intelligence, Data Analytics, and Founder&apos;s Office roles. Click any contact pill below to copy directly to your clipboard.
          </p>
        </div>

        {/* Interactive Liquid Glass Contact Pills */}
        <div className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 2xl:grid-cols-[1.1fr_0.9fr_1.45fr_0.85fr]">
          {CONTACT_CHANNELS.map((channel) => {
            const isCopied = copiedId === channel.id;
            return (
              <div
                key={channel.id}
                className="liquid-glass-pill flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 transition-colors hover:border-white/25"
              >
                <button
                  type="button"
                  onClick={() => onCopy(channel.id, channel.label, channel.value)}
                  aria-label={`Copy ${channel.label}: ${channel.value}`}
                  className="flex min-w-0 flex-1 cursor-pointer items-center justify-between gap-3 text-left"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] tracking-wider text-[#A1A1AA]">
                      {channel.label.toUpperCase()}
                    </p>
                    <p className="mt-0.5 truncate font-mono text-xs font-medium text-[#FAFAFA] sm:text-sm">
                      {channel.displayValue}
                    </p>
                  </div>

                  <span
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isCopied
                        ? 'border-white/40 bg-[#FAFAFA] text-[#09090B]'
                        : 'border-white/10 text-[#A1A1AA] hover:border-white/25 hover:text-[#FAFAFA]'
                    }`}
                  >
                    {isCopied ? (
                      <Check className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                </button>

                {channel.id === 'linkedin' && channel.href && (
                  <a
                    href={channel.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label="Open Prathik S LinkedIn profile in a new tab"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#A1A1AA] transition-colors hover:border-white/30 hover:bg-white/[0.08] hover:text-[#FAFAFA]"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            );
          })}
        </div>

        {/* Quiet Editorial Footer Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/[0.08] pt-6 text-xs text-[#A1A1AA] sm:flex-row sm:items-center">
          <p className="font-mono">© 2026 PRATHIK S. All rights reserved.</p>
          <p className="font-mono">B.Tech CSE (AI &amp; ML) · Chennai, India</p>
        </div>
      </div>
    </footer>
  );
}
