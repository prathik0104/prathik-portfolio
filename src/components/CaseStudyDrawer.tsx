import { useEffect } from 'react';
import { Check, Copy, ExternalLink, Github, X } from 'lucide-react';
import type { WorkItem } from '../data/portfolioData';
import { SystemDiagram } from './SystemDiagrams';

interface CaseStudyDrawerProps {
  item: WorkItem | null;
  copiedCitation: boolean;
  onCopyCitation: (citation: string) => void;
  onClose: () => void;
}

export function CaseStudyDrawer({
  item,
  copiedCitation,
  onCopyCitation,
  onClose,
}: CaseStudyDrawerProps) {
  useEffect(() => {
    if (!item) return;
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
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="liquid-glass-elevated flex max-h-[88vh] w-full max-w-3xl 2xl:max-w-4xl flex-col overflow-hidden rounded-3xl"
      >
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.1] px-5 py-4 sm:px-8 sm:py-5">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#A1A1AA]">
            <span className="text-[#FAFAFA]">{item.indexLabel}</span>
            <span>{item.category === 'project' ? 'Project Case Study' : 'Peer-Reviewed Publication'}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{item.year}</span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {item.githubUrl && (
              <a
                href={item.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`Open ${item.title} on GitHub`}
                className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#FAFAFA] px-4 py-2 text-xs font-semibold text-[#09090B] whitespace-nowrap shrink-0 transition-colors hover:bg-white"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View on GitHub</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study drawer"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 text-[#FAFAFA] transition-colors hover:bg-white hover:text-[#09090B]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Drawer Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-8 sm:py-8">
          {item.badgeText && (
            <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#FAFAFA]">
              {item.badgeText}
            </p>
          )}

          <h2
            id="case-study-title"
            className="section-heading mt-2 text-2xl font-bold leading-tight text-[#FAFAFA] sm:text-3xl"
          >
            {item.title}
          </h2>
          <p className="mt-2 font-mono text-xs text-[#A1A1AA]">{item.venueOrContext}</p>

          {/* Expanded Monochrome Architecture Diagram */}
          <div className="mt-6">
            <SystemDiagram type={item.diagramType} expanded />
          </div>

          {/* Executive Summary */}
          <div className="mt-8 border-t border-white/[0.08] pt-6">
            <h3 className="font-mono text-xs tracking-[0.14em] text-[#A1A1AA]">
              OVERVIEW
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#E4E4E7] sm:text-base">
              {item.summary}
            </p>
          </div>

          {/* Architecture & Methodology */}
          <div className="mt-8 border-t border-white/[0.08] pt-6">
            <h3 className="font-mono text-xs tracking-[0.14em] text-[#A1A1AA]">
              ARCHITECTURE &amp; METHODOLOGY
            </h3>
            <ol className="mt-4 space-y-3.5">
              {item.architectureNotes.map((note, idx) => (
                <li
                  key={note}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#A1A1AA]"
                >
                  <span className="font-mono text-xs tabular-nums text-[#FAFAFA]">
                    0{idx + 1}.
                  </span>
                  <span>{note}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Key Outcomes */}
          <div className="mt-8 border-t border-white/[0.08] pt-6">
            <h3 className="font-mono text-xs tracking-[0.14em] text-[#A1A1AA]">
              KEY OUTCOMES
            </h3>
            <ul className="mt-4 space-y-3">
              {item.keyOutcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#E4E4E7]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FAFAFA]"
                  />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technical Stack */}
          <div className="mt-8 border-t border-white/[0.08] pt-6">
            <h3 className="font-mono text-xs tracking-[0.14em] text-[#A1A1AA]">
              TECHNICAL STACK
            </h3>
            <p className="mt-3 font-mono text-xs leading-relaxed text-[#FAFAFA]">
              {item.techStack.join('  ·  ')}
            </p>
          </div>

          {/* Citation Copy Box for Publications */}
          {item.citation && (
            <div className="mt-8 rounded-2xl border border-white/[0.1] bg-white/[0.03] p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] tracking-[0.12em] text-[#A1A1AA]">
                  BIBLIOGRAPHIC CITATION
                </span>
                <button
                  type="button"
                  onClick={() => onCopyCitation(item.citation!)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] text-[#FAFAFA] transition-colors hover:bg-white hover:text-[#09090B]"
                >
                  {copiedCitation ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Citation</span>
                    </>
                  )}
                </button>
              </div>
              <p className="mt-3 font-mono text-xs leading-relaxed text-[#D4D4D8]">
                {item.citation}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
