import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { WORK_ITEMS, type WorkItem } from '../data/portfolioData';
import { filterWorkItems, getWorkCounts, type WorkFilter } from '../utils/portfolioLogic';
import { GlassCard } from './GlassCard';
import { SystemDiagram } from './SystemDiagrams';

interface BentoWorkSectionProps {
  activeFilter: WorkFilter;
  onFilterChange: (filter: WorkFilter) => void;
  onSelectWork: (item: WorkItem) => void;
}

export function BentoWorkSection({
  activeFilter,
  onFilterChange,
  onSelectWork,
}: BentoWorkSectionProps) {
  const counts = getWorkCounts(WORK_ITEMS);
  const visibleItems = filterWorkItems(WORK_ITEMS, activeFilter);

  const filterTabs: { id: WorkFilter; label: string; count: number }[] = [
    { id: 'all', label: 'All Selected', count: counts.all },
    { id: 'project', label: 'Projects', count: counts.project },
    { id: 'publication', label: 'Publications', count: counts.publication },
  ];

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="portfolio-container relative z-10 scroll-mt-24 py-20 sm:py-28"
    >
      {/* Anchor target for Publications nav link */}
      <div id="publications" className="sr-only" aria-hidden="true" />

      {/* Section Header & Interactive Filter Controls */}
      <div className="mb-12 flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-[0.16em] text-[#A1A1AA]">
            01 / SELECTED SYSTEMS &amp; RESEARCH
          </p>
          <h2
            id="work-heading"
            className="section-heading mt-3 text-3xl font-bold text-[#FAFAFA] sm:text-4xl"
          >
            Featured Projects &amp; Peer-Reviewed Publications
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            Production AI auditing platforms, real estate Marketing ROI apps, serverless AP spend governance ERPs, Power BI people analytics, and peer-reviewed research. Select any card to inspect the full case study or open its repository.
          </p>
        </div>

        {/* Segmented Filter Control (Functional Interactive Buttons) */}
        <div
          role="tablist"
          aria-label="Filter projects and publications"
          className="liquid-glass-pill inline-flex self-start rounded-full p-1 md:self-auto"
        >
          {filterTabs.map((tab) => {
            const active = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onFilterChange(tab.id)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-[#FAFAFA] text-[#09090B] font-semibold'
                    : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
                }`}
              >
                {tab.label}{' '}
                <span className="ml-1 font-mono text-[11px] tabular-nums opacity-75">
                  {String(tab.count).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Asymmetric Liquid Glass Bento Grid */}
      <div
        data-testid="bento-work-grid"
        className="grid grid-cols-1 gap-6 lg:grid-cols-12"
      >
        {visibleItems.map((item, idx) => {
          const isTrailingOddFilteredCard =
            activeFilter !== 'all' &&
            visibleItems.length % 2 === 1 &&
            idx === visibleItems.length - 1;

          // On 2xl+ big screens: All (7) = 6+6, 4+4+4, 6+6; Projects (5) = 6+6, 4+4+4; Publications (2) = 6+6.
          const wideScreenSpan =
            activeFilter === 'publication'
              ? '2xl:col-span-6'
              : idx === 0 || idx === 1 || idx >= 5
                ? '2xl:col-span-6'
                : '2xl:col-span-4';

          const spanClass =
            activeFilter !== 'all'
              ? isTrailingOddFilteredCard
                ? `lg:col-span-12 ${wideScreenSpan}`
                : `lg:col-span-6 ${wideScreenSpan}`
              : item.gridSpan === 'full'
                ? `lg:col-span-12 ${wideScreenSpan}`
                : item.gridSpan === 'wide'
                  ? `lg:col-span-7 ${wideScreenSpan}`
                  : `lg:col-span-5 ${wideScreenSpan}`;

          return (
            <GlassCard
              key={item.id}
              className={`${spanClass} group flex flex-col transition-transform duration-200 hover:-translate-y-0.5`}
            >
              <article className="flex h-full flex-col justify-between p-6 sm:p-7">
                {/* Clickable Main Card Body -> Opens Case Study Modal */}
                <button
                  type="button"
                  onClick={() => onSelectWork(item)}
                  aria-label={`Inspect ${item.category === 'project' ? 'project' : 'publication'}: ${item.title}`}
                  className="w-full cursor-pointer text-left"
                >
                  {/* Quiet 1-line unboxed metadata header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-1 font-mono text-xs text-[#A1A1AA]">
                      <span className="text-[#FAFAFA]">{item.indexLabel}</span>
                      <span>
                        {item.category === 'project' ? 'Project' : 'Publication'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.year}</span>
                      {item.badgeText && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold tracking-wider text-[#FAFAFA]">
                            {item.badgeText}
                          </span>
                        </>
                      )}
                    </div>

                    <span
                      aria-hidden="true"
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#A1A1AA] transition-all duration-150 group-hover:border-white/30 group-hover:bg-white group-hover:text-[#09090B]"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  {/* Minimalist Monochrome SVG Node/Architecture Diagram */}
                  <div className="mt-5">
                    <SystemDiagram type={item.diagramType} />
                  </div>

                  {/* Title & Venue/Subtitle */}
                  <h3 className="mt-6 text-xl font-bold leading-snug tracking-tight text-[#FAFAFA] sm:text-[1.35rem]">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-mono text-xs text-[#A1A1AA]">
                    {item.venueOrContext}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                    {item.summary}
                  </p>
                </button>

                {/* Footer: Tech Stack + GitHub Link + Case Study Action */}
                <div className="mt-6 flex flex-col gap-4 border-t border-white/[0.08] pt-4">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-[#D4D4D8]">
                    {item.techStack.map((tech, idx) => (
                      <span key={tech} className="inline-flex items-center gap-2">
                        <span>{tech}</span>
                        {idx < item.techStack.length - 1 && (
                          <span aria-hidden="true" className="text-[#71717A]">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    {item.githubUrl ? (
                      <a
                        href={item.githubUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={`View GitHub repository for ${item.title}`}
                        className="inline-flex min-h-9 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs font-medium text-[#FAFAFA] whitespace-nowrap shrink-0 transition-colors hover:border-white/35 hover:bg-white hover:text-[#09090B]"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub Repo</span>
                        <ExternalLink className="h-3 w-3 opacity-75" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="font-mono text-[11px] text-[#A1A1AA]">
                        {item.category === 'publication'
                          ? 'Academic Publication'
                          : item.diagramType === 'hr-people-analytics'
                            ? 'Enterprise BI'
                            : 'Applied AI System'}
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => onSelectWork(item)}
                      className="cursor-pointer font-mono text-xs text-[#A1A1AA] whitespace-nowrap shrink-0 transition-colors hover:text-[#FAFAFA]"
                    >
                      Open Case Study →
                    </button>
                  </div>
                </div>
              </article>
            </GlassCard>
          );
        })}
      </div>
    </section>
  );
}
