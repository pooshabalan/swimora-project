import type { ProgramCategory } from './programs';
import type { ProgramOption } from '../types/contact';

export interface FooterNavLink {
  label: string;
  navLabel: string;
  sectionId: string;
}

export interface FooterProgramLink {
  label: string;
  action: 'program-filter' | 'membership' | 'private-clinic';
  filterCategory?: ProgramCategory;
  enquiryOption?: ProgramOption;
}

export const FOOTER_NAV_LINKS: readonly FooterNavLink[] = [
  { label: 'Home', navLabel: 'Home', sectionId: 'home' },
  { label: 'About Swimora', navLabel: 'About', sectionId: 'about' },
  { label: 'Swimming Programs', navLabel: 'Programs', sectionId: 'programs' },
  {
    label: 'Membership & Pricing',
    navLabel: 'Membership',
    sectionId: 'membership',
  },
  {
    label: 'Trainers & Facilities',
    navLabel: 'Trainers & Facilities',
    sectionId: 'trainers-facilities',
  },
  { label: 'Visual Gallery', navLabel: 'Gallery', sectionId: 'gallery' },
  { label: 'Contact & Admissions', navLabel: 'Contact', sectionId: 'contact' },
];

export const FOOTER_PROGRAM_LINKS: readonly FooterProgramLink[] = [
  {
    label: 'Junior Wave Academy',
    action: 'program-filter',
    filterCategory: 'Kids & Juniors (Ages 3–12)',
  },
  {
    label: 'Adult Learn & Stroke Refinement',
    action: 'program-filter',
    filterCategory: 'Adults & Stroke Refinement',
  },
  {
    label: 'Elite Squad & Competitive Racing',
    action: 'program-filter',
    filterCategory: 'Competitive Squads',
  },
  {
    label: 'Aqua Fit & Therapeutic Hydrotherapy',
    action: 'program-filter',
    filterCategory: 'Aqua Fit & Wellness',
  },
  {
    label: 'Open Lap Memberships',
    action: 'membership',
  },
  {
    label: 'Private Stroke Analysis',
    action: 'private-clinic',
    enquiryOption: 'Private 1-on-1 Stroke Clinic',
  },
];
