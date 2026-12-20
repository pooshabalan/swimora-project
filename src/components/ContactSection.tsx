import React from 'react';
import type { EnquiryContext } from '../types/contact';
import { ContactHero } from './ContactHero';
import { ContactLocation } from './ContactLocation';
import { ContactEnquiryForm } from './ContactEnquiryForm';

export interface ContactSectionProps {
  enquiryContext?: EnquiryContext;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  enquiryContext,
}) => {
  return (
    <section id="contact" className="relative scroll-mt-20">
      {/* Screen 01 — Full-screen Contact Hero */}
      <ContactHero />

      {/* Screen 02 — Pavilion Location, Operating Hours & Direct Inquiries */}
      <ContactLocation />

      {/* Screen 03 — Assessment & Enquiry Form */}
      <ContactEnquiryForm enquiryContext={enquiryContext} />
    </section>
  );
};
