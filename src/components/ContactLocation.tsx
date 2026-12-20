import React, { useEffect, useRef, useState, lazy, Suspense } from 'react';
import { motion } from 'motion/react';
import { MapPin, Clock, Phone, Mail, MessageCircle } from 'lucide-react';
import { CONTACT_DETAILS } from '../data/contact';
import { CharacterReveal } from './CharacterReveal';

const LazyContactMap = lazy(() =>
  import('./ContactMap').then((mod) => ({ default: mod.ContactMap }))
);

export const ContactLocation: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoadMap, setShouldLoadMap] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || shouldLoadMap) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px 0px', threshold: 0 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoadMap]);

  return (
    <div
      id="contact-location"
      ref={sectionRef}
      className="relative scroll-mt-20 bg-[#CCE4DC] py-16 sm:py-20 text-[#264A5C]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Heading */}
        <div className="text-center mb-10 sm:mb-12">
          <CharacterReveal
            text="Pavilion Location & Hours"
            as="h2"
            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black tracking-tight text-[#264A5C]"
          />
        </div>

        {/* 50/50 Horizontal Desktop Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Side: Interactive Location Map */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            {shouldLoadMap ? (
              <Suspense
                fallback={
                  <div className="h-[300px] sm:h-[340px] w-full rounded-2xl border border-[#264A5C]/20 bg-[#A3D1E8]/30 flex items-center justify-center text-sm font-bold text-[#264A5C]">
                    Loading interactive map...
                  </div>
                }
              >
                <LazyContactMap />
              </Suspense>
            ) : (
              <div className="h-[300px] sm:h-[340px] w-full rounded-2xl border border-[#264A5C]/20 bg-[#A3D1E8]/30 flex items-center justify-center text-sm font-bold text-[#264A5C]">
                Interactive Map — Marina District, San Francisco
              </div>
            )}
          </motion.div>

          {/* Right Side: Address, Operating Hours & Direct Inquiries */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Aquatic Center Address */}
            <div className="flex items-start gap-3.5 pb-5 border-b border-[#264A5C]/15">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#264A5C]/10 text-[#264A5C]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#264A5C]/75 mb-1">
                  Aquatic Center Address
                </h3>
                <p className="text-base sm:text-lg font-extrabold text-[#264A5C]">
                  {CONTACT_DETAILS.venueName}
                </p>
                <p className="text-sm text-[#1e3b4a]">
                  {CONTACT_DETAILS.addressLine1}
                </p>
                <p className="text-sm text-[#1e3b4a]">
                  {CONTACT_DETAILS.addressLine2}
                </p>
              </div>
            </div>

            {/* Operating & Lap Hours */}
            <div className="flex items-start gap-3.5 pb-5 border-b border-[#264A5C]/15">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#264A5C]/10 text-[#264A5C]">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="w-full">
                <h3 className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#264A5C]/75 mb-2">
                  Operating &amp; Lap Hours
                </h3>
                <ul className="space-y-1.5 text-sm">
                  {CONTACT_DETAILS.hours.map((row) => (
                    <li
                      key={row.day}
                      className="flex flex-wrap justify-between gap-2 text-[#1e3b4a]"
                    >
                      <span className="font-extrabold text-[#264A5C]">
                        {row.day}
                      </span>
                      <span className="font-semibold">{row.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Direct Inquiries */}
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#264A5C]/10 text-[#264A5C]">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                <h3 className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#264A5C]/75">
                  Direct Inquiries
                </h3>
                <div className="flex flex-col gap-1.5 text-sm sm:text-base">
                  <a
                    href={CONTACT_DETAILS.phoneHref}
                    className="inline-flex items-center gap-2 font-bold text-[#264A5C] hover:underline"
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{CONTACT_DETAILS.phoneDisplay}</span>
                  </a>
                  <a
                    href={CONTACT_DETAILS.emailHref}
                    className="inline-flex items-center gap-2 font-bold text-[#264A5C] hover:underline"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{CONTACT_DETAILS.email}</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Compact Horizontal WhatsApp Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 sm:mt-10 rounded-2xl border border-[#264A5C]/20 bg-white/65 px-5 py-4 sm:px-7 sm:py-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
        >
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-baseline gap-x-2.5">
              <h3 className="text-base sm:text-lg font-black text-[#264A5C]">
                Prefer Instant Chat?
              </h3>
              <span className="text-xs sm:text-sm font-bold text-[#264A5C]/80">
                Get program cohort updates directly via WhatsApp
              </span>
            </div>
            <p className="mt-1 text-xs sm:text-sm text-[#1e3b4a] leading-relaxed">
              Our admissions coordinator is available on WhatsApp to answer
              questions regarding class schedules, trial bookings, and coach
              availability.
            </p>
          </div>

          <a
            href={CONTACT_DETAILS.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-[#1DB954] hover:-translate-y-0.5 active:scale-[0.98] active:bg-[#128C7E]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Launch WhatsApp Conversation</span>
          </a>
        </motion.div>
      </div>
    </div>
  );
};
