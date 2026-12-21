import sarahImg from '../assets/trainers/sarah-jenkins.jpg';
import liamImg from '../assets/trainers/liam-davies.jpg';

export type BillingCycle = 'monthly' | 'annual';

export interface MembershipPlan {
  id: string;
  name: string;
  monthlyPrice: number;
  badge?: string;
  audience: string;
  benefits: readonly string[];
  featured?: boolean;
}

export interface TrainerProfile {
  id: string;
  name: string;
  designation: string;
  experience: string;
  specialization: string;
  credentials: readonly string[];
  description: string;
  image: string;
  imageAlt: string;
}

export const SWIMORA_CONFIG = {
  contact: {
    venueName: 'Swimora Aquatic Center — Coastal Pavilion',
    addressLine1: '1400 Marina Boulevard, Suite 100',
    addressLine2: 'San Francisco, CA 94123',
    // Approximate Marina District coordinates (San Francisco, CA 94123)
    approxCoordinates: [37.8037, -122.4368] as [number, number],
    directionsUrl:
      'https://www.openstreetmap.org/search?query=1400%20Marina%20Boulevard%2C%20San%20Francisco%2C%20CA%2094123',
    phoneDisplay: '+1 (800) 555-SWIM',
    phoneHref: 'tel:+18005557946',
    email: 'hello@swimora-aquatics.com',
    emailHref: 'mailto:hello@swimora-aquatics.com',
    whatsappUrl:
      'https://wa.me/18005557946?text=Hello%20Swimora%20team!%20I%20would%20like%20to%20enquire%20about%20your%20swimming%20programs%20and%20book%20an%20assessment.',
    whatsappBaseUrl: 'https://wa.me/18005557946',
    hours: [
      { day: 'Mon – Fri:', time: '5:30 AM — 9:30 PM' },
      { day: 'Saturday:', time: '6:30 AM — 8:30 PM' },
      { day: 'Sunday:', time: '7:00 AM — 7:00 PM' },
    ],
  },
  membershipPlans: [
    {
      id: 'aqua-lap-leisure',
      name: 'Aqua Lap & Leisure',
      monthlyPrice: 2999,
      audience: 'For independent swimmers and morning commuters.',
      benefits: [
        'Unlimited 50m and 25m lap swimming.',
        'Reserve lanes with live occupancy.',
        'Rain showers, lockers, sauna, towels and refreshments included.',
        'Save 10% on private clinics.',
      ],
    },
    {
      id: 'academy-pro',
      name: 'Academy Pro',
      monthlyPrice: 5999,
      badge: 'MOST POPULAR',
      featured: true,
      audience: 'For stroke mastery and consistent fitness.',
      benefits: [
        'Includes all Lap & Leisure benefits.',
        'Two coached sessions weekly.',
        'Monthly digital stroke analysis & priority peak-hour booking.',
        'One guest pass per month, plus complimentary Swimora cap and goggles.',
      ],
    },
    {
      id: 'elite-squad-masters',
      name: 'Elite Squad & Masters',
      monthlyPrice: 8999,
      audience: 'For triathletes, masters and competitive swimmers.',
      benefits: [
        'Includes all Academy Pro benefits.',
        'Unlimited Head Coach squad sessions & dryland studio access.',
        'Bi-weekly heart-rate and lactate profiling.',
        'Race preparation, split analysis & direct coach messaging in Swimora Athlete App.',
      ],
    },
  ] as readonly MembershipPlan[],
  trainers: [
    {
      id: 'sarah-jenkins',
      name: 'Sarah Jenkins',
      designation: 'Head Aquatic Director & Master Coach',
      experience: '14+ Years Coaching',
      specialization: 'Freestyle Biomechanics, Adult Hesitation, Olympic Pathway',
      credentials: [
        'ASCA Level 4 Certified Coach',
        'Former Division I Collegiate Swimmer',
        'Red Cross WSI & Lifeguard Instructor Trainer',
      ],
      description:
        'Sarah combines sports biomechanics with a warm, encouraging pedagogy that helps swimmers of all backgrounds unlock effortless fluidity and speed in the water.',
      image: sarahImg,
      imageAlt: 'Sarah Jenkins, Head Aquatic Director & Master Coach at Swimora',
    },
    {
      id: 'liam-davies',
      name: 'Liam Davies',
      designation: 'Senior Performance & Squad Coach',
      experience: '11+ Years Coaching',
      specialization:
        'Race Starts, Underwater Kicking Velocity, Sprint Physiology',
      credentials: [
        'FINA Level 3 International Coach',
        'Certified Strength & Conditioning Specialist (CSCS)',
        'Olympic Trials Finalist',
      ],
      description:
        'Liam mentors our competitive squads, utilizing modern video stroke analysis and dryland strength integration to produce championship qualifiers.',
      image: liamImg,
      imageAlt: 'Liam Davies, Senior Performance & Squad Coach at Swimora',
    },
  ] as readonly TrainerProfile[],
} as const;
