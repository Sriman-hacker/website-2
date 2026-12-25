import type { EducationEntry, TimelinePost } from './types';

export const SITE_URL = 'https://harikesavan-journal.vercel.app';
export const CV_PDF_PATH = '/cv/Bio-Data-of-D-Harikesavan.pdf';

export const PROFILE = {
  name: 'D. Harikesavan',
  nameLines: ['D.', 'Harikesavan'] as const,
  monogram: 'H',
  designation: 'Ph.D. Scholar (Full Time) in Commerce',
  institution: 'Presidency College, Chennai',
  qualifications: ['B.Com. (CS)', 'M.Com. (General)', 'Ph.D. (Pursuing)'],
  email: 'harikesavanvenus@gmail.com',
  orcid: 'https://orcid.org/0009-0004-2474-6867',
  orcidId: '0009-0004-2474-6867',
  scholar: 'https://scholar.google.com/citations?user=uKd76lgAAAAJ',
  sites: 'https://sites.google.com/view/dharikesavan',
  heroSentence:
    'Doctoral commerce researcher exploring financial literacy, fintech, artificial intelligence in accounting, corporate governance and GST compliance.',
  profileParagraph:
    'I am D. Harikesavan, a full-time Ph.D. Scholar in the Department of Commerce at Presidency College, Chennai. Trained in Corporate Secretaryship and General Commerce at D.G. Vaishnav College, my research examines how digital finance, artificial intelligence, corporate governance and indirect tax reform shape contemporary Indian business and financial inclusion.',
  heroPhoto: '/img/harikesavan-hero.webp',
  aboutPhoto: '/img/harikesavan-about.webp',
  photoAlt: 'Portrait of D. Harikesavan in a burgundy shirt',
  membership: 'Life Member, Social Science Researchers Association (SSRA), Chennai',
};

export const CHAPTER_LINKS = [
  { id: 'profile', label: 'Profile', num: '01' },
  { id: 'education', label: 'Education', num: '02' },
  { id: 'experience', label: 'Academic journey', num: '03' },
  { id: 'research', label: 'Research index', num: '04' },
  { id: 'record-wall', label: 'Record Wall', num: '05' },
  { id: 'publications-preview', label: 'Publications', num: '06' },
  { id: 'books', label: 'Edited volumes', num: '07' },
  { id: 'conferences', label: 'Conferences', num: '08' },
  { id: 'activities', label: 'Patents & credentials', num: '09' },
  { id: 'expertise', label: 'Expertise', num: '10' },
  { id: 'cv-preview', label: 'Curriculum vitae', num: '11' },
  { id: 'contact', label: 'Contact', num: '12' },
];

export const EDUCATION: EducationEntry[] = [
  {
    year: 'Pursuing',
    degree: 'Ph.D. (Full Time)',
    field: 'Commerce',
    institution: 'Presidency College, Chennai',
    status: 'Doctoral research (in progress)',
  },
  {
    year: '2026',
    degree: 'M.Com. (General)',
    field: 'Commerce',
    institution: 'D.G. Vaishnav College, Chennai',
    status: 'First Class',
    score: 73.0,
  },
  {
    year: '2024',
    degree: 'B.Com. (CS)',
    field: 'Commerce',
    institution: 'D.G. Vaishnav College, Chennai',
    status: 'First Class',
    score: 66.64,
  },
  {
    year: '2021',
    degree: 'HSE — 2nd Year',
    field: 'Commerce',
    institution: 'Bharathidhasanar MHSS, Arakonnam',
    status: 'Higher Secondary',
    score: 89.46,
  },
  {
    year: '2020',
    degree: 'HSE — 1st Year',
    field: 'Commerce',
    institution: 'Bharathidhasanar MHSS, Arakonnam',
    status: 'Higher Secondary',
    score: 78.8,
  },
  {
    year: '2019',
    degree: 'SSLC',
    institution: 'Sudandira MHSS, Tiruttani',
    status: 'Secondary School',
    score: 80.2,
  },
];

/**
 * Academic tenure timeline drawn proportionally across 2019–2027.
 * Strictly uses verified study/doctoral periods from the CV PDF — no invented employment roles.
 */
export const TIMELINE_POSTS: TimelinePost[] = [
  {
    id: 'hse',
    startYear: 2019,
    endYear: 2021,
    periodLabel: '2019–2021',
    title: 'Higher Secondary — Commerce',
    institution: 'Bharathidhasanar MHSS',
    location: 'Arakonnam',
    detail: 'Completed HSE 1st Year (78.8%, 2020) and HSE 2nd Year (89.46%, 2021) in the Commerce stream.',
  },
  {
    id: 'bcom',
    startYear: 2021,
    endYear: 2024,
    periodLabel: '2021–2024',
    title: 'B.Com. (Corporate Secretaryship)',
    institution: 'D.G. Vaishnav College',
    location: 'Chennai',
    detail:
      'Graduated First Class (66.64%). Began presenting papers at international and national conferences, published two patent applications (2023), and published in conference proceedings.',
  },
  {
    id: 'mcom',
    startYear: 2024,
    endYear: 2026,
    periodLabel: '2024–2026',
    title: 'M.Com. (General)',
    institution: 'D.G. Vaishnav College',
    location: 'Chennai',
    detail:
      'Graduated First Class (73.00%). Published in Southern Economist (Aug. 2024), Scopus-indexed YMER Journal (Dec. 2025), edited book chapters and conference proceedings.',
  },
  {
    id: 'phd',
    startYear: 2026,
    endYear: 2027.1,
    periodLabel: '2026–Present',
    title: 'Ph.D. Scholar (Full Time)',
    institution: 'Presidency College',
    location: 'Chennai',
    detail:
      'Full-time doctoral research in the Department of Commerce, continuing empirical scholarship in digital finance, fintech, AI in commerce and GST compliance.',
    current: true,
  },
];

export const EXPERTISE_GROUPS = [
  {
    heading: 'Research foundations',
    items: [
      'Research methodology and study design',
      'Sample size determination and questionnaire validation',
      'Academic writing and scholarly publication',
      'Citation management (ORCID & Google Scholar workflows)',
    ],
  },
  {
    heading: 'Quantitative analysis',
    items: [
      'Statistical analysis using SPSS',
      'Open-source statistical analysis using JASP',
      'Business data analysis in Microsoft Excel',
      'Data interpretation and empirical reporting',
    ],
  },
  {
    heading: 'Commerce & accounting practice',
    items: [
      'Computerized accounting with Tally ERP 9',
      'Corporate governance and sustainability analysis',
      'GST compliance and indirect taxation studies',
      'Digital banking, fintech and financial literacy',
    ],
  },
  {
    heading: 'Digital & technical credentials',
    items: [
      'AI tools and generative AI for research workflows',
      'Senior Grade Typewriting (English) — Distinction',
      'Junior Grade Typewriting (Tamil) — First Class',
      'Junior Grade Typewriting (English) — Second Class',
    ],
  },
];
