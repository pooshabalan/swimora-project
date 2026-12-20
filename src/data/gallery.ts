import imgOlympic from '../assets/gallery/gallery-olympic-natatorium.webp';
import imgFreestyle from '../assets/gallery/gallery-freestyle-motion.webp';
import imgKids from '../assets/gallery/gallery-kids-coaching.webp';
import imgDive from '../assets/gallery/gallery-competitive-dive.webp';
import imgUnderwater from '../assets/gallery/gallery-underwater-caustics.webp';
import imgEvening from '../assets/gallery/gallery-evening-pool.webp';
import imgSpa from '../assets/gallery/gallery-spa-lockers.webp';
import imgDryland from '../assets/gallery/gallery-dryland-studio.webp';

export type GalleryCategory =
  | 'All Photographs'
  | 'Pools & Architecture'
  | 'Training & Coaching'
  | 'Wellness & Amenities';

export const GALLERY_CATEGORIES: readonly GalleryCategory[] = [
  'All Photographs',
  'Pools & Architecture',
  'Training & Coaching',
  'Wellness & Amenities',
];

export interface GalleryImageItem {
  id: string;
  title: string;
  description: string;
  category: Exclude<GalleryCategory, 'All Photographs'>;
  image: string;
  alt: string;
  pairId: string;
}

export const GALLERY_IMAGES: readonly GalleryImageItem[] = [
  {
    id: 'olympic-natatorium',
    title: 'Olympic Natatorium',
    description:
      'Panoramic view of Swimora Olympic lap pool looking out toward the horizon.',
    category: 'Pools & Architecture',
    image: imgOlympic,
    alt: 'Panoramic view of Swimora Olympic lap pool looking out toward the horizon',
    pairId: 'pair-01',
  },
  {
    id: 'freestyle-in-motion',
    title: 'Freestyle in Motion',
    description:
      'Athletic swimmer performing freestyle stroke with frozen water spray.',
    category: 'Training & Coaching',
    image: imgFreestyle,
    alt: 'Athletic swimmer performing freestyle stroke with frozen water spray',
    pairId: 'pair-01',
  },
  {
    id: 'learning-with-confidence',
    title: 'Learning with Confidence',
    description:
      'Smiling child learning to kick with swimming coach in clear indoor pool.',
    category: 'Training & Coaching',
    image: imgKids,
    alt: 'Smiling child learning to kick with swimming coach in clear indoor pool',
    pairId: 'pair-02',
  },
  {
    id: 'competitive-excellence',
    title: 'Competitive Excellence',
    description:
      'Competitive swimmer launching off starting block in natatorium.',
    category: 'Training & Coaching',
    image: imgDive,
    alt: 'Competitive swimmer launching off starting block in natatorium',
    pairId: 'pair-02',
  },
  {
    id: 'beneath-the-surface',
    title: 'Beneath the Surface',
    description:
      'Submerged view of sunlight filtering through crystal pool water bubbles.',
    category: 'Pools & Architecture',
    image: imgUnderwater,
    alt: 'Submerged view of sunlight filtering through crystal pool water bubbles',
    pairId: 'pair-03',
  },
  {
    id: 'serene-evening-laps',
    title: 'Serene Evening Laps',
    description:
      'Evening view of illuminated swimming pool with calm glowing water.',
    category: 'Pools & Architecture',
    image: imgEvening,
    alt: 'Evening view of illuminated swimming pool with calm glowing water',
    pairId: 'pair-03',
  },
  {
    id: 'spa-locker-sanctuaries',
    title: 'Spa & Locker Sanctuaries',
    description:
      'Minimalist stone spa shower suites and lockers at Swimora.',
    category: 'Wellness & Amenities',
    image: imgSpa,
    alt: 'Minimalist stone spa shower suites and lockers at Swimora',
    pairId: 'pair-04',
  },
  {
    id: 'poolside-conditioning-studio',
    title: 'Poolside Conditioning Studio',
    description:
      'Modern poolside conditioning studio overlooking the swimming pool.',
    category: 'Wellness & Amenities',
    image: imgDryland,
    alt: 'Modern poolside conditioning studio overlooking the swimming pool',
    pairId: 'pair-04',
  },
];
