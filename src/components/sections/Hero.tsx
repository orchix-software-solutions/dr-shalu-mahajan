"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CLINIC } from "@/lib/constants";
import { useAppointment } from "@/components/ui/AppointmentProvider";

const fadeUp = (delay: number) => ({
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
  },
});

const fadeIn = (delay: number) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 1, delay, ease: [0.22, 1, 0.36, 1] as const },
  },
});

function GoogleIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18A10.96 10.96 0 001 12c0 1.77.42 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}

const trustBadges = [
  {
    label: "Personalised Care",
    icon: (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
      </svg>
    ),
  },
  {
    label: "Same-Day Appointments",
    icon: (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    label: "Advanced Digital Dentistry",
    icon: (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2C9.5 2 7 3.5 7 6c0 2 .5 4 .5 6s-.5 4-1 6c-.3 1.2.5 2 1.5 2s1.5-.5 2-2c.5-1.5 1-2 2-2s1.5.5 2 2c.5 1.5 1 2 2 2s1.8-.8 1.5-2c-.5-2-1-4-1-6s.5-4 .5-6c0-2.5-2.5-4-5-4z" />
      </svg>
    ),
  },
  {
    label: "12+ Years of Trusted Care",
    icon: (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
];

export default function Hero() {
  const { open: openAppointment } = useAppointment();
  return (
    <section
      id="home"
      className="relative h-dvh overflow-hidden bg-[#101c24]"
    >
      {/* Background Photo */}
      <motion.div
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <Image
          src="/hero-dentist.jpg"
          alt="Dr. Shalu Mahajan - Premium Dental Care"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
          quality={90}
        />
        <div className="absolute inset-0 bg-[#101c24]/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101c24]/90 via-[#101c24]/50 to-[#101c24]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101c24] via-[#101c24]/20 to-[#101c24]/40" />
      </motion.div>

      {/* Content — fills exactly 100dvh */}
      <div className="relative z-10 h-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 flex flex-col pt-20 sm:pt-24 pb-0">
        {/* Main content area */}
        <div className="flex-1 flex min-h-0">
          <div className="w-full grid lg:grid-cols-2 gap-6 lg:gap-12 items-stretch">
            {/* ===== LEFT COLUMN ===== */}
            <div className="flex flex-col justify-center">
              {/* Headline */}
              <motion.h1
                variants={fadeUp(0.3)}
                initial="hidden"
                animate="visible"
              >
                <span
                  className="block text-white font-extralight leading-[0.95]"
                  style={{
                    fontFamily: "var(--font-dm-sans)",
                    fontSize: "clamp(2rem, 6vw, 5.5rem)",
                    letterSpacing: "-0.03em",
                  }}
                >
                  Designed for
                </span>
                <span
                  className="block text-white italic font-bold leading-[0.95] mt-1"
                  style={{
                    fontFamily: "var(--font-playfair)",
                    fontSize: "clamp(2.5rem, 8vw, 7.5rem)",
                    letterSpacing: "-0.02em",
                  }}
                >
                  Confidence
                </span>
              </motion.h1>

              {/* Sub-copy */}
              <motion.p
                variants={fadeUp(0.5)}
                initial="hidden"
                animate="visible"
                className="mt-4 sm:mt-6 text-white/45 leading-[1.7] max-w-[340px] text-[13px] sm:text-[14.5px]"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                Painless treatments. Beautiful results. A dental
                experience you&apos;ll actually look forward to, right
                here in Moradabad.
              </motion.p>

              {/* CTAs */}
              <motion.div
                variants={fadeUp(0.65)}
                initial="hidden"
                animate="visible"
                className="mt-6 sm:mt-8 flex items-center gap-3"
              >
                <button
                  onClick={openAppointment}
                  className="group inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 bg-[#3b6fd4] hover:bg-[#2f5cb8] text-white text-[13px] sm:text-[14px] font-medium rounded-full transition-all duration-300 hover:gap-3 active:scale-[0.96] cursor-pointer"
                >
                  Book Appointment
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </button>
                <a
                  href={`https://wa.me/${CLINIC.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 sm:px-5 py-3 sm:py-3.5 rounded-full border border-white/12 text-white/60 hover:text-white hover:border-white/25 text-[13px] sm:text-[14px] font-medium transition-all duration-300 cursor-pointer"
                >
                  <svg className="w-4 h-4 text-green-400" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  WhatsApp
                </a>
              </motion.div>

              {/* Mobile: stats + "Our expertise" row */}
              <motion.div
                variants={fadeUp(0.8)}
                initial="hidden"
                animate="visible"
                className="lg:hidden mt-6 flex items-end justify-between"
              >
                {/* Stats */}
                <div className="flex gap-5">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <GoogleIcon className="w-4 h-4" />
                      <p className="text-white/85 font-medium text-lg tabular-nums">
                        4.9<span className="text-amber-400 ml-0.5">★</span>
                      </p>
                    </div>
                    <p className="text-white/30 uppercase tracking-[0.08em] text-[8px] mt-0.5">Google Rating</p>
                  </div>
                  <div>
                    <p className="text-white/85 font-medium text-lg tabular-nums">
                      5,000<span className="text-[#6aaad4]">+</span>
                    </p>
                    <p className="text-white/30 uppercase tracking-[0.08em] text-[8px] mt-0.5">Patients</p>
                  </div>
                </div>

                {/* "Our expertise" */}
                <div className="text-right">
                  <p
                    className="text-white/80 font-extralight leading-[0.85]"
                    style={{
                      fontFamily: "var(--font-dm-sans)",
                      fontSize: "1.8rem",
                      letterSpacing: "-0.03em",
                    }}
                  >
                    Our
                  </p>
                  <p
                    className="text-white/80 italic font-bold leading-[0.85]"
                    style={{
                      fontFamily: "var(--font-playfair)",
                      fontSize: "2.2rem",
                    }}
                  >
                    expertise
                  </p>
                </div>
              </motion.div>

              {/* Trust avatars — hidden on very small screens */}
              <motion.div
                variants={fadeUp(0.85)}
                initial="hidden"
                animate="visible"
                className="mt-5 sm:mt-8 hidden sm:flex items-center gap-4"
              >
                <div className="flex -space-x-2">
                  {[
                    "/reviews/minhajur-rahman.jpg",
                    "/reviews/pooja-aggarwal.jpg",
                    "/reviews/shaleen-sharma.jpg",
                    "/reviews/suryansh-sharma.jpg",
                  ].map((src, i) => (
                    <Image
                      key={src}
                      src={src}
                      alt="Reviewer"
                      width={32}
                      height={32}
                      className="w-8 h-8 rounded-full border-2 border-[#101c24] object-cover"
                      style={{ zIndex: 4 - i }}
                    />
                  ))}
                </div>
                <div>
                  <p className="text-white/80 text-[13px] font-medium leading-tight">Trusted by</p>
                  <p className="text-white/35 text-[11px] leading-tight">121+ verified Google reviews</p>
                </div>
              </motion.div>
            </div>

            {/* ===== RIGHT COLUMN (desktop only) ===== */}
            <div className="hidden lg:flex flex-col justify-between py-2">
              {/* Top — tagline */}
              <motion.div
                variants={fadeIn(0.5)}
                initial="hidden"
                animate="visible"
                className="text-right mt-8"
              >
                <p
                  className="text-white/85 italic leading-[1.15]"
                  style={{
                    fontFamily: "var(--font-playfair)",
                    fontSize: "clamp(1.3rem, 2vw, 2rem)",
                  }}
                >
                  Smile freely,
                  <br />
                  with confidence.
                </p>
                <p
                  className="mt-4 text-white/35 leading-[1.75] max-w-[270px] ml-auto"
                  style={{ fontFamily: "var(--font-dm-sans)", fontSize: "13px" }}
                >
                  Root canals, implants, smile makeovers
                  and more. Done gently by
                  Dr. Shalu Mahajan with care
                  you can trust.
                </p>
              </motion.div>

              {/* Middle — stats with Google icon */}
              <motion.div
                variants={fadeIn(0.75)}
                initial="hidden"
                animate="visible"
                className="flex justify-end gap-8 xl:gap-10"
              >
                {/* Google Rating with GBP icon */}
                <div className="text-right">
                  <div className="flex items-center justify-end gap-2 mb-1">
                    <GoogleIcon className="w-5 h-5" />
                    <p
                      className="text-white/85 font-medium tabular-nums"
                      style={{
                        fontFamily: "var(--font-dm-sans)",
                        fontSize: "22px",
                        letterSpacing: "-0.02em",
                      }}
                    >
                      4.9
                      <span className="text-amber-400 ml-0.5">★</span>
                    </p>
                  </div>
                  <p
                    className="text-white/30 uppercase tracking-[0.1em]"
                    style={{ fontFamily: "var(--font-dm-sans)", fontSize: "9px" }}
                  >
                    Google Rating
                  </p>
                </div>

                <div className="text-right">
                  <p
                    className="text-white/85 font-medium tabular-nums"
                    style={{
                      fontFamily: "var(--font-dm-sans)",
                      fontSize: "22px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    5,000<span className="text-[#6aaad4]">+</span>
                  </p>
                  <p
                    className="text-white/30 uppercase tracking-[0.1em] mt-1"
                    style={{ fontFamily: "var(--font-dm-sans)", fontSize: "9px" }}
                  >
                    Patients Treated
                  </p>
                </div>

                <div className="text-right">
                  <p
                    className="text-white/85 font-medium tabular-nums"
                    style={{
                      fontFamily: "var(--font-dm-sans)",
                      fontSize: "22px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    12<span className="text-[#6aaad4]">+</span>
                  </p>
                  <p
                    className="text-white/30 uppercase tracking-[0.1em] mt-1"
                    style={{ fontFamily: "var(--font-dm-sans)", fontSize: "9px" }}
                  >
                    Years Experience
                  </p>
                </div>
              </motion.div>

              {/* Bottom — "Our expertise" */}
              <motion.div
                variants={fadeUp(0.9)}
                initial="hidden"
                animate="visible"
                className="text-right"
              >
                <p
                  className="text-white/85 font-extralight leading-[0.85]"
                  style={{
                    fontFamily: "var(--font-dm-sans)",
                    fontSize: "clamp(2rem, 4.5vw, 4.2rem)",
                    letterSpacing: "-0.03em",
                  }}
                >
                  Our
                </p>
                <p
                  className="text-white/85 italic font-bold leading-[0.85]"
                  style={{
                    fontFamily: "var(--font-playfair)",
                    fontSize: "clamp(2.5rem, 5.5vw, 5rem)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  expertise
                </p>
              </motion.div>
            </div>
          </div>
        </div>

        {/* ===== BOTTOM TRUST BAR ===== */}
        <motion.div
          variants={fadeUp(1.1)}
          initial="hidden"
          animate="visible"
          className="border-t border-white/8 py-3 sm:py-4 shrink-0"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-8">
            {trustBadges.map((badge) => (
              <div key={badge.label} className="flex items-center gap-2">
                <span className="text-white/30 shrink-0">{badge.icon}</span>
                <span
                  className="text-white/40 uppercase tracking-[0.08em] font-medium"
                  style={{ fontFamily: "var(--font-dm-sans)", fontSize: "9px" }}
                >
                  {badge.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
