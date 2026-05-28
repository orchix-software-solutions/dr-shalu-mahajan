"use client";

import { motion } from "framer-motion";
import { FadeUp, StaggerContainer, fadeUp } from "@/components/animations/motion";

const services = [
  {
    title: "Root Canal Treatment",
    description: "Painless, single-sitting root canal using advanced rotary endodontics.",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2C9.5 2 7 3.5 7 6c0 2 .5 4 .5 6s-.5 4-1 6c-.3 1.2.5 2 1.5 2s1.5-.5 2-2c.5-1.5 1-2 2-2s1.5.5 2 2c.5 1.5 1 2 2 2s1.8-.8 1.5-2c-.5-2-1-4-1-6s.5-4 .5-6c0-2.5-2.5-4-5-4z" />
      </svg>
    ),
  },
  {
    title: "Cosmetic Dentistry",
    description: "Veneers, bonding, and aesthetic treatments for a picture-perfect smile.",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    title: "Dental Implants",
    description: "Permanent tooth replacement that looks and feels completely natural.",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="9" y="2" width="6" height="6" rx="1" />
        <path d="M10 8v2l-1 8h6l-1-8V8" />
        <line x1="9.5" y1="12" x2="14.5" y2="12" />
        <line x1="9.5" y1="15" x2="14.5" y2="15" />
      </svg>
    ),
  },
  {
    title: "Smile Designing",
    description: "Complete smile makeovers using digital planning and premium materials.",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <line x1="9" y1="9" x2="9.01" y2="9" strokeWidth="2" />
        <line x1="15" y1="9" x2="15.01" y2="9" strokeWidth="2" />
      </svg>
    ),
  },
  {
    title: "Teeth Whitening",
    description: "Professional whitening for a brighter, more confident smile in one visit.",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      </svg>
    ),
  },
  {
    title: "Wisdom Tooth Extraction",
    description: "Safe, quick removal with minimal downtime and no post-surgery pain.",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 5C10 5 8.5 6.5 8.5 8.5c0 1.5.5 3 .5 4.5s-.5 3-.8 4.5c-.2.9.4 1.5 1.2 1.5s1.2-.4 1.6-1.5c.4-1.2.8-1.5 1.5-1.5s1.1.3 1.5 1.5c.4 1.1.8 1.5 1.6 1.5s1.4-.6 1.2-1.5c-.3-1.5-.8-3-.8-4.5s.5-3 .5-4.5C16.5 6.5 15 5 12 5z" />
        <path d="M12 5V2M9 3l3 2M15 3l-3 2" />
      </svg>
    ),
  },
  {
    title: "Pediatric Dentistry",
    description: "Gentle, child-friendly dental care that kids actually enjoy.",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="7" r="4" />
        <path d="M5.5 21c0-4 3-7 6.5-7s6.5 3 6.5 7" />
      </svg>
    ),
  },
  {
    title: "Dental Crowns & Bridges",
    description: "Custom-made restorations to bring back your natural tooth structure.",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 20h20M5 20v-6a2 2 0 012-2h10a2 2 0 012 2v6" />
        <path d="M9 12V8a3 3 0 016 0v4" />
      </svg>
    ),
  },
  {
    title: "Braces & Aligners",
    description: "Invisible aligners and modern braces for perfectly aligned teeth.",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="9" width="18" height="6" rx="2" />
        <line x1="7" y1="9" x2="7" y2="15" />
        <line x1="12" y1="9" x2="12" y2="15" />
        <line x1="17" y1="9" x2="17" y2="15" />
      </svg>
    ),
  },
  {
    title: "Gum Treatment",
    description: "Advanced periodontal care for healthy gums and stronger teeth.",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
      </svg>
    ),
  },
  {
    title: "Dental Fillings",
    description: "Tooth-colored fillings that blend seamlessly with your natural teeth.",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    title: "Oral Surgery",
    description: "Expert surgical procedures performed with precision and patient comfort.",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    title: "Scaling & Cleaning",
    description: "Professional deep cleaning to remove plaque and keep gums healthy.",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 14.899A7 7 0 1115.71 8h1.79a4.5 4.5 0 012.5 8.242" />
        <path d="M16 14v6M8 14v6M12 16v6" />
      </svg>
    ),
  },
  {
    title: "Full Mouth Rehabilitation",
    description: "Complete restoration for patients who need extensive dental work.",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 14.899A7 7 0 1115.71 8h1.79a4.5 4.5 0 012.5 8.242" />
        <path d="M12 12v9" />
        <path d="M8 17l4-5 4 5" />
      </svg>
    ),
  },
  {
    title: "Preventive Dental Care",
    description: "Regular check-ups and treatments to prevent dental problems early.",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
  {
    title: "Digital Dental X-Rays",
    description: "Low-radiation digital imaging for accurate diagnosis and treatment.",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
  },
  {
    title: "General Dental Consultation",
    description: "Comprehensive oral examination and personalized treatment planning.",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-20 bg-white relative">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <FadeUp className="max-w-xl mb-12">
          <p
            className="text-primary text-[13px] font-semibold tracking-[0.15em] uppercase mb-3"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            Our Services
          </p>
          <h2
            className="text-3xl md:text-4xl font-light text-foreground leading-tight tracking-tight"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            Everything your smile{" "}
            <span
              className="font-medium italic text-primary"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              needs
            </span>
          </h2>
        </FadeUp>

        {/* Services Grid */}
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={fadeUp}
              className="group flex items-start gap-3.5 p-4 rounded-xl border border-transparent hover:border-border/50 hover:bg-surface/60 transition-all duration-300 cursor-default"
            >
              <div className="w-9 h-9 rounded-lg bg-primary/6 flex items-center justify-center shrink-0 text-primary group-hover:bg-primary/10 transition-colors">
                {service.icon}
              </div>
              <div className="min-w-0">
                <h3
                  className="text-[13.5px] font-semibold text-foreground leading-tight"
                  style={{ fontFamily: "var(--font-dm-sans)" }}
                >
                  {service.title}
                </h3>
                <p
                  className="text-[11.5px] text-muted leading-[1.5] mt-1"
                  style={{ fontFamily: "var(--font-dm-sans)" }}
                >
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
