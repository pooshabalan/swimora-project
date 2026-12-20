import { useState, useEffect, useRef, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProgramsSection } from './components/ProgramsSection';
import { MembershipSection } from './components/MembershipSection';
import { TrainersFacilitiesSection } from './components/TrainersFacilitiesSection';
import { GallerySection } from './components/GallerySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ScrollSwimmerTrack } from './components/ScrollSwimmerTrack';
import { WhatsAppButton } from './components/WhatsAppButton';
import { CONTACT_DETAILS } from './data/contact';
import type { EnquiryContext, ProgramOption } from './types/contact';
import type { BillingCycle } from './data/membership';
import type { ProgramCategory } from './data/programs';

const SECTION_ID_TO_LABEL: Record<string, string> = {
  home: 'Home',
  about: 'About',
  programs: 'Programs',
  membership: 'Membership',
  'trainers-facilities': 'Trainers & Facilities',
  gallery: 'Gallery',
  contact: 'Contact',
};

const PROGRAM_TITLE_TO_OPTION: Record<string, ProgramOption> = {
  'Junior Wave Academy':
    'Junior Wave Academy (Ages 3 – 12 | Beginner to Advanced)',
  'Adult Learn & Stroke Refinement':
    'Adult Learn & Stroke Refinement (Ages 18+ | All Skill Levels)',
  'Elite Squad & Competitive Racing':
    'Elite Squad & Competitive Racing (Intermediate to Advanced Competitors)',
  'Aqua Fit & Therapeutic Hydrotherapy':
    'Aqua Fit & Therapeutic Hydrotherapy (All Fitness Levels & Active Seniors)',
};

export function App() {
  const [activeSection, setActiveSection] = useState<string>('Home');
  const [isInHero, setIsInHero] = useState<boolean>(true);
  const [selectedProgramCategory, setSelectedProgramCategory] =
    useState<ProgramCategory>('All Programs');
  const [enquiryContext, setEnquiryContext] = useState<EnquiryContext>({
    triggerSeq: 0,
  });
  const suppressSpyUntilRef = useRef<number>(0);

  const handleManualNavigate = useCallback((label: string) => {
    suppressSpyUntilRef.current = performance.now() + 800;
    setActiveSection(label);
  }, []);

  const navigateToEnquiry = useCallback(
    (program?: ProgramOption, note?: string) => {
      handleManualNavigate('Contact');
      setEnquiryContext((prev) => ({
        program,
        note,
        triggerSeq: prev.triggerSeq + 1,
      }));
      document
        .getElementById('contact-enquiry')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    [handleManualNavigate]
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (performance.now() < suppressSpyUntilRef.current) return;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const label = SECTION_ID_TO_LABEL[entry.target.id];
            if (label) {
              setActiveSection(label);
            }
          }
        }
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: 0,
      }
    );

    Object.keys(SECTION_ID_TO_LABEL).forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Reliable Hero boundary detection based on actual #home element position vs navbar height
  useEffect(() => {
    const checkHeroBoundary = () => {
      const homeEl = document.getElementById('home');
      if (!homeEl) return;
      const rect = homeEl.getBoundingClientRect();
      setIsInHero(rect.bottom > 84);
    };

    checkHeroBoundary();
    window.addEventListener('scroll', checkHeroBoundary, { passive: true });
    window.addEventListener('resize', checkHeroBoundary, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkHeroBoundary);
      window.removeEventListener('resize', checkHeroBoundary);
    };
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#264A5C] text-white selection:bg-[#A3D1E8] selection:text-[#264A5C]">
      <Navbar
        activeSection={activeSection}
        isInHero={isInHero}
        onNavigate={handleManualNavigate}
        onEnquireClick={() => navigateToEnquiry()}
      />

      <ScrollSwimmerTrack />

      <main>
        <HeroSection
          onExploreClick={() => handleManualNavigate('Programs')}
          onEnquireClick={() => navigateToEnquiry()}
        />
        <AboutSection />
        <ProgramsSection
          selectedCategory={selectedProgramCategory}
          onCategoryChange={setSelectedProgramCategory}
          onEnquireClick={(title) =>
            navigateToEnquiry(PROGRAM_TITLE_TO_OPTION[title])
          }
          onWhatsAppClick={(title) => {
            const text = encodeURIComponent(
              `Hello Swimora team! I would like to enquire about the ${title} program.`
            );
            window.open(
              `${CONTACT_DETAILS.whatsappBaseUrl}?text=${text}`,
              '_blank',
              'noopener,noreferrer'
            );
          }}
        />
        <MembershipSection
          onSelectPlan={(planName: string, billing: BillingCycle) =>
            navigateToEnquiry(
              planName === 'Aqua Lap & Leisure'
                ? 'Open Lap & Gym Membership'
                : undefined,
              `Membership enquiry: ${planName} (${billing} billing)`
            )
          }
        />
        <TrainersFacilitiesSection
          onBookAssessment={() =>
            navigateToEnquiry(
              undefined,
              'Requesting a Coach Assessment Session.'
            )
          }
        />
        <GallerySection />
        <ContactSection enquiryContext={enquiryContext} />
      </main>

      <Footer
        onNavigateSection={(navLabel) => handleManualNavigate(navLabel)}
        onSelectProgramFilter={(category) => setSelectedProgramCategory(category)}
        onEnquireProgram={(program, note) => navigateToEnquiry(program, note)}
        onBackToTop={() => handleManualNavigate('Home')}
      />

      <WhatsAppButton
        onClick={() =>
          window.open(
            CONTACT_DETAILS.whatsappUrl,
            '_blank',
            'noopener,noreferrer'
          )
        }
      />
    </div>
  );
}

export default App;
