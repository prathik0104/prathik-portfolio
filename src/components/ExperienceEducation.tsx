import { EDUCATION_ITEMS, WORK_EXPERIENCE } from '../data/portfolioData';
import { GlassCard } from './GlassCard';

export function ExperienceEducation() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
        {/* Left Sticky Editorial Column */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="font-mono text-xs tracking-[0.16em] text-[#A1A1AA]">
              02 / TRAJECTORY &amp; CREDENTIALS
            </p>
            <h2
              id="experience-heading"
              className="section-heading mt-3 text-3xl font-bold text-[#FAFAFA] sm:text-4xl"
            >
              Work Experience &amp; Academic Foundation
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
              Operating at the intersection of enterprise AI deployment, automated Business Intelligence pipelines, and direct executive strategic research.
            </p>

            {/* Quick Academic Ledger */}
            <div className="mt-8 border-t border-white/[0.09] pt-6">
              <p className="font-mono text-xs tracking-[0.12em] text-[#A1A1AA]">
                EDUCATION SUMMARY
              </p>
              <div className="mt-4 space-y-5">
                {EDUCATION_ITEMS.map((edu) => (
                  <div
                    key={edu.id}
                    className="border-b border-white/[0.06] pb-4 last:border-b-0 last:pb-0"
                  >
                    <div className="flex items-baseline justify-between gap-2 font-mono text-xs text-[#A1A1AA]">
                      <span className="tabular-nums">{edu.period}</span>
                      <span className="font-semibold tabular-nums text-[#FAFAFA]">
                        {edu.score}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-sm font-semibold text-[#FAFAFA]">
                      {edu.institution}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                      {edu.credential}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Detailed Work Experience Editorial Timeline */}
        <div className="space-y-8 lg:col-span-8">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
            <h3 className="font-mono text-xs tracking-[0.14em] text-[#A1A1AA]">
              WORK EXPERIENCE
            </h3>
            <span className="font-mono text-xs tabular-nums text-[#A1A1AA]">
              01 — 0{WORK_EXPERIENCE.length}
            </span>
          </div>

          {WORK_EXPERIENCE.map((exp, idx) => (
            <GlassCard key={exp.id} className="p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-3 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-start">
                <div>
                  <p className="font-mono text-xs text-[#A1A1AA]">
                    <span className="text-[#FAFAFA]">0{idx + 1} /</span> {exp.organization}
                  </p>
                  <h4 className="mt-2 text-xl font-bold tracking-tight text-[#FAFAFA] sm:text-2xl">
                    {exp.role}
                  </h4>
                </div>

                <div className="flex flex-col text-left font-mono text-xs text-[#A1A1AA] sm:text-right">
                  <span className="font-medium tabular-nums text-[#FAFAFA]">{exp.period}</span>
                  <span className="mt-1">{exp.location}</span>
                </div>
              </div>

              {/* Structured Strategic Pillars (HiLiving Projects) */}
              {exp.pillars && (
                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {exp.pillars.map((pillar, pIdx) => (
                    <div
                      key={pillar.title}
                      className="border-t border-white/[0.07] pt-4"
                    >
                      <p className="font-mono text-[11px] tabular-nums text-[#A1A1AA]">
                        0{pIdx + 1}
                      </p>
                      <h5 className="mt-1.5 text-sm font-semibold text-[#FAFAFA]">
                        {pillar.title}
                      </h5>
                      <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                        {pillar.detail}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Concise Editorial Bullet Points (Victopia Labs) */}
              {exp.bullets && (
                <ul className="mt-6 space-y-3.5">
                  {exp.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#A1A1AA]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#FAFAFA]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
