import olympicNatatoriumImg from '../assets/facilities/olympic-natatorium.webp';
import hydroWellnessImg from '../assets/facilities/hydro-wellness-basin.webp';
import spaLockersImg from '../assets/facilities/spa-locker-sanctuaries.webp';
import drylandStudioImg from '../assets/facilities/dryland-conditioning-studio.webp';

export interface FacilityItem {
  id: string;
  number: string;
  title: string;
  specifications: string;
  description: string;
  features: readonly string[];
  image: string;
  imageAlt: string;
}

export const SWIMORA_FACILITIES: readonly FacilityItem[] = [
  {
    id: 'olympic-natatorium',
    number: '01',
    title: '50-Meter Olympic Standard Natatorium',
    specifications:
      '10 Lanes | 2.0m Uniform Depth | 26.5°C (80°F) Competition Spec',
    description:
      'Designed for elite training with anti-turbulence lane dividers, high-visibility ceramic tiles and acoustic timber ceilings.',
    features: [
      'Dual ozone and UV purification for low-chloramine water.',
      'Colorado Time Systems digital touchpads.',
      'Diffuse, non-glare daylight skylights.',
    ],
    image: olympicNatatoriumImg,
    imageAlt: '50-Meter Olympic Standard Natatorium at Swimora',
  },
  {
    id: 'hydro-wellness-basin',
    number: '02',
    title: 'Heated Teaching & Hydro-Wellness Basin',
    specifications:
      '0.8–1.3m Graduated Depth | 32°C (89.6°F) Constant Temperature',
    description:
      "A soothing warm-water environment for children's first strokes, adult beginners and therapeutic aqua-aerobics recovery.",
    features: [
      'Built-in underwater teaching and resting ledges.',
      'Warm water reduces chills and tension.',
      'ADA-accessible ramp and pool lift.',
    ],
    image: hydroWellnessImg,
    imageAlt: 'Heated Teaching and Hydro-Wellness Basin at Swimora',
  },
  {
    id: 'spa-locker-sanctuaries',
    number: '03',
    title: 'Spa-Grade Shower & Locker Sanctuaries',
    specifications: 'Private Rainforest Shower Cabins | Teak Changing Suites',
    description:
      'Immaculately maintained facilities with organic botanical amenities, high-velocity suit dryers, vanity mirrors and secure digital lockers.',
    features: [
      'Keyless RFID-access lockers.',
      'Eucalyptus steam room and cedar dry sauna.',
      'Complimentary fresh towel service.',
    ],
    image: spaLockersImg,
    imageAlt: 'Spa-Grade Shower and Locker Sanctuaries at Swimora',
  },
  {
    id: 'dryland-conditioning-studio',
    number: '04',
    title: 'Poolside Dryland Conditioning Studio',
    specifications: 'Functional Athletic Floor | Poolside Panoramic Glass',
    description:
      'A specialized conditioning gym with swim benches, TRX resistance bands, medicine balls and core stabilization equipment for developing swimming power.',
    features: [
      'Swimmer-specific scapular and rotator cuff stations.',
      'Stretching and foam-rolling mobility zone.',
      'Panoramic deck-level pool views.',
    ],
    image: drylandStudioImg,
    imageAlt: 'Poolside Dryland Conditioning Studio at Swimora',
  },
];
