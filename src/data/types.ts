export interface EducationEntry {
  year: string;
  degree: string;
  field?: string;
  institution: string;
  status: string;
  score?: number;
}

export interface TimelinePost {
  id: string;
  startYear: number;
  endYear: number;
  periodLabel: string;
  title: string;
  institution: string;
  location: string;
  detail: string;
  current?: boolean;
}

export type PublicationCategory =
  | 'Journal article'
  | 'Edited book chapter'
  | 'Conference proceeding';

export interface PublicationRecord {
  id: string;
  category: PublicationCategory;
  title: string;
  authors: string;
  year: number | null; // null only where source CV omits date (Proceeding #5)
  dateLabel: string;
  venue: string;
  publisher?: string;
  isbn?: string;
  issn?: string;
  pages?: string;
  level?: 'National' | 'International' | 'Scopus Indexed';
  indexed?: string;
  description: string;
  topics: string[];
  coverTone?: 'navy' | 'deep' | 'cobalt' | 'ivory';
  shortCoverTitle?: string;
  volumeTitle?: string;
}

export interface PresentedPaper {
  id: string;
  title: string;
  event: string;
  institution: string;
  date: string;
  year: number;
  level: 'National' | 'International' | 'Unspecified';
  topics: string[];
}

export interface ProgrammeEntry {
  id: string;
  kind: 'FDP' | 'Workshop' | 'Webinar' | 'Conference';
  title: string;
  programme: string;
  organiser: string;
  date: string;
  year: number;
}

export interface PatentApplication {
  id: string;
  title: string;
  applicationNumber: string;
  journalNo: string;
  year: number;
  statusLabel: 'Published Patent Application';
  description: string;
}

export interface CredentialEntry {
  title: string;
  issuer: string;
  date?: string;
  detail: string;
}

export interface RecordWallCategory {
  id: 'presented' | 'proceedings' | 'chapters' | 'journals';
  count: number;
  plus: true;
  label: string;
  shortLabel: string;
  records: RecordWallItem[];
}

export interface RecordWallItem {
  id: string;
  categoryId: RecordWallCategory['id'];
  categoryLabel: string;
  title: string;
  year: string;
  venue: string;
  identifier?: string;
}

export interface ArchiveEntry {
  id: string;
  type: string;
  title: string;
  meta: string;
  when: string;
  year?: string;
  detail?: string;
}
