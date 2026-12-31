export type PageRoute =
  | 'home'
  | 'services'
  | 'practice-areas'
  | 'sectors'
  | 'about'
  | 'contact'
  | 'book'
  | 'consult';

export const ROUTE_PATHS: Record<PageRoute, string> = {
  home: '/',
  services: '/services',
  'practice-areas': '/practice-areas',
  sectors: '/sectors',
  about: '/about',
  contact: '/contact',
  book: '/book',
  consult: '/consult',
};

export const FIRM_INFO = {
  name: 'Kolade Akinyele & Associates',
  shortName: 'Kolade Akinyele',
  tagline: 'Legal Practitioners & Consultants',
  established: 2004,
  summary:
    'Legal Practitioners & Consultants delivering corporate, regulatory, and litigation counsel across Lagos, Abuja, and West Africa.',
  lagosAddress: '12 Sule Abuka Street, Off Opebi Road, Opebi, Ikeja, Lagos State.',
  abujaAddress: 'Suite 402, Heritage House, Maitama, Abuja FCT.',
  phones: '0813 492 9648 / 0818 317 8027',
  urgentDeskPhone: '+234 (0) 1 453 8925',
  email: 'chambers@koladeakinyele.com',
  hours: 'Monday–Friday, 8:30 AM – 6:00 PM',
  stats: [
    { value: '22+', label: 'Years in Practice', shortLabel: 'Years' },
    { value: '340+', label: 'Commercial Mandates', shortLabel: 'Mandates' },
    { value: '8', label: 'Core Practice Areas', shortLabel: 'Practices' },
  ],
};

export const FIRM_IMAGES = {
  servicesBanner: '/src/assets/images/banner_services_advisory_1798736986499.jpg',
  practiceAreasBanner: '/src/assets/images/banner_practice_courthouse_1798736988381.jpg',
  consultBanner: '/src/assets/images/banner_consult_brief_1798736986949.jpg',
  aboutBanner: '/src/assets/images/practice_banner_1798734856791.jpg',
  managingPartner: '/src/assets/images/managing_partner_1798734854893.jpg',
  partnerFemale: '/src/assets/images/partner_female_1798734855840.jpg',
  associateCounsel: '/src/assets/images/associate_counsel_1798734856166.jpg',
};

export interface BannerSlide {
  id: string;
  image: string;
  alt: string;
  label: string;
  caption: string;
}

/**
 * Dynamic Home Hero Banner slides — each slide uses a unique image not reused on any other page.
 * To swap in photography downloaded from pexels.com, replace the `image` string with a local path or Pexels URL.
 */
export const HOME_BANNER_SLIDES: BannerSlide[] = [
  {
    id: 'boardroom-strategy',
    image: '/src/assets/images/banner_boardroom_counsel_1798736941176.jpg',
    alt: 'Four Black African senior lawyers collaborating around a walnut boardroom table in Lagos',
    label: 'Boardroom Strategy',
    caption: 'Corporate governance and strategic counsel for boards and institutional leaders.',
  },
  {
    id: 'commercial-transactions',
    image: '/src/assets/images/banner_contract_advisory_1798736940806.jpg',
    alt: 'Black African legal partner advising executives on commercial agreements across a conference table',
    label: 'Transactions & M&A',
    caption: 'Precision structuring for mergers, acquisitions, and cross-border investments.',
  },
  {
    id: 'litigation-advocacy',
    image: '/src/assets/images/banner_legal_research_1798736943232.jpg',
    alt: 'Black African senior advocate and associate reviewing legal briefs in a wood-paneled library',
    label: 'Dispute Resolution',
    caption: 'Prepared, authoritative representation across appellate courts and arbitral panels.',
  },
  {
    id: 'trusted-counsel',
    image: '/src/assets/images/banner_executive_handshake_1798736941390.jpg',
    alt: 'Two Black African legal partners shaking hands beside tall windows overlooking Lagos at golden hour',
    label: 'Partner Stewardship',
    caption: 'Long-standing client relationships grounded in discretion and commercial clarity.',
  },
];

export const FIRM_FOUNDATION = {
  mission:
    'To deliver principled, commercially astute legal representation that protects client interests, navigates complex regulation, and creates lasting enterprise certainty across Nigeria and West Africa.',
  vision:
    'To be the counsel of choice for boards, investors, and institutions seeking integrity, courtroom authority, and cross-border transactional excellence throughout the African continent.',
  objectives: [
    {
      index: '01',
      title: 'Advance Client Certainty',
      description:
        'Translate complex statutory and regulatory frameworks into decisive, practical guidance that supports timely boardroom execution.',
    },
    {
      index: '02',
      title: 'Uphold Advocacy Excellence',
      description:
        'Maintain rigorous research, drafting discipline, and appellate preparation across high-stakes litigation and international arbitration.',
    },
    {
      index: '03',
      title: 'Deepen Sector Fluency',
      description:
        'Invest continually in specialist capability across banking, fintech, energy infrastructure, real estate, and technology law.',
    },
    {
      index: '04',
      title: 'Build Institutional Stewardship',
      description:
        'Cultivate the next generation of disciplined legal practitioners committed to ethics, responsiveness, and measurable client outcomes.',
    },
  ],
  coreValues: [
    {
      title: 'Integrity & Principle',
      description:
        'Uncompromising ethical judgment and candor in every opinion, negotiation, and courtroom appearance.',
    },
    {
      title: 'Commercial Clarity',
      description:
        'Concise, business-ready counsel anchored in economic reality rather than abstract legalism.',
    },
    {
      title: 'Rigorous Preparation',
      description:
        'Meticulous due diligence, evidence review, and drafting precision before every transaction or hearing.',
    },
    {
      title: 'Discretion & Trust',
      description:
        'Strict protection of client confidentiality, sensitive negotiations, and institutional reputation.',
    },
  ],
};

export interface PartnerProfile {
  id: string;
  name: string;
  role: string;
  shortRole: string;
  image: string;
  imageAlt: string;
  homeSummary: string;
  aboutSummary: string;
  education: string;
  admissions: string[];
  focusAreas: string[];
  recentHighlights: string[];
}

export const PARTNERS: PartnerProfile[] = [
  {
    id: 'kolade-akinyele',
    name: 'Kolade Akinyele, SAN',
    role: 'Managing Partner',
    shortRole: 'Managing Partner',
    image: FIRM_IMAGES.managingPartner,
    imageAlt: 'Kolade Akinyele, SAN, Managing Partner',
    homeSummary:
      'Leads commercial litigation, corporate restructuring, and boardroom governance mandates.',
    aboutSummary:
      'LL.B (Lagos), LL.M (London). Senior Advocate of Nigeria with 22 years in commercial litigation and arbitration.',
    education: 'LL.B (University of Lagos) · LL.M (University of London) · B.L (Nigerian Law School)',
    admissions: ['Nigerian Bar (2004)', 'Senior Advocate of Nigeria (SAN)', 'Fellow, Chartered Institute of Arbitrators'],
    focusAreas: [
      'Commercial Litigation & Arbitration',
      'Tax & Regulatory Compliance',
      'Boardroom Governance & Restructuring',
    ],
    recentHighlights: [
      'Lead counsel defending a port terminal operator in a $41M multi-party EPC construction arbitration.',
      'Advised public company boards on contested shareholder requisitions and insolvency workouts.',
    ],
  },
  {
    id: 'folake-adeyemi',
    name: 'Folake Adeyemi',
    role: 'Partner, Corporate & Finance',
    shortRole: 'Partner, Corporate & Finance',
    image: FIRM_IMAGES.partnerFemale,
    imageAlt: 'Folake Adeyemi, Partner Corporate & Finance',
    homeSummary:
      'Advises institutional investors, fintech founders, and regional banks on capital raises and M&A.',
    aboutSummary:
      'Advises institutional funds, commercial banks, and technology startups on M&A and CBN compliance.',
    education: 'LL.B (Obafemi Awolowo University) · LL.M (King’s College London) · B.L',
    admissions: ['Nigerian Bar', 'Associate, Institute of Chartered Secretaries & Administrators'],
    focusAreas: [
      'Corporate, Commercial & M&A',
      'Banking, Finance & Fintech',
      'Intellectual Property & Technology',
    ],
    recentHighlights: [
      'Structured CBN Switching & Processing licensing and a $32M Series B round for a Lagos fintech platform.',
      'Represented regional development finance lenders in syndicated industrial lending transactions.',
    ],
  },
  {
    id: 'tunde-balogun',
    name: 'Tunde Balogun',
    role: 'Senior Associate, Energy',
    shortRole: 'Senior Associate, Energy',
    image: FIRM_IMAGES.associateCounsel,
    imageAlt: 'Tunde Balogun, Senior Associate',
    homeSummary:
      'Specializes in infrastructure concessions, regulatory compliance, and cross-border commercial contracts.',
    aboutSummary:
      'Focuses on power purchase agreements, infrastructure concessions, and real estate title perfection.',
    education: 'LL.B (University of Ibadan) · LL.M Energy Law (University of Aberdeen) · B.L',
    admissions: ['Nigerian Bar', 'Member, Nigerian Gas Association Legal Committee'],
    focusAreas: [
      'Energy, Power & Infrastructure',
      'Real Estate & Construction',
      'Employment & Labour Advisory',
    ],
    recentHighlights: [
      'Co-led Nigerian law documentation for an $84M, 45MW industrial solar IPP project finance in Ogun State.',
      'Managed title due diligence and Governor’s Consent perfection for a Grade-A Ikoyi commercial tower.',
    ],
  },
];

export type PracticeCategory =
  | 'Corporate, Commercial & M&A'
  | 'Commercial Litigation & Arbitration'
  | 'Banking, Finance & Fintech'
  | 'Energy, Power & Infrastructure'
  | 'Real Estate & Construction'
  | 'Tax & Regulatory Compliance'
  | 'Intellectual Property & Technology'
  | 'Employment & Labour Law';

export interface PracticeAreaItem {
  id: string;
  title: PracticeCategory;
  shortTitle: string;
  shortDescription: string;
  description: string;
  lead: string;
  leadId: string;
  icon: 'building' | 'scale' | 'landmark' | 'zap' | 'home' | 'receipt' | 'shield' | 'users';
  consultCategory: string;
  sectorGroup: string;
  featuredOnHome?: boolean;
  mandateScopes: string[];
}

export const PRACTICE_AREAS: PracticeAreaItem[] = [
  {
    id: 'corporate-ma',
    title: 'Corporate, Commercial & M&A',
    shortTitle: 'Corporate & M&A',
    shortDescription: 'Joint ventures, private equity structuring, and corporate governance advisory.',
    description:
      'Structuring acquisitions, joint ventures, shareholder agreements, and cross-border corporate reorganizations.',
    lead: 'Folake Adeyemi',
    leadId: 'folake-adeyemi',
    icon: 'building',
    consultCategory: 'Corporate Advisory & M&A',
    sectorGroup: 'Corporate',
    featuredOnHome: true,
    mandateScopes: ['Share Purchase Agreements', 'Joint Venture Structuring', 'FCCPC Merger Clearances'],
  },
  {
    id: 'dispute-resolution',
    title: 'Commercial Litigation & Arbitration',
    shortTitle: 'Dispute Resolution',
    shortDescription: 'Commercial litigation, domestic and international arbitration, and appellate advocacy.',
    description:
      'High-value contract disputes, shareholder litigation, debt recovery, and ICC/LCIA arbitral proceedings.',
    lead: 'Kolade Akinyele, SAN',
    leadId: 'kolade-akinyele',
    icon: 'scale',
    consultCategory: 'Dispute Resolution & Arbitration',
    sectorGroup: 'Disputes',
    featuredOnHome: true,
    mandateScopes: ['Federal High Court Advocacy', 'ICC & LCIA Arbitration', 'Award Enforcement'],
  },
  {
    id: 'banking-fintech',
    title: 'Banking, Finance & Fintech',
    shortTitle: 'Banking & Fintech',
    shortDescription: 'CBN regulatory licensing, syndicated lending, and payment systems compliance.',
    description:
      'Syndicated lending, CBN payment licensing, venture debt, and capital markets compliance.',
    lead: 'Folake Adeyemi',
    leadId: 'folake-adeyemi',
    icon: 'landmark',
    consultCategory: 'Banking & Fintech Licensing',
    sectorGroup: 'Financial Services',
    featuredOnHome: true,
    mandateScopes: ['CBN Licensing Applications', 'Syndicated Credit Facilities', 'SEC Capital Market Filings'],
  },
  {
    id: 'energy-infrastructure',
    title: 'Energy, Power & Infrastructure',
    shortTitle: 'Energy & Infrastructure',
    shortDescription: 'Power purchase agreements, oil & gas licensing, and project finance.',
    description:
      'Upstream/midstream oil & gas transactions, renewable IPPs, and public-private infrastructure concessions.',
    lead: 'Tunde Balogun',
    leadId: 'tunde-balogun',
    icon: 'zap',
    consultCategory: 'Energy & Infrastructure',
    sectorGroup: 'Energy & Power',
    featuredOnHome: true,
    mandateScopes: ['Solar & Thermal PPAs', 'PIA Compliance Advisory', 'PPP Concession Structuring'],
  },
  {
    id: 'real-estate',
    title: 'Real Estate & Construction',
    shortTitle: 'Real Estate',
    shortDescription: 'Property acquisitions, title perfection, and commercial lease advisory.',
    description:
      'Commercial property acquisitions, title perfection, REIT structuring, and EPC construction contracts.',
    lead: 'Tunde Balogun',
    leadId: 'tunde-balogun',
    icon: 'home',
    consultCategory: 'Real Estate & Title Perfection',
    sectorGroup: 'Real Estate',
    mandateScopes: ['Governor’s Consent Perfection', 'Title Due Diligence', 'EPC Contract Negotiation'],
  },
  {
    id: 'tax-regulatory',
    title: 'Tax & Regulatory Compliance',
    shortTitle: 'Tax & Regulatory',
    shortDescription: 'Cross-border tax structuring, FIRS disputes, and transfer pricing.',
    description:
      'Cross-border tax structuring, FIRS dispute representation, and transfer pricing advisory.',
    lead: 'Kolade Akinyele, SAN',
    leadId: 'kolade-akinyele',
    icon: 'receipt',
    consultCategory: 'Tax & Regulatory Compliance',
    sectorGroup: 'Corporate',
    mandateScopes: ['Tax Appeal Tribunal Advocacy', 'Double Taxation Treaties', 'Regulatory Audits'],
  },
  {
    id: 'ip-technology',
    title: 'Intellectual Property & Technology',
    shortTitle: 'IP & Technology',
    shortDescription: 'Data protection, software licensing, and trademark enforcement.',
    description:
      'NDPA data privacy compliance, SaaS commercial agreements, trademark registration, and digital platform regulation.',
    lead: 'Folake Adeyemi',
    leadId: 'folake-adeyemi',
    icon: 'shield',
    consultCategory: 'Intellectual Property & Technology',
    sectorGroup: 'Telecoms & Tech',
    mandateScopes: ['NDPA Compliance Programs', 'Trademark & Patent Filing', 'Cross-Border Data Transfers'],
  },
  {
    id: 'employment-labour',
    title: 'Employment & Labour Law',
    shortTitle: 'Employment & Labour',
    shortDescription: 'Executive contracts, workforce restructuring, and NICN representation.',
    description:
      'Executive service agreements, collective bargaining advisory, redundancy planning, and National Industrial Court advocacy.',
    lead: 'Tunde Balogun',
    leadId: 'tunde-balogun',
    icon: 'users',
    consultCategory: 'Employment & Labour Law',
    sectorGroup: 'Corporate',
    mandateScopes: ['Executive Compensation Plans', 'Workplace Investigations', 'NICN Dispute Defense'],
  },
];

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  ctaLabel: string;
  targetRoute: 'consult' | 'book';
  presetCategory: string;
  icon: 'file' | 'handshake' | 'gavel' | 'shield' | 'home' | 'building';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'retainer-counsel',
    title: 'Corporate Retainer Counsel',
    subtitle: 'Ongoing Advisory',
    description:
      'Dedicated partner access for board resolutions, commercial contract review, and employment compliance.',
    ctaLabel: 'Request Retainer Brief',
    targetRoute: 'consult',
    presetCategory: 'Corporate Advisory & M&A',
    icon: 'file',
  },
  {
    id: 'transaction-structuring',
    title: 'Transaction Structuring & Due Diligence',
    subtitle: 'M&A & Investments',
    description:
      'Comprehensive legal due diligence, share purchase agreements, and regulatory closing support.',
    ctaLabel: 'Discuss Transaction',
    targetRoute: 'consult',
    presetCategory: 'Corporate Advisory & M&A',
    icon: 'handshake',
  },
  {
    id: 'litigation-arbitration',
    title: 'Litigation & Arbitration',
    subtitle: 'Court & Tribunal Advocacy',
    description:
      'Representation before the Federal High Court, appellate courts, and international arbitral panels.',
    ctaLabel: 'Book Case Review',
    targetRoute: 'book',
    presetCategory: 'Commercial Litigation & Arbitration',
    icon: 'gavel',
  },
  {
    id: 'regulatory-licensing',
    title: 'Regulatory & Licensing',
    subtitle: 'CBN, SEC & NERC',
    description:
      'End-to-end licensing applications, compliance audits, and regulator engagement across Nigeria.',
    ctaLabel: 'Consult Regulatory Team',
    targetRoute: 'consult',
    presetCategory: 'Banking & Fintech Licensing',
    icon: 'shield',
  },
  {
    id: 'real-estate-title',
    title: 'Real Estate & Title Perfection',
    subtitle: 'Property & Conveyancing',
    description:
      'Title verification, Governor’s Consent processing, commercial leases, and development agreements.',
    ctaLabel: 'Schedule Title Audit',
    targetRoute: 'book',
    presetCategory: 'Real Estate & Construction',
    icon: 'home',
  },
  {
    id: 'company-secretarial',
    title: 'Company Secretarial Services',
    subtitle: 'CAC & Board Governance',
    description:
      'Annual statutory filings, board minutes management, and subsidiary incorporation support.',
    ctaLabel: 'Request Governance Support',
    targetRoute: 'consult',
    presetCategory: 'Corporate Advisory & M&A',
    icon: 'building',
  },
];

export type SectorName =
  | 'Financial Services'
  | 'Energy & Power'
  | 'Telecoms & Tech'
  | 'Real Estate'
  | 'Dispute Resolution';

export interface MandateItem {
  id: string;
  sector: SectorName;
  year: string;
  metric: string;
  title: string;
  description: string;
  practice: string;
  lead: string;
}

export const SECTOR_CARDS: { name: Exclude<SectorName, 'Dispute Resolution'>; icon: 'landmark' | 'zap' | 'radio' | 'building' }[] = [
  { name: 'Financial Services', icon: 'landmark' },
  { name: 'Energy & Power', icon: 'zap' },
  { name: 'Telecoms & Tech', icon: 'radio' },
  { name: 'Real Estate', icon: 'building' },
];

export const REPRESENTATIVE_MANDATES: MandateItem[] = [
  {
    id: 'solar-ipp-ogun',
    sector: 'Energy & Power',
    year: '2025',
    metric: '$84M',
    title: 'Solar IPP Project Finance — Ogun State',
    description:
      'Lead Nigerian counsel to a consortium of development finance institutions on a 45MW industrial solar power purchase and security package.',
    practice: 'Energy & Infrastructure',
    lead: 'Tunde Balogun',
  },
  {
    id: 'cross-border-payment',
    sector: 'Financial Services',
    year: '2025',
    metric: 'Series B',
    title: 'Cross-Border Payment Licensing & Equity Round',
    description:
      'Advised a Lagos-headquartered fintech platform on CBN Switching & Processing licensing and $32M Series B investment documentation.',
    practice: 'Banking & Fintech',
    lead: 'Folake Adeyemi',
  },
  {
    id: 'maritime-arbitration',
    sector: 'Dispute Resolution',
    year: '2024',
    metric: 'Arbitration',
    title: 'Maritime Infrastructure EPC Arbitration',
    description:
      'Successfully defended a port terminal operator in a multi-party commercial arbitration involving $41M in construction delay claims.',
    practice: 'Commercial Litigation & Arbitration',
    lead: 'Kolade Akinyele, SAN',
  },
  {
    id: 'ikoyi-tower',
    sector: 'Real Estate',
    year: '2024',
    metric: 'Ikoyi',
    title: 'Grade-A Commercial Tower Acquisition',
    description:
      'Conducted title due diligence, SPV acquisition structuring, and Governor’s Consent perfection for an institutional real estate fund.',
    practice: 'Real Estate & Construction',
    lead: 'Tunde Balogun',
  },
  {
    id: 'telecom-fibre',
    sector: 'Telecoms & Tech',
    year: '2024',
    metric: '$28M',
    title: 'Regional Fibre Infrastructure Joint Venture',
    description:
      'Structured right-of-way concessions, NCC regulatory clearances, and shareholder governance for a pan-West African broadband rollout.',
    practice: 'Intellectual Property & Technology',
    lead: 'Folake Adeyemi',
  },
  {
    id: 'tier2-bank-syndication',
    sector: 'Financial Services',
    year: '2023',
    metric: '$65M',
    title: 'Syndicated Working Capital Facility',
    description:
      'Acted as lenders’ counsel across four commercial banks structuring onshore collateral and intercreditor agreements for an industrial group.',
    practice: 'Banking & Fintech',
    lead: 'Folake Adeyemi',
  },
];

export const APPOINTMENT_SLOTS = [
  '09:30 – 10:30 WAT',
  '11:30 – 12:30 WAT',
  '14:00 – 15:00 WAT',
  '16:00 – 17:00 WAT',
];

export const APPOINTMENT_LOCATIONS = [
  'Virtual Video Conference (Zoom / Teams)',
  'Lagos Chambers — Opebi, Ikeja',
  'Abuja Chambers — Maitama',
];

export const CONSULT_CATEGORIES = [
  'Corporate Advisory & M&A',
  'Dispute Resolution & Arbitration',
  'Banking & Fintech Licensing',
  'Energy & Infrastructure',
  'Real Estate & Title Perfection',
  'Tax & Regulatory Compliance',
  'Intellectual Property & Technology',
  'Employment & Labour Law',
];

export const FIRM_MILESTONES = [
  {
    year: '2004',
    title: 'Lagos Chambers Founded',
    description:
      'Kolade Akinyele established the practice in Ikeja, Lagos, focusing on commercial litigation and corporate governance.',
  },
  {
    year: '2019',
    title: 'Senior Advocate Conferment',
    description:
      'Kolade Akinyele conferred with the rank of Senior Advocate of Nigeria (SAN) for distinction in commercial advocacy.',
  },
  {
    year: '2025',
    title: '340+ Mandates Delivered',
    description:
      'Over two decades advising boards, development finance institutions, and high-growth enterprises across West Africa.',
  },
];
