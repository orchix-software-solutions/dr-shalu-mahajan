"use client";

import { motion } from "framer-motion";
import { TESTIMONIALS } from "@/lib/constants";
import { StarIcon, QuoteIcon } from "@/components/ui/icons";
import { FadeUp, StaggerContainer, fadeUp } from "@/components/animations/motion";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="section-padding relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#f0f9ff] via-white to-[#ecfeff]" />
      <div className="absolute top-[20%] left-[10%] w-[400px] h-[400px] rounded-full bg-primary/5 blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <FadeUp className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold text-primary tracking-widest uppercase mb-4">
            Patient Testimonials
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-foreground leading-tight tracking-tight">
            Trusted by{" "}
            <span className="font-serif-italic font-medium text-primary">Hundreds</span>
            <br />
            of Happy Patients
          </h2>
          <p className="mt-5 text-muted text-base md:text-lg leading-relaxed">
            Don&apos;t just take our word for it. Here&apos;s what our patients
            have to say about their experience.
          </p>
        </FadeUp>

        {/* Testimonials Grid */}
        <StaggerContainer className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <motion.div
              key={testimonial.name}
              variants={fadeUp}
              className="relative p-7 md:p-8 rounded-3xl bg-white/80 backdrop-blur-sm border border-border/50 shadow-sm hover:shadow-lg hover:shadow-primary/5 transition-all duration-500"
            >
              {/* Quote Icon */}
              <QuoteIcon className="w-10 h-10 text-primary mb-4" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <StarIcon key={i} className="w-4 h-4 text-amber-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-foreground/80 text-sm md:text-base leading-relaxed mb-6">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <span className="text-sm font-semibold text-primary">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-muted">{testimonial.treatment}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </StaggerContainer>

        {/* Google Reviews CTA */}
        <FadeUp className="text-center mt-12">
          <p className="text-sm text-muted">
            See all our reviews on{" "}
            <a
              href="#"
              className="text-primary font-medium hover:underline"
            >
              Google Reviews
            </a>
          </p>
        </FadeUp>
      </div>
    </section>
  );
}
