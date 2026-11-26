import { ArrowUpRight } from 'lucide-react';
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
      className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28"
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
            Applied agentic AI engineering, multi-model forecasting architectures, and published academic research. Select any card to inspect the full architectural dossier.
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
                  0{tab.count}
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
        {visibleItems.map((item) => {
          const spanClass =
            activeFilter !== 'all'
              ? 'lg:col-span-6'
              : item.gridSpan === 'wide'
                ? 'lg:col-span-7'
                : 'lg:col-span-5';

          return (
            <GlassCard
              key={item.id}
              className={`${spanClass} group flex flex-col transition-transform duration-200 hover:-translate-y-0.5`}
            >
              <button
                type="button"
                onClick={() => onSelectWork(item)}
                aria-label={`Inspect ${item.category === 'project' ? 'project' : 'publication'}: ${item.title}`}
                className="flex h-full w-full cursor-pointer flex-col justify-between p-6 text-left sm:p-7"
              >
                <div>
                  {/* Quiet 1-line unboxed metadata header */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#A1A1AA]">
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
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-[#A1A1AA] transition-all duration-150 group-hover:border-white/30 group-hover:bg-white group-hover:text-[#09090B]"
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
                </div>

                {/* Unboxed Monospace Stack Footer */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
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
                  <span className="font-mono text-xs text-[#A1A1AA] transition-colors group-hover:text-[#FAFAFA]">
                    Open Case Study →
                  </span>
                </div>
              </button>
            </GlassCard>
          );
        })}
      </div>
    </section>
  );
}
