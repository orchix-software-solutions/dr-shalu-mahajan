"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, GraduationCap, Clock, Users, ArrowRight } from "lucide-react";
import { FadeUp } from "@/components/animations/motion";
import { useAppointment } from "@/components/ui/AppointmentProvider";

const highlights = [
  { icon: GraduationCap, text: "BDS, Dental Surgeon" },
  { icon: Award, text: "Specialist in Endodontics & Implantology" },
  { icon: Clock, text: "12+ Years of Clinical Experience" },
  { icon: Users, text: "5,000+ Patients Treated" },
];

const awards = [
  "Indian Health Professional Award, Pune 2017",
  "Ananya Award by Amar Ujala 2016",
  "Award of Excellence in Dentistry, Rotary Club 2016",
];

export default function About() {
  const { open: openAppointment } = useAppointment();
  return (
    <section id="about" className="py-16 md:py-20 bg-[#0f1923] relative overflow-hidden">
      {/* Subtle background accents */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-primary/5 blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-blue-500/5 blur-[100px]" />

      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 relative">
        <div className="grid lg:grid-cols-[1fr_0.85fr] gap-10 lg:gap-16 items-center">
          {/* Left — Content */}
          <div>
            <FadeUp>
              <p
                className="text-[#6aaad4] text-[13px] font-semibold tracking-[0.15em] uppercase mb-3"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                About the Doctor
              </p>
              <h2
                className="text-3xl md:text-4xl font-light text-white leading-tight tracking-tight"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                Meet{" "}
                <span
                  className="font-medium italic text-[#6aaad4]"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  Dr. Shalu Mahajan
                </span>
              </h2>

              <p
                className="mt-5 text-white/45 leading-[1.8] text-[14.5px]"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                Dr. Shalu Mahajan is a senior dental surgeon and endodontist with
                over 12 years of experience. Known across Moradabad for her gentle
                approach and honest advice, she has built a reputation for painless
                treatments and lasting results. Her clinic uses CBCT-guided
                endodontics and the latest digital dental technology to ensure
                every patient gets world-class care.
              </p>

              <p
                className="mt-3 text-white/45 leading-[1.8] text-[14.5px]"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                Whether it is a simple filling or a full mouth rehabilitation,
                Dr. Shalu takes the time to explain every step and never pushes
                unnecessary treatments. That is why thousands of families in
                Moradabad trust her with their smiles.
              </p>
            </FadeUp>

            {/* Highlights */}
            <FadeUp delay={0.15}>
              <div className="mt-7 grid grid-cols-2 gap-3">
                {highlights.map((item) => (
                  <div
                    key={item.text}
                    className="flex items-center gap-2.5 py-2"
                  >
                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                      <item.icon className="w-4 h-4 text-[#6aaad4]" />
                    </div>
                    <span
                      className="text-[12.5px] text-white/60 leading-tight"
                      style={{ fontFamily: "var(--font-dm-sans)" }}
                    >
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </FadeUp>

            {/* Awards */}
            <FadeUp delay={0.25}>
              <div className="mt-7 p-4 rounded-xl bg-white/5 border border-white/8">
                <p
                  className="text-[11px] text-[#6aaad4] font-semibold uppercase tracking-[0.12em] mb-3"
                  style={{ fontFamily: "var(--font-dm-sans)" }}
                >
                  Awards & Recognition
                </p>
                <div className="space-y-2">
                  {awards.map((award) => (
                    <div key={award} className="flex items-start gap-2">
                      <Award className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
                      <span
                        className="text-[12.5px] text-white/50 leading-tight"
                        style={{ fontFamily: "var(--font-dm-sans)" }}
                      >
                        {award}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeUp>

            {/* CTA */}
            <FadeUp delay={0.3}>
              <button
                onClick={openAppointment}
                className="group inline-flex items-center gap-2 mt-7 px-6 py-3 bg-[#3b6fd4] hover:bg-[#2f5cb8] text-white text-[13px] font-medium rounded-full transition-all duration-300 hover:gap-3 active:scale-[0.96] cursor-pointer"
              >
                Book a Consultation
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>
            </FadeUp>
          </div>

          {/* Right — Photo */}
          <FadeUp delay={0.1}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-2xl overflow-hidden aspect-[3/4]"
            >
              <Image
                src="/dr-shalu-mahajan.jpg"
                alt="Dr. Shalu Mahajan - Dental Surgeon"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
                quality={90}
              />
              {/* Subtle gradient overlay at bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f1923]/40 via-transparent to-transparent" />
            </motion.div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
