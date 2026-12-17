export type WorkCategory = 'project' | 'publication';

export type DiagramType =
  | 'ai-voice-auditor'
  | 'marketing-roi-funnel'
  | 'hr-people-analytics'
  | 'legal-agentic-rag'
  | 'ijert-legal-paper'
  | 'scopus-aip-paper';

export interface WorkItem {
  id: string;
  indexLabel: string;
  category: WorkCategory;
  title: string;
  subtitle: string;
  year: string;
  venueOrContext: string;
  badgeText?: string;
  githubUrl?: string;
  techStack: string[];
  summary: string;
  architectureNotes: string[];
  keyOutcomes: string[];
  citation?: string;
  diagramType: DiagramType;
  gridSpan: 'wide' | 'standard';
}

export interface ExperiencePillar {
  title: string;
  detail: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  pillars?: ExperiencePillar[];
  bullets?: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  period: string;
  credential: string;
  score: string;
}

export interface SkillModule {
  id: string;
  indexLabel: string;
  category: string;
  description: string;
  skills: {
    name: string;
    application: string;
  }[];
}

export interface LeadershipRole {
  id: string;
  role: string;
  period: string;
  organization: string;
  impact?: string;
}

export interface VolunteeringCommittee {
  name: string;
  detail: string;
}

export interface VolunteeringRole {
  id: string;
  organization: string;
  role: string;
  period: string;
  details: string;
  committees?: VolunteeringCommittee[];
}

export interface ContactChannel {
  id: string;
  label: string;
  value: string;
  displayValue: string;
  href?: string;
  copyable: boolean;
}

export const RESUME_FILE = {
  url: '/assets/aistudio/PRATHIK_RESUME_58a17897.pdf',
  downloadName: 'PRATHIK_S_Resume.pdf',
} as const;

export const HERO_DATA = {
  statusPill: 'OPEN TO ROLES • B.TECH CSE (AI & ML) • CHENNAI, INDIA',
  name: 'PRATHIK S',
  headline: 'Engineering AI Systems, Business Intelligence & Scalable Products.',
  subHeadline:
    'B.Tech Computer Science (AI & ML) graduate building enterprise BI dashboards, AI-driven automation workflows, and executive analytics tools—translating complex operational data into actionable business strategy.',
  careerObjective:
    'B.Tech graduate in Computer Science and Engineering (AI & ML) with proven experience building enterprise BI dashboards, AI-driven automation workflows, and executive analytics tools. Skilled in Python, SQL, and Power BI to translate complex operational data into actionable business strategy. Seeking roles in Business & Data Analytics, Product Management, or AI Strategy & Operations to drive measurable revenue growth, workflow efficiency, and data-backed decision-making.',
  highlights: [
    { value: '8.73 / 10', label: 'B.Tech CSE (AI & ML) GPA' },
    { value: '04', label: 'Production AI & BI Projects' },
    { value: '02', label: 'Peer-Reviewed Publications' },
    { value: '1,000+', label: 'Symposium Participants Led' },
  ],
};

export const WORK_ITEMS: WorkItem[] = [
  {
    id: 'hiliving-ai-auditor',
    indexLabel: '01 /',
    category: 'project',
    title: 'Multimodal AI Voice Auditing & Pre-Sales Conversion Intelligence Platform',
    subtitle: 'HiLiving AI Auditor — Automated Call Intelligence & CRM Attribution',
    year: '2026',
    venueOrContext: 'HiLiving Projects · AI Products & Pre-Sales Automation',
    badgeText: 'OPEN SOURCE',
    githubUrl: 'https://github.com/prathik0104/Hiliving-AI-Auditor',
    techStack: ['Python', 'Streamlit', 'Gemini API', 'Google Sheets', 'Multimodal OCR'],
    summary:
      'Developed an automated call auditing system for HiLiving Projects using Python, Streamlit, and the Gemini API to analyze multi-lingual pre-sales recordings (Tamil, Tanglish, English) and classify commercial lead intent.',
    architectureNotes: [
      'Built a multi-lingual Gemini API voice auditing pipeline classifying Tamil, Tanglish, and English pre-sales calls for sentiment and commercial lead intent.',
      'Integrated CRM telephony logs with daily ground conversion metrics (site visits and bookings) via Google Sheets and multimodal register OCR to track agent-level calls-to-visit ratios.',
      'Engineered an interactive Streamlit analytics workspace featuring role-based access control, dynamic KPI leaderboards, and automated Excel reporting for sales leadership.',
    ],
    keyOutcomes: [
      'Automated end-to-end pre-sales call sentiment auditing and commercial lead qualification across multi-lingual voice logs.',
      'Connected CRM telephony activity directly to ground site-visit and booking registers via multimodal OCR.',
      'Delivered role-based KPI leaderboards and automated Excel exports for sales leadership.',
    ],
    diagramType: 'ai-voice-auditor',
    gridSpan: 'wide',
  },
  {
    id: 'hiliving-marketing-roi',
    indexLabel: '02 /',
    category: 'project',
    title: 'Real Estate Marketing ROI & Multi-Project Funnel Analytics Platform',
    subtitle: 'Client-Side Unit Economics & Agency Benchmarking App',
    year: '2026',
    venueOrContext: 'HiLiving Projects · Business Intelligence & Analytics Apps',
    badgeText: 'OPEN SOURCE',
    githubUrl: 'https://github.com/prathik0104/hiliving-marketing-roi',
    techStack: ['React', 'TypeScript', 'Recharts', 'SheetJS', 'Unit Economics'],
    summary:
      'Built an interactive, client-side React and TypeScript analytics web application for HiLiving Projects using Recharts and SheetJS to evaluate multi-agency ad spend against site visits and bookings.',
    architectureNotes: [
      'Implemented instant client-side Excel ingestion via SheetJS, eliminating manual spreadsheet preprocessing delays.',
      'Designed dynamic Recharts conversion funnel visualizations and unit-economics scorecards tracking Cost Per Lead (CPL), Cost Per Site Visit (CPSV), and Cost Per Booking (CPB) across real estate developments.',
      'Automated multi-agency channel efficiency benchmarking to guide data-backed campaign budget allocation.',
    ],
    keyOutcomes: [
      'Replaced fragmented spreadsheet reporting with instant Excel upload and automated funnel benchmarking.',
      'Standardized unit-economics scorecards (CPL, CPSV, CPB) across agencies and developments.',
      'Empowered leadership to reallocate campaign spend based on verified site-visit and booking conversion efficiency.',
    ],
    diagramType: 'marketing-roi-funnel',
    gridSpan: 'standard',
  },
  {
    id: 'enterprise-hr-analytics',
    indexLabel: '03 /',
    category: 'project',
    title: 'Enterprise HR & Compensation People Analytics Dashboard',
    subtitle: 'Multi-Page Power BI MIS & Centralized Workforce Pipeline',
    year: '2026',
    venueOrContext: 'HiLiving Projects · Enterprise Business Intelligence',
    techStack: ['Power BI', 'MIS Reporting', 'Data Pipelines', 'Compliance Analytics'],
    summary:
      'Developed a multi-page interactive Power BI dashboard for HiLiving Projects consolidating organizational headcount, departmental hierarchies, and payroll compensation distributions for executive leadership.',
    architectureNotes: [
      'Modeled organizational headcount, departmental reporting hierarchies, and payroll compensation bands in a unified multi-page Power BI semantic layer.',
      'Automated statutory compliance tracking, employee attrition trend analysis, and Management Information System (MIS) reporting across operational units.',
      'Digitized manual onboarding and operational record workflows into centralized data pipelines to eliminate duplicate entry.',
    ],
    keyOutcomes: [
      'Consolidated executive visibility across headcount, departmental hierarchies, and compensation distributions.',
      'Automated statutory compliance checks and attrition trend monitoring across business units.',
      'Eliminated duplicate manual entry and accelerated recurring MIS reporting turnaround.',
    ],
    diagramType: 'hr-people-analytics',
    gridSpan: 'standard',
  },
  {
    id: 'agentic-legal-framework',
    indexLabel: '04 /',
    category: 'project',
    title: 'Agentic AI Framework for Legal Assistance & Judicial Navigation',
    subtitle: 'Autonomous RAG Orchestration & Multi-Language Legal Guidance',
    year: '2026',
    venueOrContext: 'Applied AI Engineering Project',
    techStack: ['Python', 'LLMs', 'RAG', 'Multi-Language NLP'],
    summary:
      'Developed a Python-based AI-powered Agentic chatbot leveraging Large Language Models (LLMs) and Retrieval-Augmented Generation (RAG) to deliver real-time legal information, guide users through judicial processes, and assist in document drafting with multi-language support and adaptive learning.',
    architectureNotes: [
      'Intent-routing agent decomposes citizen queries into procedural guidance, statute lookup, or structured legal drafting tracks.',
      'Grounded Retrieval-Augmented Generation (RAG) indexes verified judicial procedures and legal templates to minimize hallucination.',
      'Multi-language NLP layer and adaptive learning pipeline translate regional queries into legal retrieval space and return accessible guidance.',
    ],
    keyOutcomes: [
      'Real-time step-by-step judicial process navigation tailored to non-technical citizens.',
      'Automated generation of structured legal draft documents from conversational intake.',
      'Peer-reviewed validation published in IJERT (ACSCON, Vol. 14, Issue 06, 2026).',
    ],
    diagramType: 'legal-agentic-rag',
    gridSpan: 'wide',
  },
  {
    id: 'pub-ijert-2026',
    indexLabel: '05 /',
    category: 'publication',
    title: 'Agentic AI For Legal Assistance',
    subtitle: 'International Journal of Engineering Research & Technology (IJERT)',
    year: '2026',
    venueOrContext: 'IJERT — ACSCON, Vol. 14, Issue 06, 2026',
    badgeText: 'PEER-REVIEWED RESEARCH',
    techStack: ['Agentic AI', 'LLMs', 'RAG', 'Legal NLP'],
    summary:
      'Peer-reviewed research detailing the architecture, retrieval grounding strategy, and multi-language accessibility pipeline behind an autonomous legal guidance and document-drafting assistant.',
    architectureNotes: [
      'Formalizes agentic tool-use boundaries for legal information retrieval versus procedural navigation.',
      'Evaluates RAG context relevance and response fidelity across multilingual user inputs.',
      'Establishes structured prompt templates for repeatable legal document generation.',
    ],
    keyOutcomes: [
      'Published in International Journal of Engineering Research & Technology (IJERT) — ACSCON, Vol. 14, Issue 06, 2026.',
      'Bridges applied agentic workflows with accessible public-sector judicial navigation.',
    ],
    citation:
      'Prathik S, "Agentic AI For Legal Assistance," International Journal of Engineering Research & Technology (IJERT) — ACSCON, Vol. 14, Issue 06, 2026.',
    diagramType: 'ijert-legal-paper',
    gridSpan: 'standard',
  },
  {
    id: 'pub-scopus-aip-2025',
    indexLabel: '06 /',
    category: 'publication',
    title:
      'Multi-Model Approach: Combining Ensemble Regression and Deep Learning for Movie Revenue Estimation',
    subtitle: 'Scopus-Indexed AIP Conference Proceedings — ICCETSP',
    year: '2025',
    venueOrContext: 'Scopus-indexed AIP Conference Proceedings — ICCETSP, 2025',
    badgeText: 'SCOPUS INDEXED',
    techStack: ['Ensemble Regression', 'Deep Learning', 'Feature Engineering', 'TMDB'],
    summary:
      'Scopus-indexed conference paper investigating how combining tree-based ensemble regressors with neural representations improves box-office revenue estimation across heterogeneous production features.',
    architectureNotes: [
      'Comparative benchmark across standalone regression, ensemble methods, deep neural architectures, and stacked multi-model fusion.',
      'Feature attribution study quantifying the joint signal of production budget, genre composition, cast popularity, and release timing.',
      'Reproducible preprocessing methodology sourced from TMDB metadata.',
    ],
    keyOutcomes: [
      'Indexed in Scopus via AIP Conference Proceedings — ICCETSP, 2025.',
      'Demonstrates measurable error reduction via multi-model blending over individual learners.',
    ],
    citation:
      'Prathik S, "Multi-Model Approach: Combining Ensemble Regression and Deep Learning for Movie Revenue Estimation," AIP Conference Proceedings — ICCETSP (Scopus-Indexed), 2025.',
    diagramType: 'scopus-aip-paper',
    gridSpan: 'wide',
  },
];

export const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'hiliving-projects',
    role: 'Executive – AI & Corporate Affairs',
    organization: 'HiLiving Projects',
    period: 'June 2026 – Present',
    location: 'Chennai, India',
    pillars: [
      {
        title: 'Business Intelligence & Analytics Apps',
        detail:
          'Built Power BI dashboards for Pre-Sales, Finance, and HR, alongside a React-based Marketing ROI web app to automate campaign funnel benchmarking and unit-economics (CPL, CPSV, CPB) tracking across agencies.',
      },
      {
        title: 'AI Products & Pre-Sales Automation',
        detail:
          'Built the HiLiving AI Auditor app (Python, Streamlit, Gemini API) to automate pre-sales call sentiment auditing and lead qualification, while optimizing corporate website UI and chatbot workflows.',
      },
      {
        title: 'Process Automation',
        detail:
          'Streamlined cross-departmental operations by building Python automation scripts and Excel pipelines to clean data and accelerate reporting turnaround.',
      },
      {
        title: 'C-Suite Strategic Research',
        detail:
          "Performed market research and competitor analytics directly for the Managing Director's office to support business development and project positioning.",
      },
    ],
  },
  {
    id: 'victopia-labs',
    role: "Founder's Office Intern",
    organization: 'Victopia Labs',
    period: 'Jan 2025 – Feb 2025',
    location: 'Chennai, India',
    bullets: [
      'Supported strategic initiatives through market research, competitor analysis, and business reporting.',
      'Assisted in preparing investor decks, performance dashboards, and tracking key business metrics.',
      'Collaborated with cross-functional teams to streamline operations and ensure timely project execution.',
    ],
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'srmist',
    institution: 'SRM Institute of Science and Technology',
    period: '2022 – 2026',
    credential: 'B.Tech in Computer Science and Engineering (Spec. in AI & ML)',
    score: 'GPA: 8.73 / 10',
  },
  {
    id: 'velammal-12',
    institution: 'Velammal Vidyalaya, Mel Ayanambakkam',
    period: '2021 – 2022',
    credential: 'Class XII',
    score: '78%',
  },
  {
    id: 'velammal-10',
    institution: 'Velammal Vidyalaya, Mel Ayanambakkam',
    period: '2019 – 2020',
    credential: 'Class X',
    score: '81%',
  },
];

export const SKILL_MODULES: SkillModule[] = [
  {
    id: 'languages-data',
    indexLabel: '01 /',
    category: 'Languages & Libraries',
    description: 'Data cleaning, analytical scripting, and relational querying for production reporting pipelines.',
    skills: [
      {
        name: 'Python',
        application: 'HiLiving AI Auditor, agentic LLM orchestration, automation scripts, and ML modeling pipelines.',
      },
      {
        name: 'SQL',
        application: 'Structured querying and KPI aggregation powering cross-departmental BI reporting.',
      },
      {
        name: 'NumPy',
        application: 'Vectorized numerical preprocessing and feature transformations for regression models.',
      },
      {
        name: 'Pandas',
        application: 'Dataframe cleaning pipelines replacing manual spreadsheet reconciliation across departments.',
      },
    ],
  },
  {
    id: 'ai-ml',
    indexLabel: '02 /',
    category: 'AI & Machine Learning',
    description: 'End-to-end intelligent systems from multimodal voice auditing to grounded LLM agents.',
    skills: [
      {
        name: 'Machine Learning',
        application: 'Ensemble regression modeling and multi-feature forecasting validated in Scopus AIP Proceedings.',
      },
      {
        name: 'Deep Learning',
        application: 'Neural network architectures fused with ensemble regressors for movie revenue estimation.',
      },
      {
        name: 'NLP',
        application: 'Multi-language query parsing across Tamil, Tanglish, and English voice/text inputs.',
      },
      {
        name: 'LLMs',
        application: 'Gemini API voice auditing, enterprise prompt frameworks, and legal drafting assistants.',
      },
      {
        name: 'Retrieval-Augmented Generation (RAG)',
        application: 'Grounded statute and procedure retrieval engine published in IJERT (2026).',
      },
    ],
  },
  {
    id: 'bi-viz',
    indexLabel: '03 /',
    category: 'BI & Visualization',
    description: 'Executive intelligence systems engineered to automate recurring operational and marketing reporting.',
    skills: [
      {
        name: 'Power BI',
        application: 'Multi-page Pre-Sales, Finance, and Enterprise HR people analytics dashboards.',
      },
      {
        name: 'MS Excel (Advanced)',
        application: 'Automated financial/operational data pipelines, SheetJS ingestion, and structured KPI models.',
      },
      {
        name: 'Dynamic Dashboards',
        application: 'React + Recharts Marketing ROI funnels and Streamlit pre-sales leaderboards.',
      },
    ],
  },
  {
    id: 'core-strengths',
    indexLabel: '04 /',
    category: 'Core Strengths',
    description: 'Strategic communication and organizational leadership bridging engineering with executives.',
    skills: [
      {
        name: 'Analytical Thinking',
        application: 'Unit-economics modeling (CPL, CPSV, CPB), market research, and competitor benchmarking.',
      },
      {
        name: 'Critical Reasoning',
        application: 'Evaluating multi-model trade-offs, research methodology, and business positioning.',
      },
      {
        name: 'Cross-Functional Communication',
        application: 'Aligning Pre-Sales, Finance, HR, and technical teams around unified BI & AI workflows.',
      },
      {
        name: 'Leadership',
        application: 'Led 1,000+ participant national symposium, 200+ member tech club, and CSI SRMIST chapter.',
      },
    ],
  },
];

export const LEADERSHIP_ROLES: LeadershipRole[] = [
  {
    id: 'whhc-secretary',
    role: 'Secretary',
    period: '2025–2026',
    organization: 'White Hat Hackers Club, SRMIST',
    impact: 'Leading club operations and technical workshops for 200+ members.',
  },
  {
    id: 'technozarre-coordinator',
    role: 'Overall Coordinator',
    period: '2025',
    organization: "Technozarre '25, WHHC",
    impact: 'Spearheaded a flagship National Level Symposium event attended by 1,000+ participants.',
  },
  {
    id: 'csi-president',
    role: 'President',
    period: '2024–2025',
    organization: 'Computer Society of India, Chennai Chapter, SRMIST',
    impact: 'Directed 10+ technical events and grew chapter membership.',
  },
  {
    id: 'srmvmun-usg',
    role: 'Under Secretary General of Sponsorship',
    period: '2024–2025',
    organization: "SRMVMUN '24",
    impact: 'Secured sponsorships and managed stakeholder relationships for a 500+ delegate MUN.',
  },
  {
    id: 'whhc-outreach',
    role: 'Joint Head of Outreach',
    period: '2024–2025',
    organization: 'White Hat Hackers Club, SRMIST',
  },
];

export const VOLUNTEERING_ROLES: VolunteeringRole[] = [
  {
    id: 'jito-chennai',
    organization: 'Jain International Trade Organisation (JITO Chennai)',
    role: 'Committee Member',
    period: '2024–Present',
    details:
      'Active committee contributor across entrepreneurship, mentorship, sports, and community networking programs in Chennai.',
    committees: [
      {
        name: 'Sports Committee',
        detail: 'Organized and coordinated events to promote fitness, teamwork, and community engagement.',
      },
      {
        name: 'Fellowship Committee',
        detail: 'Facilitated networking initiatives and strengthened member relationships through interactive programs.',
      },
      {
        name: 'JITO Business Network (JBN)',
        detail: 'Supported fostering entrepreneurial collaboration and knowledge-sharing among young professionals.',
      },
      {
        name: 'JITO Professional Forum (JPF)',
        detail: 'Engaged to promote career development, mentorship, and professional excellence within the community.',
      },
    ],
  },
  {
    id: 'salvation-army',
    organization: 'The Salvation Army (Chennai Headquarters)',
    role: 'Volunteer',
    period: 'Community Impact',
    details:
      'Taught Excel, PowerPoint, and soft skills to underprivileged students; assisted in food distribution and financial accounts management.',
  },
];

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'email',
    label: 'Email',
    value: 'prathiks783@gmail.com',
    displayValue: 'prathiks783@gmail.com',
    href: 'mailto:prathiks783@gmail.com',
    copyable: true,
  },
  {
    id: 'phone',
    label: 'Phone',
    value: '+91-8072009813',
    displayValue: '+91-8072009813',
    href: 'tel:+918072009813',
    copyable: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'https://www.linkedin.com/in/prathik-jain-3b8901292',
    displayValue: 'linkedin.com/in/prathik-jain-3b8901292',
    href: 'https://www.linkedin.com/in/prathik-jain-3b8901292',
    copyable: true,
  },
  {
    id: 'location',
    label: 'Location',
    value: 'Chennai, India',
    displayValue: 'Chennai, India',
    copyable: true,
  },
];

export const NAV_LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'publications', label: 'Publications' },
  { id: 'experience', label: 'Experience' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'contact', label: 'Contact' },
] as const;
