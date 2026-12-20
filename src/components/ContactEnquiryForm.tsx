import React, { useState, useEffect, useRef } from 'react';
import { Send, MessageCircle, AlertCircle } from 'lucide-react';
import {
  PROGRAM_OPTIONS,
  RESPONSE_METHODS,
  CONTACT_DETAILS,
} from '../data/contact';
import type {
  ContactFormValues,
  ContactFormErrors,
  EnquiryContext,
  ProgramOption,
  ResponseMethod,
} from '../types/contact';
import { ContactBubbleBackground } from './ContactBubbleBackground';
import { CharacterReveal } from './CharacterReveal';

export interface ContactEnquiryFormProps {
  enquiryContext?: EnquiryContext;
}

const INITIAL_VALUES: ContactFormValues = {
  fullName: '',
  phoneNumber: '',
  email: '',
  program: '',
  responseMethod: '',
  additionalDetails: '',
  consent: false,
};

function validateForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  }

  const cleanedPhone = values.phoneNumber.replace(/[\s\-().]/g, '');
  if (!cleanedPhone || !/^\+?[0-9]{7,15}$/.test(cleanedPhone)) {
    errors.phoneNumber =
      'Please enter a valid phone number (7–15 digits, optional +).';
  }

  if (
    !values.email.trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())
  ) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.program) {
    errors.program = 'Please select a program of interest.';
  }

  if (!values.responseMethod) {
    errors.responseMethod = 'Please choose a preferred response method.';
  }

  if (!values.consent) {
    errors.consent =
      'Please confirm consent to receive Swimora communications.';
  }

  return errors;
}

export const ContactEnquiryForm: React.FC<ContactEnquiryFormProps> = ({
  enquiryContext,
}) => {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [validatedReady, setValidatedReady] = useState(false);
  const [isInViewport, setIsInViewport] = useState(false);

  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsInViewport(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Sync incoming enquiry context from Navbar / Hero / Programs / Membership / Trainers
  useEffect(() => {
    if (!enquiryContext || enquiryContext.triggerSeq === 0) return;

    setValues((prev) => ({
      ...prev,
      program: enquiryContext.program ?? prev.program,
      additionalDetails: enquiryContext.note
        ? prev.additionalDetails
          ? prev.additionalDetails
          : enquiryContext.note
        : prev.additionalDetails,
    }));
    setValidatedReady(false);
  }, [enquiryContext]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setValidatedReady(true);
    } else {
      setValidatedReady(false);
    }
  };

  const buildConfirmedWhatsAppHref = (): string => {
    const lines = [
      'Hello Swimora team! I would like to submit an enquiry:',
      `Name: ${values.fullName.trim()}`,
      `Phone: ${values.phoneNumber.trim()}`,
      `Email: ${values.email.trim()}`,
      `Program: ${values.program}`,
      `Preferred Response: ${values.responseMethod}`,
      values.additionalDetails.trim()
        ? `Details: ${values.additionalDetails.trim()}`
        : '',
    ]
      .filter(Boolean)
      .join('\n');

    return `${CONTACT_DETAILS.whatsappBaseUrl}?text=${encodeURIComponent(lines)}`;
  };

  const inputBaseClass =
    'w-full h-10 rounded-xl border border-[#A3D1E8]/30 bg-[#264A5C]/35 px-3 py-1.5 text-sm text-white placeholder:text-white/50 transition-colors focus:border-[#A3D1E8] focus:outline-none focus:ring-1 focus:ring-[#A3D1E8]';

  return (
    <div
      id="contact-enquiry"
      ref={sectionRef}
      className="relative scroll-mt-20 overflow-hidden bg-gradient-to-b from-[#264A5C] via-[#1f3d4c] to-[#17303c] pt-20 pb-16 sm:pt-24 sm:pb-20 compact-viewport-section text-white"
    >
      <ContactBubbleBackground isPaused={!isInViewport} />

      <div className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column (~33%): Animated Typography */}
          <div className="lg:col-span-4 space-y-3">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-black leading-[1.08] tracking-tight">
              <CharacterReveal
                text="Begin Your"
                as="span"
                className="block text-white"
              />
              <CharacterReveal
                text="Aquatic Journey"
                as="span"
                className="block text-[#A3D1E8]"
              />
            </h2>

            <p className="text-sm sm:text-base text-white/85 leading-relaxed">
              Speak with an aquatic advisor, book an introductory swimming
              assessment, or tour our Olympic natatorium.
            </p>
          </div>

          {/* Right Column (~67%): Compact Assessment & Enquiry Form */}
          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-[#A3D1E8]/25 bg-[#193340]/85 p-5 sm:p-6 shadow-xl">
              <div className="mb-3.5">
                <h3 className="text-lg sm:text-xl font-black text-white mb-0.5">
                  Book an Assessment or Enquire
                </h3>
                <p className="text-xs text-[#A3D1E8]/90 leading-snug">
                  Complete the details below and an aquatic counselor will
                  connect with you within 24 business hours.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-2.5">
                {/* Row 01: Full Name | Phone Number */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-full-name"
                      className="block text-xs font-bold uppercase tracking-wider text-[#A3D1E8] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-full-name"
                      type="text"
                      value={values.fullName}
                      onChange={(e) => {
                        setValues({ ...values, fullName: e.target.value });
                        if (errors.fullName)
                          setErrors({ ...errors, fullName: undefined });
                      }}
                      placeholder="Your full name"
                      className={inputBaseClass}
                      aria-invalid={Boolean(errors.fullName)}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-[#CCE4DC]" role="alert">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-bold uppercase tracking-wider text-[#A3D1E8] mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={values.phoneNumber}
                      onChange={(e) => {
                        setValues({ ...values, phoneNumber: e.target.value });
                        if (errors.phoneNumber)
                          setErrors({ ...errors, phoneNumber: undefined });
                      }}
                      placeholder="+1 (555) 000-0000"
                      className={inputBaseClass}
                      aria-invalid={Boolean(errors.phoneNumber)}
                    />
                    {errors.phoneNumber && (
                      <p className="mt-1 text-xs text-[#CCE4DC]" role="alert">
                        {errors.phoneNumber}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 02: Email Address | Program of Interest */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-bold uppercase tracking-wider text-[#A3D1E8] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={values.email}
                      onChange={(e) => {
                        setValues({ ...values, email: e.target.value });
                        if (errors.email)
                          setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="you@example.com"
                      className={inputBaseClass}
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-[#CCE4DC]" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-program"
                      className="block text-xs font-bold uppercase tracking-wider text-[#A3D1E8] mb-1.5"
                    >
                      Program of Interest *
                    </label>
                    <select
                      id="contact-program"
                      value={values.program}
                      onChange={(e) => {
                        setValues({
                          ...values,
                          program: e.target.value as ProgramOption | '',
                        });
                        if (errors.program)
                          setErrors({ ...errors, program: undefined });
                      }}
                      className={`${inputBaseClass} bg-[#1e3d4c]`}
                      aria-invalid={Boolean(errors.program)}
                    >
                      <option value="">Select a program</option>
                      {PROGRAM_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#264A5C]">
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.program && (
                      <p className="mt-1 text-xs text-[#CCE4DC]" role="alert">
                        {errors.program}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 03: Preferred Response Method (full width) */}
                <div>
                  <label
                    htmlFor="contact-response-method"
                    className="block text-xs font-bold uppercase tracking-wider text-[#A3D1E8] mb-1.5"
                  >
                    Preferred Response Method *
                  </label>
                  <select
                    id="contact-response-method"
                    value={values.responseMethod}
                    onChange={(e) => {
                      setValues({
                        ...values,
                        responseMethod: e.target.value as ResponseMethod | '',
                      });
                      if (errors.responseMethod)
                        setErrors({ ...errors, responseMethod: undefined });
                    }}
                    className={`${inputBaseClass} bg-[#1e3d4c]`}
                    aria-invalid={Boolean(errors.responseMethod)}
                  >
                    <option value="">Select response method</option>
                    {RESPONSE_METHODS.map((method) => (
                      <option
                        key={method}
                        value={method}
                        className="bg-[#264A5C]"
                      >
                        {method}
                      </option>
                    ))}
                  </select>
                  {errors.responseMethod && (
                    <p className="mt-1 text-xs text-[#CCE4DC]" role="alert">
                      {errors.responseMethod}
                    </p>
                  )}
                </div>

                {/* Row 04: Additional Details (Optional) */}
                <div>
                  <label
                    htmlFor="contact-details"
                    className="block text-xs font-bold uppercase tracking-wider text-[#A3D1E8] mb-1.5"
                  >
                    Additional Details or Swimming Background (Optional)
                  </label>
                  <textarea
                    id="contact-details"
                    rows={2}
                    value={values.additionalDetails}
                    onChange={(e) =>
                      setValues({
                        ...values,
                        additionalDetails: e.target.value,
                      })
                    }
                    placeholder="Share swimmer age, current comfort level, or preferred days..."
                    className="w-full h-[64px] rounded-xl border border-[#A3D1E8]/30 bg-[#264A5C]/35 px-3 py-2 text-sm text-white placeholder:text-white/50 transition-colors focus:border-[#A3D1E8] focus:outline-none focus:ring-1 focus:ring-[#A3D1E8]"
                  />
                </div>

                {/* Row 05: Consent Checkbox */}
                <div>
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={values.consent}
                      onChange={(e) => {
                        setValues({ ...values, consent: e.target.checked });
                        if (errors.consent)
                          setErrors({ ...errors, consent: undefined });
                      }}
                      className="mt-1 h-4 w-4 rounded border-[#A3D1E8]/50 accent-[#A3D1E8]"
                      aria-invalid={Boolean(errors.consent)}
                    />
                    <span className="text-xs text-white/85 leading-relaxed">
                      I agree to receive communications regarding Swimora
                      swimming programs, cohort assessments, and facility
                      updates.
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="mt-1 text-xs text-[#CCE4DC]" role="alert">
                      {errors.consent}
                    </p>
                  )}
                </div>

                {/* Row 06: Submit Button */}
                <button
                  type="submit"
                  className="group w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#A3D1E8] px-6 py-3 text-sm font-black text-[#264A5C] shadow-md transition-all duration-200 hover:bg-[#CCE4DC] hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Submit Enquiry &amp; Book Assessment</span>
                  <Send
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </form>

              {/* Honest Frontend-Only Submission Notice & Explicit WhatsApp Handoff */}
              {validatedReady && (
                <div
                  role="status"
                  className="mt-4 rounded-xl border border-[#CCE4DC]/45 bg-[#264A5C]/80 p-4 text-xs sm:text-sm space-y-2.5"
                >
                  <div className="flex items-start gap-2 text-[#CCE4DC]">
                    <AlertCircle
                      className="h-4 w-4 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="font-semibold leading-relaxed">
                      Your details are validated, and online form submission is
                      not yet connected to a backend service. To send your
                      enquiry directly now, confirm below to open WhatsApp with
                      your entered details.
                    </p>
                  </div>
                  <a
                    href={buildConfirmedWhatsAppHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-2 text-xs font-extrabold text-white shadow-sm transition-colors hover:bg-[#1DB954] active:bg-[#128C7E]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Confirm &amp; Open WhatsApp Enquiry</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
