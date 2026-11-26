import { ArrowDownRight, FileText } from 'lucide-react';
import { HERO_DATA } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { HeroArchitectureSchematic } from './SystemDiagrams';

interface HeroProps {
  onExploreWork: () => void;
  onOpenDossier: () => void;
}

export function Hero({ onExploreWork, onOpenDossier }: HeroProps) {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative z-10 mx-auto max-w-6xl px-5 pt-28 pb-16 sm:px-8 sm:pt-36 sm:pb-24"
    >
      {/* Top Status Pill (Liquid Glass, explicitly requested) */}
      <div className="mb-8 flex flex-wrap items-center gap-3">
        <div className="liquid-glass-pill inline-flex max-w-full items-center gap-2 rounded-2xl px-3.5 py-2 sm:rounded-full sm:px-4 sm:py-1.5">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FAFAFA]"
          />
          <span className="font-mono text-[10px] font-medium leading-snug tracking-[0.04em] text-[#E4E4E7] sm:text-[11px] sm:tracking-[0.06em]">
            {HERO_DATA.statusPill}
          </span>
        </div>
      </div>

      {/* Balanced 12-Col Split Hero */}
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-10">
        {/* Left: Typographic Hierarchy & CTAs */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#A1A1AA]">
              {HERO_DATA.name}
            </p>
            <h1
              id="hero-heading"
              className="hero-headline mt-4 text-[clamp(2.35rem,4.6vw,4.15rem)] font-extrabold leading-[1.04] text-[#FAFAFA]"
            >
              {HERO_DATA.headline}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              {HERO_DATA.subHeadline}
            </p>
          </div>

          {/* Primary CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton
              variant="primary"
              onClick={onExploreWork}
              className="min-h-11 px-6 py-3 text-sm"
            >
              <span>Explore Selected Work</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>

            <MagneticButton
              variant="glass"
              onClick={onOpenDossier}
              className="min-h-11 px-6 py-3 text-sm"
            >
              <FileText className="h-4 w-4 text-[#A1A1AA]" aria-hidden="true" />
              <span>View Interactive Resume</span>
            </MagneticButton>
          </div>
        </div>

        {/* Right: Matching-Height Optical Architecture Schematic */}
        <div className="lg:col-span-5">
          <HeroArchitectureSchematic />
        </div>
      </div>

      {/* Full-Width Factual Highlights Strip below the split */}
      <div className="mt-14 border-t border-white/[0.09] pt-8">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-4">
          {HERO_DATA.highlights.map((item) => (
            <div key={item.label} className="space-y-1">
              <dt className="font-mono text-xs text-[#A1A1AA]">{item.label}</dt>
              <dd className="font-mono text-lg font-semibold tabular-nums tracking-tight text-[#FAFAFA] sm:text-xl">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
