"use client";

import { motion } from "framer-motion";
import { FadeUp, StaggerContainer, fadeUp } from "@/components/animations/motion";

const reasons = [
  {
    number: "01",
    title: "State-of-the-Art Technology",
    description:
      "We use the latest digital X-rays, rotary endodontics, and advanced sterilization protocols for superior treatment outcomes.",
  },
  {
    number: "02",
    title: "Pain-Free Experience",
    description:
      "Our gentle approach and modern anesthesia techniques ensure virtually painless procedures every single time.",
  },
  {
    number: "03",
    title: "Personalized Treatment Plans",
    description:
      "Every patient receives a customized care plan designed around their unique dental needs and goals.",
  },
  {
    number: "04",
    title: "Affordable Premium Care",
    description:
      "World-class dental care at transparent, fair pricing with flexible payment options for every budget.",
  },
  {
    number: "05",
    title: "Hygiene & Safety First",
    description:
      "International-grade sterilization and infection control protocols that exceed industry standards.",
  },
  {
    number: "06",
    title: "Warm & Welcoming Environment",
    description:
      "A modern, comfortable clinic designed to put you at ease from the moment you walk in.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section-padding bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeUp className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold text-primary tracking-widest uppercase mb-4">
            Why Choose Us
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-foreground leading-tight tracking-tight">
            The{" "}
            <span className="font-serif-italic font-medium text-primary">Difference</span>
            <br />
            You Can Feel
          </h2>
          <p className="mt-5 text-muted text-base md:text-lg leading-relaxed">
            What sets us apart is our unwavering commitment to your comfort,
            safety, and the quality of care you deserve.
          </p>
        </FadeUp>

        {/* Reasons Grid */}
        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {reasons.map((reason) => (
            <motion.div
              key={reason.number}
              variants={fadeUp}
              className="group relative p-7 md:p-8 rounded-3xl border border-border/50 hover:border-primary/15 bg-white hover:shadow-xl hover:shadow-primary/5 transition-all duration-500"
            >
              {/* Number */}
              <span className="text-5xl font-bold text-primary/8 absolute top-6 right-7 select-none group-hover:text-primary/12 transition-colors">
                {reason.number}
              </span>

              {/* Content */}
              <div className="relative">
                <h3 className="text-lg font-semibold text-foreground mb-3 pr-12">
                  {reason.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
