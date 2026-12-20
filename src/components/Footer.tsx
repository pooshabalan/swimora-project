import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, MessageCircle, ArrowUp } from 'lucide-react';
import footerPoolImg from '../assets/footer/footer-premium-night-pool.webp';
import { SWIMORA_CONFIG } from '../data/swimoraConfig';
import {
  FOOTER_NAV_LINKS,
  FOOTER_PROGRAM_LINKS,
  type FooterNavLink,
  type FooterProgramLink,
} from '../data/footer';
import type { ProgramCategory } from '../data/programs';
import type { ProgramOption } from '../types/contact';
import { CharacterReveal } from './CharacterReveal';

export interface FooterProps {
  onNavigateSection?: (navLabel: string, sectionId: string) => void;
  onSelectProgramFilter?: (category: ProgramCategory) => void;
  onEnquireProgram?: (program?: ProgramOption, note?: string) => void;
  onBackToTop?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateSection,
  onSelectProgramFilter,
  onEnquireProgram,
  onBackToTop,
}) => {
  const { contact } = SWIMORA_CONFIG;

  const handleNavClick = (item: FooterNavLink) => {
    onNavigateSection?.(item.navLabel, item.sectionId);
    document
      .getElementById(item.sectionId)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleProgramClick = (item: FooterProgramLink) => {
    if (item.action === 'program-filter' && item.filterCategory) {
      onSelectProgramFilter?.(item.filterCategory);
      onNavigateSection?.('Programs', 'programs');
      document
        .getElementById('programs')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (item.action === 'membership') {
      onNavigateSection?.('Membership', 'membership');
      document
        .getElementById('membership')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (item.action === 'private-clinic') {
      onEnquireProgram?.(item.enquiryOption);
    }
  };

  const handleBackToTop = () => {
    onBackToTop?.();
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="relative overflow-hidden bg-[#17303c] text-white">
      {/* Full-width Edge-to-Edge Photographic Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${footerPoolImg})` }}
      />
      {/* Controlled Translucent Deep-Blue Gradient Overlay (preserves pool visibility) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-[#17303c]/80 via-[#264A5C]/60 to-[#132934]/85"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-24 sm:pb-28">
        {/* Four Horizontal Columns on Desktop (2 on Tablet, 1 on Mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 pb-12">
          {/* Column 1 — SWIMORA Branding */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4"
          >
            <button
              type="button"
              onClick={handleBackToTop}
              className="text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A3D1E8] rounded-lg cursor-pointer"
            >
              <span className="text-2xl font-black tracking-[0.08em] text-white transition-opacity duration-200 group-hover:opacity-90">
                SWIM<span className="text-[#A3D1E8]">ORA</span>
              </span>
            </button>

            <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
              State-of-the-art natatorium, Olympic-grade filtration, and
              world-class coaching for every age and aspiration.
            </p>
            <p className="text-xs sm:text-sm text-[#CCE4DC]/90 leading-relaxed">
              Every instructor at Swimora is internationally certified in
              aquatic safety, first aid, and progressive stroke mechanics.
            </p>
          </motion.div>

          {/* Column 2 — Navigation */}
          <div>
            <CharacterReveal
              text="Navigation"
              as="h3"
              className="text-sm font-extrabold tracking-[0.18em] uppercase text-[#A3D1E8] mb-4"
            />
            <ul className="space-y-2.5">
              {FOOTER_NAV_LINKS.map((item, idx) => (
                <motion.li
                  key={item.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.35, delay: 0.05 + idx * 0.04 }}
                >
                  <button
                    type="button"
                    onClick={() => handleNavClick(item)}
                    className="group relative inline-block text-left text-xs sm:text-sm font-semibold text-white/90 transition-all duration-200 hover:text-[#A3D1E8] hover:translate-x-1 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A3D1E8] rounded"
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#A3D1E8] transition-transform duration-300 group-hover:scale-x-100"
                    />
                  </button>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Aquatic Programs */}
          <div>
            <CharacterReveal
              text="Aquatic Programs"
              as="h3"
              className="text-sm font-extrabold tracking-[0.18em] uppercase text-[#A3D1E8] mb-4"
            />
            <ul className="space-y-2.5">
              {FOOTER_PROGRAM_LINKS.map((item, idx) => (
                <motion.li
                  key={item.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.35, delay: 0.05 + idx * 0.04 }}
                >
                  <button
                    type="button"
                    onClick={() => handleProgramClick(item)}
                    className="group relative inline-block text-left text-xs sm:text-sm font-semibold text-white/90 transition-all duration-200 hover:text-[#CCE4DC] hover:translate-x-1 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CCE4DC] rounded"
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#CCE4DC] transition-transform duration-300 group-hover:scale-x-100"
                    />
                  </button>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Pavilion & Admissions */}
          <div>
            <CharacterReveal
              text="Pavilion & Admissions"
              as="h3"
              className="text-sm font-extrabold tracking-[0.18em] uppercase text-[#A3D1E8] mb-4"
            />
            <ul className="space-y-3 text-xs sm:text-sm text-white/90">
              <motion.li
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: 0.06 }}
                className="flex items-start gap-2.5"
              >
                <MapPin
                  className="h-4 w-4 text-[#A3D1E8] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  Swimora Aquatic Center — Coastal Pavilion, San Francisco
                </span>
              </motion.li>

              <motion.li
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: 0.12 }}
              >
                <a
                  href={contact.phoneHref}
                  className="inline-flex items-center gap-2.5 font-semibold hover:text-[#A3D1E8] transition-colors"
                >
                  <Phone
                    className="h-4 w-4 text-[#A3D1E8] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{contact.phoneDisplay}</span>
                </a>
              </motion.li>

              <motion.li
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: 0.18 }}
              >
                <a
                  href={contact.emailHref}
                  className="inline-flex items-center gap-2.5 font-semibold hover:text-[#A3D1E8] transition-colors break-all"
                >
                  <Mail
                    className="h-4 w-4 text-[#A3D1E8] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{contact.email}</span>
                </a>
              </motion.li>

              <motion.li
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: 0.24 }}
              >
                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-lg bg-[#25D366] px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#1DB954] active:bg-[#128C7E] transition-colors"
                >
                  <MessageCircle
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>WhatsApp Admissions Desk</span>
                </a>
              </motion.li>
            </ul>
          </div>
        </div>

        {/* Lower Divider with Centered Circular Back to Top Button */}
        <div className="relative border-t border-white/20 pt-8 pb-4">
          <div className="group/top absolute left-1/2 -top-6 -translate-x-1/2">
            <span
              role="tooltip"
              className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 whitespace-nowrap rounded-lg bg-[#264A5C] border border-[#A3D1E8]/40 px-2.5 py-1 text-[11px] font-bold text-white shadow-md opacity-0 transition-opacity duration-200 group-hover/top:opacity-100 group-focus-within/top:opacity-100"
            >
              Back to Top
            </span>
            <button
              type="button"
              onClick={handleBackToTop}
              aria-label="Back to Top"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#A3D1E8]/60 bg-[#264A5C] text-[#A3D1E8] shadow-lg transition-all duration-200 hover:bg-[#A3D1E8] hover:text-[#264A5C] hover:-translate-y-1 active:scale-95 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A3D1E8]"
            >
              <ArrowUp className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Copyright and Legal Links Row */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/85 pt-2">
            <p>© 2026 Swimora Aquatics. All rights reserved.</p>
            <div className="flex items-center gap-5">
              <span
                title="Pending legal policy content"
                className="text-white/75"
              >
                Privacy Policy (Pending)
              </span>
              <span
                title="Pending membership terms content"
                className="text-white/75"
              >
                Terms of Membership (Pending)
              </span>
            </div>
          </div>
        </div>

        {/* Complete Visible Notice on Content & Placeholders */}
        <div className="mt-4 rounded-xl border border-[#A3D1E8]/25 bg-[#132934]/75 px-4 py-3 text-[11px] sm:text-xs text-white/85 leading-relaxed">
          <strong className="font-bold text-[#CCE4DC]">
            Notice on Content &amp; Placeholders:
          </strong>{' '}
          All contact phone numbers, addresses, trainer rosters, and membership
          fees on this demonstration deployment are centralized editable
          placeholders located in{' '}
          <code className="text-[#A3D1E8] font-semibold">
            src/data/swimoraConfig.ts
          </code>
          . As actual business specifications are verified, update that single
          configuration file.
        </div>
      </div>
    </footer>
  );
};
