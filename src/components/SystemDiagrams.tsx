import { useState } from 'react';
import type { DiagramType } from '../data/portfolioData';

interface SystemDiagramProps {
  type: DiagramType;
  expanded?: boolean;
}

/**
 * Interactive minimalist monochrome SVG node/architecture diagrams.
 * Zero stock imagery—every project and publication renders a custom technical schematic.
 */
export function SystemDiagram({ type, expanded = false }: SystemDiagramProps) {
  const heightClass = expanded ? 'h-56 sm:h-64' : 'h-44 sm:h-48';

  if (type === 'legal-agentic-rag') {
    return (
      <div
        className={`relative w-full ${heightClass} overflow-hidden rounded-xl border border-white/[0.07] bg-[#0B0B0E]/80`}
      >
        <svg
          viewBox="0 0 520 190"
          className="h-full w-full"
          role="img"
          aria-label="Architecture diagram of the Agentic AI Framework for Legal Assistance showing multilingual query intake, agent orchestrator, RAG vector index, and automated drafting output"
        >
          <defs>
            <pattern id="grid-legal" width="20" height="20" patternUnits="userSpaceOnUse">
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="rgba(255,255,255,0.035)"
                strokeWidth="0.75"
              />
            </pattern>
            <linearGradient id="stroke-silver" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.34)" />
              <stop offset="50%" stopColor="rgba(255,255,255,0.78)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.38)" />
            </linearGradient>
          </defs>

          <rect width="520" height="190" fill="url(#grid-legal)" />

          {/* Connecting vectors */}
          <path
            d="M 118 95 C 148 95, 152 95, 184 95"
            fill="none"
            stroke="url(#stroke-silver)"
            strokeWidth="1.25"
          />
          <path
            d="M 294 78 C 328 78, 332 48, 372 48"
            fill="none"
            stroke="rgba(255,255,255,0.34)"
            strokeWidth="1.15"
            strokeDasharray="3 3"
          />
          <path
            d="M 294 95 L 372 95"
            fill="none"
            stroke="url(#stroke-silver)"
            strokeWidth="1.25"
          />
          <path
            d="M 294 112 C 328 112, 332 142, 372 142"
            fill="none"
            stroke="rgba(255,255,255,0.34)"
            strokeWidth="1.15"
            strokeDasharray="3 3"
          />

          {/* Input Node */}
          <g transform="translate(22, 65)">
            <rect
              width="96"
              height="60"
              rx="10"
              fill="rgba(24,24,27,0.88)"
              stroke="rgba(255,255,255,0.18)"
            />
            <text x="12" y="24" fill="#A1A1AA" fontSize="8.5" fontFamily="JetBrains Mono">
              INPUT
            </text>
            <text x="12" y="42" fill="#FAFAFA" fontSize="10.5" fontFamily="Plus Jakarta Sans" fontWeight="600">
              Multi-Lang
            </text>
            <text x="12" y="53" fill="#8E8E98" fontSize="8.5" fontFamily="JetBrains Mono">
              NLP Intake
            </text>
          </g>

          {/* Orchestrator Core */}
          <g transform="translate(184, 48)">
            <rect
              width="110"
              height="94"
              rx="12"
              fill="rgba(39,39,42,0.55)"
              stroke="rgba(255,255,255,0.36)"
              strokeWidth="1.2"
            />
            <rect
              x="8"
              y="8"
              width="94"
              height="78"
              rx="8"
              fill="rgba(18,18,21,0.72)"
              stroke="rgba(255,255,255,0.1)"
            />
            <circle cx="90" cy="20" r="3" fill="#FAFAFA" fillOpacity="0.8" />
            <text x="16" y="25" fill="#A1A1AA" fontSize="8.5" fontFamily="JetBrains Mono">
              AGENT CORE
            </text>
            <text x="16" y="46" fill="#FAFAFA" fontSize="11.5" fontFamily="Plus Jakarta Sans" fontWeight="700">
              LLM + RAG
            </text>
            <text x="16" y="61" fill="#A1A1AA" fontSize="8.5" fontFamily="JetBrains Mono">
              Statute Index
            </text>
            <text x="16" y="74" fill="#8E8E98" fontSize="8" fontFamily="JetBrains Mono">
              Grounded Loop
            </text>
          </g>

          {/* Output Nodes */}
          <g transform="translate(372, 26)">
            <rect
              width="126"
              height="40"
              rx="8"
              fill="rgba(24,24,27,0.88)"
              stroke="rgba(255,255,255,0.16)"
            />
            <text x="12" y="18" fill="#FAFAFA" fontSize="9.5" fontFamily="Plus Jakarta Sans" fontWeight="600">
              Judicial Navigation
            </text>
            <text x="12" y="31" fill="#8E8E98" fontSize="8" fontFamily="JetBrains Mono">
              Procedural Steps
            </text>
          </g>

          <g transform="translate(372, 75)">
            <rect
              width="126"
              height="40"
              rx="8"
              fill="rgba(39,39,42,0.72)"
              stroke="rgba(255,255,255,0.28)"
            />
            <text x="12" y="18" fill="#FAFAFA" fontSize="9.5" fontFamily="Plus Jakarta Sans" fontWeight="600">
              Legal Guidance
            </text>
            <text x="12" y="31" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
              Cited RAG Synthesis
            </text>
          </g>

          <g transform="translate(372, 124)">
            <rect
              width="126"
              height="40"
              rx="8"
              fill="rgba(24,24,27,0.88)"
              stroke="rgba(255,255,255,0.16)"
            />
            <text x="12" y="18" fill="#FAFAFA" fontSize="9.5" fontFamily="Plus Jakarta Sans" fontWeight="600">
              Auto Document Draft
            </text>
            <text x="12" y="31" fill="#8E8E98" fontSize="8" fontFamily="JetBrains Mono">
              Structured Output
            </text>
          </g>

          {/* Flow dots */}
          <circle cx="152" cy="95" r="2.6" fill="#FAFAFA" />
          <circle cx="332" cy="95" r="2.6" fill="#FAFAFA" />
        </svg>
      </div>
    );
  }

  if (type === 'movie-revenue-ensemble') {
    return (
      <div
        className={`relative w-full ${heightClass} overflow-hidden rounded-xl border border-white/[0.07] bg-[#0B0B0E]/80`}
      >
        <svg
          viewBox="0 0 420 190"
          className="h-full w-full"
          role="img"
          aria-label="Architecture diagram of Ensemble Regression and Deep Learning pipeline for Movie Revenue Estimation using TMDB API features"
        >
          <defs>
            <pattern id="grid-movie" width="20" height="20" patternUnits="userSpaceOnUse">
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="rgba(255,255,255,0.035)"
                strokeWidth="0.75"
              />
            </pattern>
          </defs>

          <rect width="420" height="190" fill="url(#grid-movie)" />

          {/* TMDB Feature Input */}
          <g transform="translate(18, 42)">
            <rect
              width="98"
              height="106"
              rx="10"
              fill="rgba(24,24,27,0.9)"
              stroke="rgba(255,255,255,0.18)"
            />
            <text x="12" y="22" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
              TMDB API
            </text>
            <text x="12" y="42" fill="#FAFAFA" fontSize="9.5" fontFamily="JetBrains Mono">
              • Budget
            </text>
            <text x="12" y="59" fill="#FAFAFA" fontSize="9.5" fontFamily="JetBrains Mono">
              • Genre
            </text>
            <text x="12" y="76" fill="#FAFAFA" fontSize="9.5" fontFamily="JetBrains Mono">
              • Cast Graph
            </text>
            <text x="12" y="93" fill="#FAFAFA" fontSize="9.5" fontFamily="JetBrains Mono">
              • Release Win
            </text>
          </g>

          {/* Split paths */}
          <path
            d="M 116 74 C 142 74, 142 56, 168 56"
            fill="none"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="1.2"
          />
          <path
            d="M 116 116 C 142 116, 142 134, 168 134"
            fill="none"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="1.2"
          />

          {/* Ensemble Branch */}
          <g transform="translate(168, 32)">
            <rect
              width="112"
              height="48"
              rx="9"
              fill="rgba(39,39,42,0.58)"
              stroke="rgba(255,255,255,0.28)"
            />
            <text x="12" y="21" fill="#FAFAFA" fontSize="9.5" fontFamily="Plus Jakarta Sans" fontWeight="600">
              Ensemble Reg
            </text>
            <text x="12" y="36" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
              Boosted Trees
            </text>
          </g>

          {/* Deep Learning Branch */}
          <g transform="translate(168, 110)">
            <rect
              width="112"
              height="48"
              rx="9"
              fill="rgba(39,39,42,0.58)"
              stroke="rgba(255,255,255,0.28)"
            />
            <text x="12" y="21" fill="#FAFAFA" fontSize="9.5" fontFamily="Plus Jakarta Sans" fontWeight="600">
              Deep Learning
            </text>
            <text x="12" y="36" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
              Dense MLP Layers
            </text>
          </g>

          {/* Merge to Forecast */}
          <path
            d="M 280 56 C 304 56, 304 95, 322 95"
            fill="none"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="1.2"
          />
          <path
            d="M 280 134 C 304 134, 304 95, 322 95"
            fill="none"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="1.2"
          />

          {/* Output Node */}
          <g transform="translate(322, 56)">
            <rect
              width="82"
              height="78"
              rx="10"
              fill="rgba(24,24,27,0.92)"
              stroke="rgba(255,255,255,0.34)"
            />
            <text x="10" y="23" fill="#A1A1AA" fontSize="7.5" fontFamily="JetBrains Mono">
              FORECAST
            </text>
            <polyline
              points="12,56 26,48 40,51 54,36 70,30"
              fill="none"
              stroke="#FAFAFA"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="70" cy="30" r="2.5" fill="#FAFAFA" />
            <text x="10" y="70" fill="#FAFAFA" fontSize="8" fontFamily="JetBrains Mono">
              Box Office
            </text>
          </g>
        </svg>
      </div>
    );
  }

  if (type === 'ijert-legal-paper') {
    return (
      <div
        className={`relative w-full ${heightClass} overflow-hidden rounded-xl border border-white/[0.07] bg-[#0B0B0E]/80`}
      >
        <svg
          viewBox="0 0 420 190"
          className="h-full w-full"
          role="img"
          aria-label="Schematic of IJERT 2026 peer-reviewed paper illustrating legal corpus embeddings and retrieval topology"
        >
          <defs>
            <pattern id="grid-ijert" width="20" height="20" patternUnits="userSpaceOnUse">
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="rgba(255,255,255,0.035)"
                strokeWidth="0.75"
              />
            </pattern>
          </defs>
          <rect width="420" height="190" fill="url(#grid-ijert)" />

          {/* Concentric Retrieval Rings */}
          <g transform="translate(110, 95)">
            <circle r="62" fill="none" stroke="rgba(255,255,255,0.09)" strokeDasharray="3 4" />
            <circle r="40" fill="none" stroke="rgba(255,255,255,0.18)" />
            <circle r="18" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.48)" />
            <circle r="4" fill="#FAFAFA" />
            <circle cx="-36" cy="-20" r="3" fill="#A1A1AA" />
            <circle cx="34" cy="-24" r="3" fill="#FAFAFA" />
            <circle cx="28" cy="30" r="3" fill="#A1A1AA" />
            <circle cx="-26" cy="36" r="3" fill="#71717A" />
            <line x1="0" y1="0" x2="34" y2="-24" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
            <line x1="0" y1="0" x2="-36" y2="-20" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
            <line x1="0" y1="0" x2="28" y2="30" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
          </g>

          {/* Editorial Monograph Block */}
          <g transform="translate(206, 36)">
            <rect
              width="192"
              height="118"
              rx="10"
              fill="rgba(24,24,27,0.88)"
              stroke="rgba(255,255,255,0.18)"
            />
            <text x="16" y="26" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
              IJERT • ACSCON • VOL 14 / 06
            </text>
            <line x1="16" y1="36" x2="176" y2="36" stroke="rgba(255,255,255,0.1)" />
            <rect x="16" y="48" width="132" height="6" rx="3" fill="rgba(250,250,250,0.75)" />
            <rect x="16" y="62" width="104" height="5" rx="2.5" fill="rgba(161,161,170,0.45)" />
            <rect x="16" y="76" width="148" height="4" rx="2" fill="rgba(161,161,170,0.25)" />
            <rect x="16" y="86" width="124" height="4" rx="2" fill="rgba(161,161,170,0.25)" />
            <text x="16" y="106" fill="#FAFAFA" fontSize="8.5" fontFamily="JetBrains Mono">
              PUBLISHED 2026 • PEER-REVIEWED
            </text>
          </g>
        </svg>
      </div>
    );
  }

  // scopus-aip-paper
  return (
    <div
      className={`relative w-full ${heightClass} overflow-hidden rounded-xl border border-white/[0.07] bg-[#0B0B0E]/80`}
    >
      <svg
        viewBox="0 0 520 190"
        className="h-full w-full"
        role="img"
        aria-label="Schematic of Scopus-indexed AIP Conference Proceedings 2025 paper comparing multi-model convergence across regression, deep learning, and stacked fusion"
      >
        <defs>
          <pattern id="grid-aip" width="20" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="rgba(255,255,255,0.035)"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect width="520" height="190" fill="url(#grid-aip)" />

        {/* Coordinate Frame */}
        <g transform="translate(34, 24)">
          <line x1="0" y1="132" x2="264" y2="132" stroke="rgba(255,255,255,0.22)" />
          <line x1="0" y1="10" x2="0" y2="132" stroke="rgba(255,255,255,0.22)" />

          {/* Baseline curve */}
          <path
            d="M 8 34 Q 76 62, 146 72 T 256 80"
            fill="none"
            stroke="rgba(161,161,170,0.38)"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
          {/* Deep learning curve */}
          <path
            d="M 8 26 Q 82 78, 152 94 T 256 102"
            fill="none"
            stroke="rgba(228,228,231,0.55)"
            strokeWidth="1.35"
          />
          {/* Hybrid Ensemble + DL Fusion curve */}
          <path
            d="M 8 22 Q 72 96, 154 114 T 256 121"
            fill="none"
            stroke="#FAFAFA"
            strokeWidth="2"
          />
          <circle cx="256" cy="121" r="3.5" fill="#FAFAFA" />
          <text x="10" y="148" fill="#8E8E98" fontSize="8" fontFamily="JetBrains Mono">
            ERROR CONVERGENCE • MULTI-MODEL STACKING
          </text>
        </g>

        {/* Legend & Citation Blueprint */}
        <g transform="translate(324, 30)">
          <rect
            width="174"
            height="130"
            rx="10"
            fill="rgba(24,24,27,0.88)"
            stroke="rgba(255,255,255,0.2)"
          />
          <text x="14" y="24" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
            AIP PROCEEDINGS • 2025
          </text>
          <line x1="14" y1="34" x2="160" y2="34" stroke="rgba(255,255,255,0.1)" />

          <line x1="14" y1="54" x2="34" y2="54" stroke="#FAFAFA" strokeWidth="2" />
          <text x="42" y="57" fill="#FAFAFA" fontSize="9" fontFamily="Plus Jakarta Sans" fontWeight="600">
            Hybrid Fusion
          </text>

          <line x1="14" y1="76" x2="34" y2="76" stroke="rgba(228,228,231,0.55)" strokeWidth="1.4" />
          <text x="42" y="79" fill="#A1A1AA" fontSize="9" fontFamily="Plus Jakarta Sans">
            Deep Learning
          </text>

          <line
            x1="14"
            y1="98"
            x2="34"
            y2="98"
            stroke="rgba(161,161,170,0.45)"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
          <text x="42" y="101" fill="#8E8E98" fontSize="9" fontFamily="Plus Jakarta Sans">
            Base Regressor
          </text>

          <text x="14" y="120" fill="#FAFAFA" fontSize="8" fontFamily="JetBrains Mono">
            ICCETSP • SCOPUS INDEXED
          </text>
        </g>
      </svg>
    </div>
  );
}

/**
 * Interactive Hero Systems Schematic showcasing the bridge between AI Engineering,
 * Business Intelligence, and C-Suite Strategy (zero stock imagery).
 */
export function HeroArchitectureSchematic() {
  const [activeLayer, setActiveLayer] = useState<'ai' | 'bi' | 'strategy'>('ai');

  const layerCopy = {
    ai: {
      index: 'LAYER 01',
      title: 'Agentic LLM & ML Systems',
      detail: 'Python, RAG retrieval pipelines, Deep Learning & Ensemble Regression models.',
    },
    bi: {
      index: 'LAYER 02',
      title: 'Business Intelligence & Automation',
      detail: 'Power BI dashboards, SQL data models, and automated Python/Excel pipelines.',
    },
    strategy: {
      index: 'LAYER 03',
      title: 'C-Suite & Corporate Affairs',
      detail: 'Market intelligence, competitor analytics, and enterprise AI adoption frameworks.',
    },
  };

  return (
    <div className="liquid-glass glass-spotlight flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7">
      <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
        <div>
          <p className="font-mono text-[11px] tracking-wider text-[#A1A1AA]">SYSTEM ARCHITECTURE</p>
          <h2 className="mt-1 text-base font-semibold tracking-tight text-[#FAFAFA]">
            Technical Execution to Executive Impact
          </h2>
        </div>
        <span className="font-mono text-xs tabular-nums whitespace-nowrap shrink-0 text-[#A1A1AA]">
          01—03
        </span>
      </div>

      {/* Interactive Layer Topology SVG */}
      <div className="my-5">
        <svg
          viewBox="0 0 380 220"
          className="h-52 w-full"
          role="img"
          aria-label="Three-layer architectural diagram connecting Agentic AI, Business Intelligence, and C-Suite Strategy"
        >
          <defs>
            <linearGradient id="hero-rail" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.55)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.12)" />
            </linearGradient>
          </defs>

          {/* Vertical spine */}
          <line x1="36" y1="36" x2="36" y2="184" stroke="url(#hero-rail)" strokeWidth="1.2" />

          {/* Layer 1: AI */}
          <g
            className="cursor-pointer"
            onMouseEnter={() => setActiveLayer('ai')}
            onClick={() => setActiveLayer('ai')}
          >
            <circle
              cx="36"
              cy="42"
              r={activeLayer === 'ai' ? '6' : '4'}
              fill={activeLayer === 'ai' ? '#FAFAFA' : '#52525B'}
            />
            <line x1="42" y1="42" x2="66" y2="42" stroke="rgba(255,255,255,0.28)" />
            <rect
              x="66"
              y="18"
              width="294"
              height="48"
              rx="10"
              fill={activeLayer === 'ai' ? 'rgba(63,63,70,0.55)' : 'rgba(24,24,27,0.72)'}
              stroke={activeLayer === 'ai' ? 'rgba(255,255,255,0.42)' : 'rgba(255,255,255,0.12)'}
            />
            <text x="82" y="38" fill="#FAFAFA" fontSize="11" fontFamily="Plus Jakarta Sans" fontWeight="600">
              01 / Agentic AI &amp; Predictive ML
            </text>
            <text x="82" y="54" fill="#A1A1AA" fontSize="8.8" fontFamily="JetBrains Mono">
              Python · LLMs · RAG · Ensemble + DL
            </text>
          </g>

          {/* Layer 2: BI */}
          <g
            className="cursor-pointer"
            onMouseEnter={() => setActiveLayer('bi')}
            onClick={() => setActiveLayer('bi')}
          >
            <circle
              cx="36"
              cy="110"
              r={activeLayer === 'bi' ? '6' : '4'}
              fill={activeLayer === 'bi' ? '#FAFAFA' : '#52525B'}
            />
            <line x1="42" y1="110" x2="66" y2="110" stroke="rgba(255,255,255,0.28)" />
            <rect
              x="66"
              y="86"
              width="294"
              height="48"
              rx="10"
              fill={activeLayer === 'bi' ? 'rgba(63,63,70,0.55)' : 'rgba(24,24,27,0.72)'}
              stroke={activeLayer === 'bi' ? 'rgba(255,255,255,0.42)' : 'rgba(255,255,255,0.12)'}
            />
            <text x="82" y="106" fill="#FAFAFA" fontSize="11" fontFamily="Plus Jakarta Sans" fontWeight="600">
              02 / Business Intelligence Pipelines
            </text>
            <text x="82" y="122" fill="#A1A1AA" fontSize="8.8" fontFamily="JetBrains Mono">
              Power BI · SQL · Pandas · Automated KPIs
            </text>
          </g>

          {/* Layer 3: Strategy */}
          <g
            className="cursor-pointer"
            onMouseEnter={() => setActiveLayer('strategy')}
            onClick={() => setActiveLayer('strategy')}
          >
            <circle
              cx="36"
              cy="178"
              r={activeLayer === 'strategy' ? '6' : '4'}
              fill={activeLayer === 'strategy' ? '#FAFAFA' : '#52525B'}
            />
            <line x1="42" y1="178" x2="66" y2="178" stroke="rgba(255,255,255,0.28)" />
            <rect
              x="66"
              y="154"
              width="294"
              height="48"
              rx="10"
              fill={activeLayer === 'strategy' ? 'rgba(63,63,70,0.55)' : 'rgba(24,24,27,0.72)'}
              stroke={
                activeLayer === 'strategy' ? 'rgba(255,255,255,0.42)' : 'rgba(255,255,255,0.12)'
              }
            />
            <text x="82" y="174" fill="#FAFAFA" fontSize="11" fontFamily="Plus Jakarta Sans" fontWeight="600">
              03 / C-Suite Strategy &amp; Product Ops
            </text>
            <text x="82" y="190" fill="#A1A1AA" fontSize="8.8" fontFamily="JetBrains Mono">
              MD Office Research · Enterprise AI Adoption
            </text>
          </g>
        </svg>
      </div>

      {/* Interactive Layer Controls + Readout */}
      <div className="border-t border-white/[0.08] pt-4">
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Architecture layers">
          {(['ai', 'bi', 'strategy'] as const).map((key, idx) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={activeLayer === key}
              onClick={() => setActiveLayer(key)}
              className={`cursor-pointer rounded-md px-2.5 py-1 font-mono text-[11px] whitespace-nowrap shrink-0 transition-colors ${
                activeLayer === key
                  ? 'bg-white text-[#09090B] font-semibold'
                  : 'text-[#A1A1AA] hover:bg-white/[0.06] hover:text-[#FAFAFA]'
              }`}
            >
              0{idx + 1} · {key === 'ai' ? 'AI' : key === 'bi' ? 'BI' : 'Strategy'}
            </button>
          ))}
        </div>
        <p className="mt-3 text-xs leading-relaxed text-[#A1A1AA]">
          <span className="font-medium text-[#FAFAFA]">{layerCopy[activeLayer].title}:</span>{' '}
          {layerCopy[activeLayer].detail}
        </p>
      </div>
    </div>
  );
}
