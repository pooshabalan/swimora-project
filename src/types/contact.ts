export type ProgramOption =
  | 'Junior Wave Academy (Ages 3 – 12 | Beginner to Advanced)'
  | 'Adult Learn & Stroke Refinement (Ages 18+ | All Skill Levels)'
  | 'Elite Squad & Competitive Racing (Intermediate to Advanced Competitors)'
  | 'Aqua Fit & Therapeutic Hydrotherapy (All Fitness Levels & Active Seniors)'
  | 'Open Lap & Gym Membership'
  | 'Private 1-on-1 Stroke Clinic';

export type ResponseMethod = 'WhatsApp Message' | 'Phone Call' | 'Email';

export interface EnquiryContext {
  program?: ProgramOption;
  note?: string;
  triggerSeq: number;
}

export interface ContactFormValues {
  fullName: string;
  phoneNumber: string;
  email: string;
  program: ProgramOption | '';
  responseMethod: ResponseMethod | '';
  additionalDetails: string;
  consent: boolean;
}

export type ContactFormErrors = Partial<
  Record<keyof ContactFormValues, string>
>;
