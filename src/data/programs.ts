import juniorWaveImg from '../assets/programs/junior-wave-academy.webp';
import adultStrokeImg from '../assets/programs/adult-stroke-refinement.webp';
import eliteSquadImg from '../assets/programs/elite-competitive-squad.webp';
import aquaFitImg from '../assets/programs/aqua-fit-wellness.webp';

export type ProgramCategory =
  | 'All Programs'
  | 'Kids & Juniors (Ages 3–12)'
  | 'Adults & Stroke Refinement'
  | 'Competitive Squads'
  | 'Aqua Fit & Wellness';

export const PROGRAM_CATEGORIES: readonly ProgramCategory[] = [
  'All Programs',
  'Kids & Juniors (Ages 3–12)',
  'Adults & Stroke Refinement',
  'Competitive Squads',
  'Aqua Fit & Wellness',
];

export interface ProgramItem {
  id: string;
  number: string;
  title: string;
  category: string;
  filterCategory: Exclude<ProgramCategory, 'All Programs'>;
  description: string;
  features: readonly string[];
  duration: string;
  pricing: string;
  schedule: string;
  image: string;
  imageAlt: string;
}

export const SWIMORA_PROGRAMS: readonly ProgramItem[] = [
  {
    id: 'junior-wave-academy',
    number: '01',
    title: 'Junior Wave Academy',
    category: 'Ages 3–12 | Beginner to Advanced',
    filterCategory: 'Kids & Juniors (Ages 3–12)',
    description:
      'A nurturing, structured curriculum building water confidence, survival fundamentals, and fluid stroke mechanics.',
    features: [
      'Safe, temperature-controlled shallow teaching basin (32°C / 90°F)',
      'Maximum 4:1 child-to-instructor ratio for individual care',
      'Certified Red Cross water safety and survival benchmarks',
      'Engaging progress milestone ribbons and report cards',
    ],
    duration: '40 minutes per session',
    pricing: 'From ₹4,999 / month',
    schedule: 'Mon / Wed / Sat cohorts (Morning & Afternoon slots)',
    image: juniorWaveImg,
    imageAlt: 'Junior Wave Academy swimming instruction at Swimora',
  },
  {
    id: 'adult-learn-stroke-refinement',
    number: '02',
    title: 'Adult Learn & Stroke Refinement',
    category: 'Ages 18+ | All Skill Levels',
    filterCategory: 'Adults & Stroke Refinement',
    description:
      'Overcome water hesitation or master efficient, fatigue-free freestyle breathing, turns, and endurance.',
    features: [
      'Dedicated adult-only quiet lane sessions',
      'Targeted video stroke analysis and breathing drills',
      'Low-impact cardiovascular conditioning and joint mobility',
      'Supportive, zero-judgment atmosphere',
    ],
    duration: '50 minutes per session',
    pricing: 'From ₹5,499 / month',
    schedule: 'Tue / Thu evenings (6:30 PM & 7:30 PM) + Sat morning',
    image: adultStrokeImg,
    imageAlt: 'Adult swimmer practising freestyle stroke refinement',
  },
  {
    id: 'elite-squad-competitive-racing',
    number: '03',
    title: 'Elite Squad & Competitive Racing',
    category: 'Intermediate to Advanced Competitors',
    filterCategory: 'Competitive Squads',
    description:
      'High-intensity periodized training, race starts, turn velocity, and threshold conditioning for competitive swimmers.',
    features: [
      '50-meter Olympic lap lane training with touch-pad timing',
      'Turn biomechanics and block explosion workshops',
      'Integrated dryland core and mobility program',
      'Personalized periodization by FINA-certified coaching staff',
    ],
    duration: '75–90 minutes per session | Squad commitment',
    pricing: 'From ₹7,499 / month',
    schedule: 'Daily early morning (5:45 AM) & late afternoon (4:30 PM)',
    image: eliteSquadImg,
    imageAlt: 'Competitive swimmer training in 50m Olympic pool',
  },
  {
    id: 'aqua-fit-therapeutic-hydrotherapy',
    number: '04',
    title: 'Aqua Fit & Therapeutic Hydrotherapy',
    category: 'All Fitness Levels & Active Seniors',
    filterCategory: 'Aqua Fit & Wellness',
    description:
      'Buoyancy-assisted resistance training, gentle joint mobilization, and cardiovascular conditioning in warm water.',
    features: [
      '90% reduction in gravitational joint stress',
      'Calming therapeutic mineral-treated warm pool',
      'Invigorating core strength, posture and lymphatic drainage',
      'Certified aquatic therapy exercise specialists',
    ],
    duration: '45 minutes per session',
    pricing: 'From ₹4,499 / month',
    schedule: 'Mon / Wed / Fri (9:00 AM & 10:30 AM)',
    image: aquaFitImg,
    imageAlt: 'Aqua Fit and therapeutic hydrotherapy session in warm pool',
  },
];
