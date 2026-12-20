import { SWIMORA_CONFIG } from './swimoraConfig';
import type { ProgramOption, ResponseMethod } from '../types/contact';

export const PROGRAM_OPTIONS: readonly ProgramOption[] = [
  'Junior Wave Academy (Ages 3 – 12 | Beginner to Advanced)',
  'Adult Learn & Stroke Refinement (Ages 18+ | All Skill Levels)',
  'Elite Squad & Competitive Racing (Intermediate to Advanced Competitors)',
  'Aqua Fit & Therapeutic Hydrotherapy (All Fitness Levels & Active Seniors)',
  'Open Lap & Gym Membership',
  'Private 1-on-1 Stroke Clinic',
];

export const RESPONSE_METHODS: readonly ResponseMethod[] = [
  'WhatsApp Message',
  'Phone Call',
  'Email',
];

export const CONTACT_DETAILS = SWIMORA_CONFIG.contact;
