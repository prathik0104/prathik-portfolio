import { SKILL_MODULES } from '../data/portfolioData';
import { GlassCard } from './GlassCard';

export function TechnicalArsenal() {
  return (
    <section
      id="arsenal"
      aria-labelledby="arsenal-heading"
      className="portfolio-container relative z-10 scroll-mt-24 py-20 sm:py-28"
    >
      <div className="mb-12 border-b border-white/[0.08] pb-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-[0.16em] text-[#A1A1AA]">
            03 / TECHNICAL ARSENAL
          </p>
          <h2
            id="arsenal-heading"
            className="section-heading mt-3 text-3xl font-bold text-[#FAFAFA] sm:text-4xl"
          >
            Technical Skills &amp; Core Capabilities
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            Core programming languages, analytics &amp; spend governance capabilities, AI/ML frameworks, and full-stack tools &amp; platforms.
          </p>
        </div>
      </div>

      {/* 4 Tactile Liquid Glass Modules */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 2xl:grid-cols-4">
        {SKILL_MODULES.map((module) => (
          <GlassCard key={module.id} className="p-6 sm:p-7">
            <div className="flex items-baseline justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div>
                <span className="font-mono text-xs text-[#A1A1AA]">{module.indexLabel}</span>
                <h3 className="mt-1 text-lg font-bold tracking-tight text-[#FAFAFA]">
                  {module.category}
                </h3>
              </div>
              <span className="font-mono text-xs tabular-nums text-[#A1A1AA]">
                {String(module.skills.length).padStart(2, '0')} skills
              </span>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-[#A1A1AA]">
              {module.description}
            </p>

            {/* Clean Monochrome Skill Matrix */}
            <ul className="mt-5 flex flex-wrap gap-2">
              {module.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="max-w-full rounded-lg border border-white/[0.1] bg-white/[0.03] px-3.5 py-2 font-mono text-xs break-words text-[#E4E4E7] transition-colors duration-150 hover:border-white/25 hover:bg-white/[0.07] hover:text-[#FAFAFA]"
                >
                  {skill.name}
                </li>
              ))}
            </ul>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
