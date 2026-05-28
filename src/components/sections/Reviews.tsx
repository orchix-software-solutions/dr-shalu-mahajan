"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star, ArrowRight } from "lucide-react";
import { TESTIMONIALS, CLINIC } from "@/lib/constants";
import { FadeUp, StaggerContainer, fadeUp } from "@/components/animations/motion";

function GoogleIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18A10.96 10.96 0 001 12c0 1.77.42 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}

export default function Reviews() {
  return (
    <section id="testimonials" className="py-16 md:py-20 bg-surface/50 relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 relative">
        {/* Header row */}
        <FadeUp className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
          <div className="flex items-center gap-3">
            <GoogleIcon className="w-7 h-7 shrink-0" />
            <div>
              <div className="flex items-center gap-1.5">
                <span
                  className="text-xl font-semibold text-foreground"
                  style={{ fontFamily: "var(--font-dm-sans)" }}
                >
                  {CLINIC.rating}
                </span>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-muted text-[12px] ml-1">
                  {CLINIC.reviewCount} reviews
                </span>
              </div>
              <p
                className="text-muted text-[11px] mt-0.5"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                Google Business Profile
              </p>
            </div>
          </div>

          <a
            href="https://maps.app.goo.gl/aCyHoZt9D5WYyMY1A"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 text-[12px] font-medium text-primary hover:text-primary-dark transition-colors cursor-pointer"
          >
            View all on Google
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>
        </FadeUp>

        {/* Reviews — horizontal scroll on mobile, grid on desktop */}
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TESTIMONIALS.slice(0, 8).map((review) => (
            <motion.div
              key={review.name}
              variants={fadeUp}
              className="flex flex-col p-5 rounded-xl bg-white border border-border/40 hover:border-primary/10 hover:shadow-lg hover:shadow-primary/5 transition-all duration-400"
            >
              {/* Avatar + name + Google icon */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  {"avatar" in review && review.avatar ? (
                    <Image
                      src={review.avatar}
                      alt={review.name}
                      width={32}
                      height={32}
                      className="w-8 h-8 rounded-full object-cover shrink-0"
                    />
                  ) : (
                    <div
                      className={`w-8 h-8 rounded-full bg-gradient-to-br ${review.color} flex items-center justify-center text-white text-[9px] font-semibold shrink-0`}
                    >
                      {review.initials}
                    </div>
                  )}
                  <div>
                    <p
                      className="text-[13px] font-semibold text-foreground leading-tight"
                      style={{ fontFamily: "var(--font-dm-sans)" }}
                    >
                      {review.name}
                    </p>
                    <p className="text-muted text-[10px] leading-tight">{review.timeAgo}</p>
                  </div>
                </div>
                <GoogleIcon className="w-4 h-4 shrink-0 opacity-40" />
              </div>

              {/* Stars */}
              <div className="flex gap-0.5 mb-2">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Review text — clamped */}
              <p
                className="text-foreground/65 text-[12.5px] leading-[1.65] line-clamp-4 flex-1"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                {review.text}
              </p>

              {/* Treatment tag */}
              <p className="text-[10px] text-primary/60 font-medium uppercase tracking-wider mt-3 pt-3 border-t border-border/20">
                {review.treatment}
              </p>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
