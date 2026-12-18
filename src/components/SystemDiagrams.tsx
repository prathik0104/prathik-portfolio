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

  if (type === 'ai-voice-auditor') {
    return (
      <div
        className={`relative w-full ${heightClass} overflow-hidden rounded-xl border border-white/[0.07] bg-[#0B0B0E]/80`}
      >
        <svg
          viewBox="0 0 520 190"
          className="h-full w-full"
          role="img"
          aria-label="Architecture diagram of Multimodal AI Voice Auditing and Pre-Sales Conversion Intelligence Platform"
        >
          <defs>
            <pattern id="grid-auditor" width="20" height="20" patternUnits="userSpaceOnUse">
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="rgba(255,255,255,0.035)"
                strokeWidth="0.75"
              />
            </pattern>
            <linearGradient id="stroke-auditor" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.34)" />
              <stop offset="50%" stopColor="rgba(255,255,255,0.78)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.38)" />
            </linearGradient>
          </defs>

          <rect width="520" height="190" fill="url(#grid-auditor)" />

          {/* Connecting vectors */}
          <path d="M 132 56 C 160 56, 166 86, 194 86" fill="none" stroke="url(#stroke-auditor)" strokeWidth="1.25" />
          <path d="M 132 134 C 160 134, 166 104, 194 104" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" strokeDasharray="3 3" />
          <path d="M 314 95 L 368 95" fill="none" stroke="url(#stroke-auditor)" strokeWidth="1.3" />
          <path d="M 314 78 C 340 78, 342 46, 368 46" fill="none" stroke="rgba(255,255,255,0.34)" strokeWidth="1.15" />
          <path d="M 314 112 C 340 112, 342 144, 368 144" fill="none" stroke="rgba(255,255,255,0.34)" strokeWidth="1.15" />

          {/* Voice Input */}
          <g transform="translate(18, 28)">
            <rect width="114" height="56" rx="10" fill="rgba(24,24,27,0.9)" stroke="rgba(255,255,255,0.18)" />
            <text x="12" y="21" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
              AUDIO INTAKE
            </text>
            <text x="12" y="38" fill="#FAFAFA" fontSize="10" fontFamily="Plus Jakarta Sans" fontWeight="600">
              Multi-Lingual
            </text>
            <text x="12" y="50" fill="#8E8E98" fontSize="7.8" fontFamily="JetBrains Mono">
              Tamil · Tanglish · EN
            </text>
          </g>

          {/* CRM + OCR Input */}
          <g transform="translate(18, 106)">
            <rect width="114" height="56" rx="10" fill="rgba(24,24,27,0.9)" stroke="rgba(255,255,255,0.18)" />
            <text x="12" y="21" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
              GROUND SYNC
            </text>
            <text x="12" y="38" fill="#FAFAFA" fontSize="10" fontFamily="Plus Jakarta Sans" fontWeight="600">
              CRM + Register
            </text>
            <text x="12" y="50" fill="#8E8E98" fontSize="7.8" fontFamily="JetBrains Mono">
              Sheets · OCR Visits
            </text>
          </g>

          {/* Gemini Core */}
          <g transform="translate(194, 48)">
            <rect
              width="120"
              height="94"
              rx="12"
              fill="rgba(39,39,42,0.58)"
              stroke="rgba(255,255,255,0.38)"
              strokeWidth="1.2"
            />
            <rect
              x="8"
              y="8"
              width="104"
              height="78"
              rx="8"
              fill="rgba(18,18,21,0.74)"
              stroke="rgba(255,255,255,0.1)"
            />
            <circle cx="98" cy="20" r="3" fill="#FAFAFA" fillOpacity="0.85" />
            <text x="16" y="25" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
              AI AUDITOR
            </text>
            <text x="16" y="45" fill="#FAFAFA" fontSize="11.5" fontFamily="Plus Jakarta Sans" fontWeight="700">
              Gemini API
            </text>
            <text x="16" y="61" fill="#D4D4D8" fontSize="8.2" fontFamily="JetBrains Mono">
              Sentiment &amp; Intent
            </text>
            <text x="16" y="74" fill="#8E8E98" fontSize="8" fontFamily="JetBrains Mono">
              Python · Streamlit
            </text>
          </g>

          {/* Outputs */}
          <g transform="translate(368, 26)">
            <rect width="134" height="40" rx="8" fill="rgba(24,24,27,0.9)" stroke="rgba(255,255,255,0.16)" />
            <text x="12" y="18" fill="#FAFAFA" fontSize="9.5" fontFamily="Plus Jakarta Sans" fontWeight="600">
              Lead Qualification
            </text>
            <text x="12" y="31" fill="#8E8E98" fontSize="8" fontFamily="JetBrains Mono">
              Intent Classification
            </text>
          </g>

          <g transform="translate(368, 75)">
            <rect width="134" height="40" rx="8" fill="rgba(39,39,42,0.72)" stroke="rgba(255,255,255,0.3)" />
            <text x="12" y="18" fill="#FAFAFA" fontSize="9.5" fontFamily="Plus Jakarta Sans" fontWeight="600">
              RBAC Leaderboards
            </text>
            <text x="12" y="31" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
              Call-to-Visit Ratios
            </text>
          </g>

          <g transform="translate(368, 124)">
            <rect width="134" height="40" rx="8" fill="rgba(24,24,27,0.9)" stroke="rgba(255,255,255,0.16)" />
            <text x="12" y="18" fill="#FAFAFA" fontSize="9.5" fontFamily="Plus Jakarta Sans" fontWeight="600">
              Executive Reports
            </text>
            <text x="12" y="31" fill="#8E8E98" fontSize="8" fontFamily="JetBrains Mono">
              Automated Excel Out
            </text>
          </g>

          <circle cx="163" cy="86" r="2.5" fill="#FAFAFA" />
          <circle cx="341" cy="95" r="2.5" fill="#FAFAFA" />
        </svg>
      </div>
    );
  }

  if (type === 'marketing-roi-funnel') {
    return (
      <div
        className={`relative w-full ${heightClass} overflow-hidden rounded-xl border border-white/[0.07] bg-[#0B0B0E]/80`}
      >
        <svg
          viewBox="0 0 420 190"
          className="h-full w-full"
          role="img"
          aria-label="Architecture diagram of Real Estate Marketing ROI and Multi-Project Funnel Analytics Platform"
        >
          <defs>
            <pattern id="grid-roi" width="20" height="20" patternUnits="userSpaceOnUse">
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="rgba(255,255,255,0.035)"
                strokeWidth="0.75"
              />
            </pattern>
          </defs>

          <rect width="420" height="190" fill="url(#grid-roi)" />

          {/* SheetJS Ingestion */}
          <g transform="translate(18, 46)">
            <rect width="94" height="98" rx="10" fill="rgba(24,24,27,0.92)" stroke="rgba(255,255,255,0.18)" />
            <text x="12" y="23" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
              SHEETJS
            </text>
            <text x="12" y="42" fill="#FAFAFA" fontSize="9.5" fontFamily="Plus Jakarta Sans" fontWeight="600">
              Excel Parse
            </text>
            <line x1="12" y1="52" x2="82" y2="52" stroke="rgba(255,255,255,0.1)" />
            <text x="12" y="68" fill="#D4D4D8" fontSize="8.5" fontFamily="JetBrains Mono">
              Ad Spend
            </text>
            <text x="12" y="83" fill="#D4D4D8" fontSize="8.5" fontFamily="JetBrains Mono">
              Multi-Agency
            </text>
          </g>

          <path d="M 112 95 L 140 95" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="1.25" />

          {/* Conversion Funnel Bars */}
          <g transform="translate(140, 32)">
            <rect width="142" height="126" rx="10" fill="rgba(39,39,42,0.48)" stroke="rgba(255,255,255,0.24)" />
            <text x="14" y="23" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
              CONVERSION FUNNEL
            </text>

            <rect x="14" y="34" width="114" height="20" rx="5" fill="rgba(250,250,250,0.88)" />
            <text x="22" y="47" fill="#09090B" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="600">
              LEADS · CPL
            </text>

            <rect x="26" y="62" width="90" height="20" rx="5" fill="rgba(212,212,216,0.45)" stroke="rgba(255,255,255,0.24)" />
            <text x="34" y="75" fill="#FAFAFA" fontSize="8.5" fontFamily="JetBrains Mono">
              VISITS · CPSV
            </text>

            <rect x="40" y="90" width="62" height="20" rx="5" fill="rgba(24,24,27,0.9)" stroke="rgba(255,255,255,0.34)" />
            <text x="48" y="103" fill="#FAFAFA" fontSize="8.5" fontFamily="JetBrains Mono">
              BOOK · CPB
            </text>
          </g>

          <path d="M 282 95 L 308 95" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="1.25" />

          {/* Scorecards */}
          <g transform="translate(308, 42)">
            <rect width="94" height="106" rx="10" fill="rgba(24,24,27,0.92)" stroke="rgba(255,255,255,0.3)" />
            <text x="12" y="23" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
              RECHARTS UI
            </text>
            <text x="12" y="44" fill="#FAFAFA" fontSize="10" fontFamily="Plus Jakarta Sans" fontWeight="700">
              ROI Matrix
            </text>
            <polyline
              points="14,78 30,68 46,71 62,56 80,48"
              fill="none"
              stroke="#FAFAFA"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="80" cy="48" r="2.5" fill="#FAFAFA" />
            <text x="12" y="96" fill="#A1A1AA" fontSize="7.8" fontFamily="JetBrains Mono">
              Channel Benchmark
            </text>
          </g>
        </svg>
      </div>
    );
  }

  if (type === 'marketing-billing-erp') {
    return (
      <div
        className={`relative w-full ${heightClass} overflow-hidden rounded-xl border border-white/[0.07] bg-[#0B0B0E]/80`}
      >
        <svg
          viewBox="0 0 520 190"
          className="h-full w-full"
          role="img"
          aria-label="Architecture diagram of Marketing Billing and Agency Scorecard AP & Spend Governance ERP synced two-way with Google Sheets"
        >
          <defs>
            <pattern id="grid-billing" width="20" height="20" patternUnits="userSpaceOnUse">
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="rgba(255,255,255,0.035)"
                strokeWidth="0.75"
              />
            </pattern>
            <linearGradient id="stroke-billing" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.34)" />
              <stop offset="50%" stopColor="rgba(255,255,255,0.82)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.38)" />
            </linearGradient>
          </defs>

          <rect width="520" height="190" fill="url(#grid-billing)" />

          {/* Two-way sync lines */}
          <path d="M 142 86 L 186 86" fill="none" stroke="url(#stroke-billing)" strokeWidth="1.3" />
          <path d="M 142 104 L 186 104" fill="none" stroke="rgba(255,255,255,0.38)" strokeWidth="1.2" strokeDasharray="3 3" />
          <path d="M 334 76 C 354 76, 356 48, 374 48" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
          <path d="M 334 95 L 374 95" fill="none" stroke="url(#stroke-billing)" strokeWidth="1.3" />
          <path d="M 334 114 C 354 114, 356 142, 374 142" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />

          {/* Left: React + Vite App */}
          <g transform="translate(16, 42)">
            <rect width="126" height="106" rx="10" fill="rgba(24,24,27,0.92)" stroke="rgba(255,255,255,0.22)" />
            <text x="12" y="23" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
              SERVERLESS UI
            </text>
            <text x="12" y="42" fill="#FAFAFA" fontSize="10.5" fontFamily="Plus Jakarta Sans" fontWeight="700">
              React · Vite
            </text>
            <line x1="12" y1="52" x2="114" y2="52" stroke="rgba(255,255,255,0.1)" />
            <text x="12" y="69" fill="#D4D4D8" fontSize="8" fontFamily="JetBrains Mono">
              KPI Scorecards
            </text>
            <text x="12" y="84" fill="#A1A1AA" fontSize="7.5" fontFamily="JetBrains Mono">
              Project · Cost Centre
            </text>
            <text x="12" y="97" fill="#8E8E98" fontSize="7.8" fontFamily="JetBrains Mono">
              Vercel Edge Host
            </text>
          </g>

          {/* Center: Apps Script REST + 22-Col SSOT */}
          <g transform="translate(184, 38)">
            <rect
              width="148"
              height="114"
              rx="12"
              fill="rgba(39,39,42,0.56)"
              stroke="rgba(255,255,255,0.38)"
              strokeWidth="1.2"
            />
            <rect
              x="8"
              y="8"
              width="132"
              height="98"
              rx="8"
              fill="rgba(18,18,21,0.78)"
              stroke="rgba(255,255,255,0.1)"
            />
            <circle cx="128" cy="20" r="3" fill="#FAFAFA" fillOpacity="0.85" />
            <text x="16" y="25" fill="#A1A1AA" fontSize="7.8" fontFamily="JetBrains Mono">
              2-WAY APPS SCRIPT
            </text>
            <text x="16" y="45" fill="#FAFAFA" fontSize="11" fontFamily="Plus Jakarta Sans" fontWeight="700">
              22-Col SSOT
            </text>
            <text x="16" y="62" fill="#D4D4D8" fontSize="8" fontFamily="JetBrains Mono">
              Google Sheets REST
            </text>
            <text x="16" y="77" fill="#A1A1AA" fontSize="7.8" fontFamily="JetBrains Mono">
              UTR · GST / TDS Rules
            </text>
            <text x="16" y="92" fill="#8E8E98" fontSize="7.8" fontFamily="JetBrains Mono">
              Zero-Cost ERP Sync
            </text>
          </g>

          {/* Right: AP Reconciliation Buckets */}
          <g transform="translate(374, 26)">
            <rect width="128" height="40" rx="8" fill="rgba(24,24,27,0.9)" stroke="rgba(255,255,255,0.18)" />
            <text x="12" y="18" fill="#FAFAFA" fontSize="9.5" fontFamily="Plus Jakarta Sans" fontWeight="600">
              Grand Total &amp; Adv
            </text>
            <text x="12" y="31" fill="#8E8E98" fontSize="8" fontFamily="JetBrains Mono">
              Advance Paid Audit
            </text>
          </g>

          <g transform="translate(374, 75)">
            <rect width="128" height="40" rx="8" fill="rgba(39,39,42,0.75)" stroke="rgba(255,255,255,0.32)" />
            <text x="12" y="18" fill="#FAFAFA" fontSize="9.5" fontFamily="Plus Jakarta Sans" fontWeight="600">
              Balance / On-Hold
            </text>
            <text x="12" y="31" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
              Exception Tracking
            </text>
          </g>

          <g transform="translate(374, 124)">
            <rect width="128" height="40" rx="8" fill="rgba(24,24,27,0.9)" stroke="rgba(255,255,255,0.18)" />
            <text x="12" y="18" fill="#FAFAFA" fontSize="9.5" fontFamily="Plus Jakarta Sans" fontWeight="600">
              Spend Governance
            </text>
            <text x="12" y="31" fill="#8E8E98" fontSize="8" fontFamily="JetBrains Mono">
              Cash-Flow Visibility
            </text>
          </g>

          <circle cx="159" cy="86" r="2.5" fill="#FAFAFA" />
          <circle cx="353" cy="95" r="2.5" fill="#FAFAFA" />
        </svg>
      </div>
    );
  }

  if (type === 'hr-people-analytics') {
    return (
      <div
        className={`relative w-full ${heightClass} overflow-hidden rounded-xl border border-white/[0.07] bg-[#0B0B0E]/80`}
      >
        <svg
          viewBox="0 0 420 190"
          className="h-full w-full"
          role="img"
          aria-label="Architecture diagram of Enterprise HR and Compensation People Analytics Power BI Dashboard"
        >
          <defs>
            <pattern id="grid-hr" width="20" height="20" patternUnits="userSpaceOnUse">
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="rgba(255,255,255,0.035)"
                strokeWidth="0.75"
              />
            </pattern>
          </defs>

          <rect width="420" height="190" fill="url(#grid-hr)" />

          {/* Left: Centralized Onboarding Pipeline */}
          <g transform="translate(20, 40)">
            <rect width="108" height="110" rx="10" fill="rgba(24,24,27,0.92)" stroke="rgba(255,255,255,0.18)" />
            <text x="12" y="23" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
              DATA PIPELINE
            </text>
            <text x="12" y="45" fill="#FAFAFA" fontSize="9.5" fontFamily="Plus Jakarta Sans" fontWeight="600">
              • Headcount
            </text>
            <text x="12" y="64" fill="#FAFAFA" fontSize="9.5" fontFamily="Plus Jakarta Sans" fontWeight="600">
              • Payroll Bands
            </text>
            <text x="12" y="83" fill="#FAFAFA" fontSize="9.5" fontFamily="Plus Jakarta Sans" fontWeight="600">
              • Onboarding
            </text>
            <text x="12" y="100" fill="#8E8E98" fontSize="7.8" fontFamily="JetBrains Mono">
              Centralized MIS
            </text>
          </g>

          <path d="M 128 95 L 158 95" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="1.25" />

          {/* Right: Multi-Page Power BI Model */}
          <g transform="translate(158, 26)">
            <rect width="242" height="138" rx="12" fill="rgba(39,39,42,0.5)" stroke="rgba(255,255,255,0.28)" />
            <text x="16" y="24" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
              POWER BI WORKSPACE · MULTI-PAGE
            </text>
            <line x1="16" y1="33" x2="226" y2="33" stroke="rgba(255,255,255,0.1)" />

            {/* Bar distribution preview */}
            <g transform="translate(16, 46)">
              <rect width="98" height="76" rx="8" fill="rgba(18,18,21,0.8)" stroke="rgba(255,255,255,0.12)" />
              <text x="10" y="18" fill="#D4D4D8" fontSize="8" fontFamily="JetBrains Mono">
                COMPENSATION
              </text>
              <rect x="12" y="46" width="12" height="20" rx="2" fill="rgba(161,161,170,0.45)" />
              <rect x="30" y="34" width="12" height="32" rx="2" fill="rgba(228,228,231,0.65)" />
              <rect x="48" y="28" width="12" height="38" rx="2" fill="#FAFAFA" />
              <rect x="66" y="40" width="12" height="26" rx="2" fill="rgba(212,212,216,0.55)" />
            </g>

            {/* Compliance + Attrition */}
            <g transform="translate(124, 46)">
              <rect width="102" height="35" rx="7" fill="rgba(18,18,21,0.8)" stroke="rgba(255,255,255,0.16)" />
              <text x="10" y="16" fill="#FAFAFA" fontSize="8.8" fontFamily="Plus Jakarta Sans" fontWeight="600">
                Compliance
              </text>
              <text x="10" y="28" fill="#A1A1AA" fontSize="7.5" fontFamily="JetBrains Mono">
                Statutory Checks
              </text>
            </g>

            <g transform="translate(124, 87)">
              <rect width="102" height="35" rx="7" fill="rgba(18,18,21,0.8)" stroke="rgba(255,255,255,0.16)" />
              <text x="10" y="16" fill="#FAFAFA" fontSize="8.8" fontFamily="Plus Jakarta Sans" fontWeight="600">
                Attrition Trend
              </text>
              <text x="10" y="28" fill="#A1A1AA" fontSize="7.5" fontFamily="JetBrains Mono">
                Unit Hierarchies
              </text>
            </g>
          </g>
        </svg>
      </div>
    );
  }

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
              Adaptive Loop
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
      title: 'Agentic LLM & Multimodal AI',
      detail: 'Gemini API voice auditing, RAG legal retrieval, Deep Learning & Ensemble Regression.',
    },
    bi: {
      index: 'LAYER 02',
      title: 'BI, Marketing ROI & AP Governance',
      detail: 'React Marketing ROI funnels, serverless 22-col AP Billing ERP, Power BI HR/Finance & SQL.',
    },
    strategy: {
      index: 'LAYER 03',
      title: 'C-Suite Strategy & Finance Ops',
      detail: 'MD Office market research, unit economics (CPL, CPSV, CPB) & spend governance.',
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
          aria-label="Three-layer architectural diagram connecting Multimodal & Agentic AI, Business Intelligence Apps, and C-Suite Strategy"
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
              01 / Multimodal &amp; Agentic AI
            </text>
            <text x="82" y="54" fill="#A1A1AA" fontSize="8.8" fontFamily="JetBrains Mono">
              Python · Gemini API · LLMs · RAG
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
              02 / BI, ROI &amp; AP Billing ERP
            </text>
            <text x="82" y="122" fill="#A1A1AA" fontSize="8.8" fontFamily="JetBrains Mono">
              Power BI · React · Apps Script · SQL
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
              03 / C-Suite Strategy &amp; Finance Ops
            </text>
            <text x="82" y="190" fill="#A1A1AA" fontSize="8.8" fontFamily="JetBrains Mono">
              Spend Governance · Unit Economics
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
