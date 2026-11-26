export type WorkCategory = 'project' | 'publication';

export type DiagramType =
  | 'legal-agentic-rag'
  | 'movie-revenue-ensemble'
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

export interface VolunteeringRole {
  id: string;
  organization: string;
  role: string;
  period: string;
  details: string;
  committees?: string[];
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
  url: '/assets/aistudio/PS_RESUME_c1396f7b.pdf',
  downloadName: 'PRATHIK_S_Resume.pdf',
} as const;

export const HERO_DATA = {
  statusPill: 'OPEN TO ROLES • B.TECH CSE (AI & ML) • CHENNAI, INDIA',
  name: 'PRATHIK S',
  headline: 'Engineering AI Systems, Business Intelligence & Scalable Products.',
  subHeadline:
    'B.Tech Computer Science (AI & ML) graduate specializing in Python, SQL, Power BI, and Agentic LLM workflows—bridging technical execution with C-suite strategic decision-making.',
  highlights: [
    { value: '8.73 / 10', label: 'B.Tech CSE (AI & ML) CGPA' },
    { value: '02', label: 'Peer-Reviewed Publications' },
    { value: '1,000+', label: 'Symposium Participants Led' },
    { value: 'HiLiving & Victopia', label: 'AI & Corporate Affairs Track' },
  ],
};

export const WORK_ITEMS: WorkItem[] = [
  {
    id: 'agentic-legal-framework',
    indexLabel: '01 /',
    category: 'project',
    title: 'Agentic AI Framework for Legal Assistance & Judicial Navigation',
    subtitle: 'Autonomous RAG Orchestration & Multi-Language Legal Guidance',
    year: '2026',
    venueOrContext: 'Applied AI Engineering Project',
    techStack: ['Python', 'LLMs', 'RAG', 'Multi-Language NLP'],
    summary:
      'Built a Python-based Agentic AI chatbot leveraging Large Language Models and Retrieval-Augmented Generation (RAG) to deliver real-time legal guidance, judicial process navigation, automated document drafting, and multi-language accessibility.',
    architectureNotes: [
      'Intent-routing agent decomposes citizen queries into procedural guidance, statute lookup, or structured legal drafting tracks.',
      'Grounded Retrieval-Augmented Generation (RAG) indexes verified judicial procedures and legal templates to minimize hallucination.',
      'Multi-language NLP layer translates regional queries into legal retrieval space and returns accessible, plain-language guidance.',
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
    id: 'movie-revenue-estimation',
    indexLabel: '02 /',
    category: 'project',
    title: 'Ensemble Regression & Deep Learning for Movie Revenue Estimation',
    subtitle: 'Multi-Model Box-Office Forecasting & Stakeholder Analytics UI',
    year: '2025',
    venueOrContext: 'Predictive ML & Analytics Platform',
    techStack: ['Python', 'Deep Learning', 'Ensemble Regression', 'TMDB API'],
    summary:
      'Engineered a box-office forecasting platform integrating TMDB API data with ensemble machine learning and deep learning models across budget, genre, cast, and release-window variables, paired with an interactive stakeholder analytics UI.',
    architectureNotes: [
      'Automated TMDB API ingestion and cleaning pipeline structuring production budgets, cast profiles, genre vectors, and release-window seasonality.',
      'Hybrid predictive core combining tree-based Ensemble Regression models with a multi-layer Deep Learning network.',
      'Interactive stakeholder analytics interface enabling studio planners to simulate budget and release-window trade-offs.',
    ],
    keyOutcomes: [
      'Higher predictive stability across high-variance theatrical releases compared to single-model baselines.',
      'Decision-ready interactive UI translating regression outputs into executive revenue projections.',
      'Research accepted and published in Scopus-indexed AIP Conference Proceedings (ICCETSP, 2025).',
    ],
    diagramType: 'movie-revenue-ensemble',
    gridSpan: 'standard',
  },
  {
    id: 'pub-ijert-2026',
    indexLabel: '03 /',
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
    indexLabel: '04 /',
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
        title: 'Business Intelligence & Dashboards',
        detail:
          'Built interactive Power BI dashboards for Pre-Sales, Finance, and HR, automating weekly reporting cycles and replacing manual slide decks.',
      },
      {
        title: 'AI Strategy, Products & UI/UX',
        detail:
          'Led enterprise AI adoption across teams using structured prompt frameworks while optimizing corporate website UI and customer chatbot workflows.',
      },
      {
        title: 'Process Automation',
        detail:
          'Built Python automation scripts and Excel pipelines to clean data and accelerate cross-departmental reporting turnaround.',
      },
      {
        title: 'C-Suite Strategic Research',
        detail:
          "Executed market research and competitor analytics directly for the Managing Director's office to guide business development and project positioning.",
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
      'Supported strategic initiatives through market research, competitor analysis, and executive business reporting.',
      'Assisted in preparing investor decks, performance dashboards, and tracking core business KPIs across cross-functional teams.',
    ],
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'srmist',
    institution: 'SRM Institute of Science and Technology',
    period: '2022 – 2026',
    credential: 'B.Tech in Computer Science and Engineering (Spec. in AI & ML)',
    score: 'CGPA: 8.73 / 10',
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
    category: 'Languages & Data',
    description: 'Data cleaning, analytical scripting, and relational querying for production reporting pipelines.',
    skills: [
      {
        name: 'Python',
        application: 'Agentic LLM orchestration, automation scripts at HiLiving Projects, and ML modeling pipelines.',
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
    description: 'End-to-end intelligent systems from ensemble forecasting to grounded LLM agents.',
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
        application: 'Multi-language query parsing and accessible legal guidance synthesis.',
      },
      {
        name: 'LLMs',
        application: 'Enterprise prompt frameworks, customer chatbot optimization, and legal drafting assistants.',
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
    description: 'Executive intelligence systems engineered to automate recurring operational reporting.',
    skills: [
      {
        name: 'Power BI',
        application: 'Interactive Pre-Sales, Finance, and HR dashboards automating weekly executive reporting.',
      },
      {
        name: 'MS Excel (Advanced)',
        application: 'Automated financial/operational data pipelines and structured KPI models.',
      },
      {
        name: 'Dynamic Dashboards',
        application: 'Decision-ready visual interfaces replacing static slide decks for C-suite and founders.',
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
        application: 'Market research, competitor benchmarking, and KPI decomposition for leadership offices.',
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
        name: 'Executive Leadership',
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
    impact: 'Led operations & technical workshops for 200+ members.',
  },
  {
    id: 'technozarre-coordinator',
    role: 'Overall Coordinator',
    period: '2025',
    organization: "Technozarre '25, WHHC",
    impact: 'Spearheaded flagship National Level Symposium for 1,000+ participants.',
  },
  {
    id: 'csi-president',
    role: 'President',
    period: '2024–2025',
    organization: 'Computer Society of India, Chennai Chapter, SRMIST',
    impact: 'Directed 10+ technical events & grew chapter membership.',
  },
  {
    id: 'srmvmun-usg',
    role: 'Under Secretary General of Sponsorship',
    period: '2024–2025',
    organization: "SRMVMUN '24",
    impact: 'Secured sponsorships & managed stakeholder relations for 500+ delegates.',
  },
  {
    id: 'whhc-outreach',
    role: 'Joint Head of Outreach',
    period: '2024–2025',
    organization: 'White Hat Hackers Club, SRMIST',
    impact: 'Expanded institutional partnerships and community outreach across campus chapters.',
  },
];

export const VOLUNTEERING_ROLES: VolunteeringRole[] = [
  {
    id: 'jito-chennai',
    organization: 'Jain International Trade Organisation (JITO Chennai)',
    role: 'Committee Member',
    period: '2024–Present',
    details:
      'Active contributor across business networking, professional forums, and community fellowship initiatives in Chennai.',
    committees: [
      'Sports Committee',
      'Fellowship Committee',
      'JITO Business Network (JBN)',
      'JITO Professional Forum (JPF)',
    ],
  },
  {
    id: 'salvation-army',
    organization: 'The Salvation Army (Chennai Headquarters)',
    role: 'Volunteer',
    period: 'Community Impact',
    details:
      'Taught Excel, PowerPoint, and soft skills to underprivileged students; assisted with food distribution and financial accounts management.',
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
