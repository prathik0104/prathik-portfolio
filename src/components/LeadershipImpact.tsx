import { LEADERSHIP_ROLES, VOLUNTEERING_ROLES } from '../data/portfolioData';
import { GlassCard } from './GlassCard';

export function LeadershipImpact() {
  return (
    <section
      id="leadership"
      aria-labelledby="leadership-heading"
      className="portfolio-container relative z-10 scroll-mt-24 py-20 sm:py-28"
    >
      <div className="mb-12 border-b border-white/[0.08] pb-8">
        <p className="font-mono text-xs tracking-[0.16em] text-[#A1A1AA]">
          04 / LEADERSHIP &amp; COMMUNITY IMPACT
        </p>
        <h2
          id="leadership-heading"
          className="section-heading mt-3 text-3xl font-bold text-[#FAFAFA] sm:text-4xl"
        >
          Institutional Leadership &amp; Social Responsibility
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
          Leading technical chapters, national symposia, and community education initiatives across SRMIST and Chennai.
        </p>
      </div>

      {/* Compact Bento Architecture */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Leadership Experience Bento Panel */}
        <GlassCard className="p-6 sm:p-8 lg:col-span-7 2xl:col-span-6">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
            <h3 className="font-mono text-xs tracking-[0.14em] text-[#FAFAFA]">
              LEADERSHIP EXPERIENCE
            </h3>
            <span className="font-mono text-xs tabular-nums text-[#A1A1AA]">
              05 ROLES
            </span>
          </div>

          <ol className="mt-5 divide-y divide-white/[0.07]">
            {LEADERSHIP_ROLES.map((item, idx) => (
              <li key={item.id} className="py-4 first:pt-1 last:pb-0">
                <div className="flex flex-col justify-between gap-1.5 sm:flex-row sm:items-baseline">
                  <h4 className="text-base font-semibold text-[#FAFAFA]">
                    <span className="mr-2 font-mono text-xs text-[#A1A1AA]">
                      0{idx + 1} /
                    </span>
                    {item.role}
                  </h4>
                  <span className="font-mono text-xs tabular-nums text-[#A1A1AA]">
                    {item.period}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-[#D4D4D8]">
                  {item.organization}
                </p>
                {item.impact && (
                  <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {item.impact}
                  </p>
                )}
              </li>
            ))}
          </ol>
        </GlassCard>

        {/* Volunteering & Social Impact Column */}
        <div className="flex flex-col gap-6 lg:col-span-5 2xl:col-span-6">
          {VOLUNTEERING_ROLES.map((item, idx) => (
            <GlassCard key={item.id} className="flex-1 p-6 sm:p-7">
              <div className="flex items-baseline justify-between gap-3 border-b border-white/[0.08] pb-4">
                <span className="font-mono text-xs tracking-[0.12em] text-[#A1A1AA]">
                  VOLUNTEERING · 0{idx + 1}
                </span>
                <span className="font-mono text-xs tabular-nums text-[#FAFAFA]">
                  {item.period}
                </span>
              </div>

              <h3 className="mt-4 text-lg font-bold leading-snug tracking-tight text-[#FAFAFA]">
                {item.organization}
              </h3>
              <p className="mt-1 font-mono text-xs text-[#D4D4D8]">
                {item.role}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                {item.details}
              </p>

              {item.committees && (
                <div className="mt-5 border-t border-white/[0.07] pt-4">
                  <p className="font-mono text-[11px] text-[#A1A1AA]">
                    ACTIVE COMMITTEES
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {item.committees.map((committee) => (
                      <li key={committee.name} className="text-xs leading-relaxed text-[#A1A1AA]">
                        <span className="font-medium text-[#FAFAFA]">{committee.name}:</span>{' '}
                        {committee.detail}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
