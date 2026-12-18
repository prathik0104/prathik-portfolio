import { useEffect, useState } from 'react';
import { Check, Copy, Download, ExternalLink, Loader2, X } from 'lucide-react';
import {
  CONTACT_CHANNELS,
  EDUCATION_ITEMS,
  HERO_DATA,
  RESUME_FILE,
  SKILL_MODULES,
  WORK_EXPERIENCE,
} from '../data/portfolioData';
import { isValidPdfBytes } from '../utils/portfolioLogic';

interface DossierModalProps {
  open: boolean;
  copiedId: string | null;
  onCopy: (id: string, label: string, value: string) => void;
  onNotify?: (message: string) => void;
  onClose: () => void;
}

export function DossierModal({
  open,
  copiedId,
  onCopy,
  onNotify,
  onClose,
}: DossierModalProps) {
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleDownloadResume = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      const response = await fetch(RESUME_FILE.url, {
        credentials: 'include',
        cache: 'no-store',
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const buffer = await response.arrayBuffer();
      const bytes = new Uint8Array(buffer);
      if (!isValidPdfBytes(bytes)) {
        throw new Error('Invalid PDF payload');
      }

      const blob = new Blob([bytes], { type: 'application/pdf' });
      const blobUrl = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = blobUrl;
      anchor.download = RESUME_FILE.downloadName;
      anchor.rel = 'noopener';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);

      window.setTimeout(() => {
        URL.revokeObjectURL(blobUrl);
      }, 15000);

      onNotify?.(`Resume downloaded — ${RESUME_FILE.downloadName}`);
    } catch {
      onNotify?.('Unable to download resume PDF. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-modal-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="liquid-glass-elevated flex max-h-[88vh] w-full max-w-3xl 2xl:max-w-4xl flex-col overflow-hidden rounded-3xl"
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.1] px-5 py-4 sm:px-8 sm:py-5">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-[#A1A1AA]">
              INTERACTIVE RESUME · EXECUTIVE SUMMARY
            </p>
            <h2
              id="dossier-modal-title"
              className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#FAFAFA]"
            >
              {HERO_DATA.name}
            </h2>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleDownloadResume}
              disabled={downloading}
              aria-label="Download Prathik S Resume PDF"
              className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full bg-[#FAFAFA] px-4 py-2 text-xs font-semibold text-[#09090B] whitespace-nowrap shrink-0 transition-colors hover:bg-white disabled:cursor-wait disabled:opacity-75"
            >
              {downloading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{downloading ? 'Downloading...' : 'Download Resume'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close interactive resume"
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 text-[#FAFAFA] transition-colors hover:bg-white hover:text-[#09090B]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 space-y-7 overflow-y-auto px-5 py-5 sm:px-8 sm:py-7">
          {/* Career Objective / Profile Overview */}
          <div>
            <h3 className="font-mono text-xs tracking-[0.14em] text-[#A1A1AA]">
              CAREER OBJECTIVE
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#E4E4E7] sm:text-base">
              {HERO_DATA.careerObjective}
            </p>
          </div>

          {/* Education */}
          <div className="border-t border-white/[0.08] pt-6">
            <h3 className="font-mono text-xs tracking-[0.14em] text-[#A1A1AA]">
              EDUCATION
            </h3>
            <div className="mt-3.5 space-y-4">
              {EDUCATION_ITEMS.map((edu) => (
                <div
                  key={edu.id}
                  className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#FAFAFA]">{edu.institution}</p>
                    <p className="text-xs text-[#A1A1AA]">{edu.credential}</p>
                  </div>
                  <div className="font-mono text-xs tabular-nums text-[#A1A1AA] sm:text-right">
                    <span className="font-semibold text-[#FAFAFA]">{edu.score}</span>
                    <span className="mx-1.5">·</span>
                    <span>{edu.period}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience Snapshot */}
          <div className="border-t border-white/[0.08] pt-6">
            <h3 className="font-mono text-xs tracking-[0.14em] text-[#A1A1AA]">
              EXPERIENCE SNAPSHOT
            </h3>
            <div className="mt-3.5 space-y-4">
              {WORK_EXPERIENCE.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <p className="text-sm font-semibold text-[#FAFAFA]">
                      {exp.role}{' '}
                      <span className="font-normal text-[#A1A1AA]">| {exp.organization}</span>
                    </p>
                    <span className="font-mono text-xs tabular-nums text-[#A1A1AA]">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                    {exp.pillars
                      ? exp.pillars.map((p) => p.title).join(' · ')
                      : exp.bullets?.[0]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Core Capabilities */}
          <div className="border-t border-white/[0.08] pt-6">
            <h3 className="font-mono text-xs tracking-[0.14em] text-[#A1A1AA]">
              CORE CAPABILITIES
            </h3>
            <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SKILL_MODULES.map((mod) => (
                <div key={mod.id}>
                  <p className="text-xs font-semibold text-[#FAFAFA]">{mod.category}</p>
                  <p className="mt-1 font-mono text-[11px] leading-relaxed text-[#A1A1AA]">
                    {mod.skills.map((s) => s.name).join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* One-Click Contact Copy */}
          <div className="border-t border-white/[0.08] pt-6">
            <h3 className="font-mono text-xs tracking-[0.14em] text-[#A1A1AA]">
              ONE-CLICK CONTACT
            </h3>
            <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {CONTACT_CHANNELS.map((channel) => {
                const isCopied = copiedId === `dossier-${channel.id}`;
                return (
                  <div
                    key={channel.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.1] bg-white/[0.03] px-3.5 py-2.5"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        onCopy(`dossier-${channel.id}`, channel.label, channel.value)
                      }
                      aria-label={`Copy ${channel.label} from dossier`}
                      className="flex min-w-0 flex-1 cursor-pointer items-center justify-between gap-2 text-left"
                    >
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] text-[#A1A1AA]">
                          {channel.label.toUpperCase()}
                        </p>
                        <p className="truncate font-mono text-xs text-[#FAFAFA]">
                          {channel.displayValue}
                        </p>
                      </div>
                      <span className="shrink-0 text-[#A1A1AA]">
                        {isCopied ? (
                          <Check className="h-3.5 w-3.5 text-[#FAFAFA]" aria-hidden="true" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </span>
                    </button>

                    {channel.id === 'linkedin' && channel.href && (
                      <a
                        href={channel.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label="Open LinkedIn in new tab"
                        className="shrink-0 pl-1 text-[#A1A1AA] hover:text-[#FAFAFA]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
