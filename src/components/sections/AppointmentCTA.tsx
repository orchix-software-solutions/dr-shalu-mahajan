"use client";

import { motion } from "framer-motion";
import { CLINIC } from "@/lib/constants";
import { PhoneIcon, WhatsAppIcon, MapPinIcon } from "@/components/ui/icons";
import { FadeUp } from "@/components/animations/motion";

export default function AppointmentCTA() {
  return (
    <section id="contact" className="section-padding bg-white relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-0 right-0 h-[60%] bg-gradient-to-t from-[#f0f9ff] to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Main CTA Card */}
        <FadeUp>
          <div className="relative rounded-[2rem] overflow-hidden">
            {/* Card Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-dark to-accent" />
            <div className="absolute inset-0 opacity-10">
              <div
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.3) 1px, transparent 0)",
                  backgroundSize: "32px 32px",
                }}
                className="absolute inset-0"
              />
            </div>

            <div className="relative px-6 py-14 md:px-12 md:py-20 text-center">
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-white/70 text-sm font-semibold tracking-widest uppercase mb-4"
              >
                Ready for your best smile?
              </motion.p>

              <motion.h2
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight"
              >
                Book Your Appointment
                <br />
                Today
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-5 text-white/80 text-base md:text-lg max-w-xl mx-auto leading-relaxed"
              >
                Take the first step towards a healthier, more beautiful smile.
                We&apos;re here to help you every step of the way.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
              >
                <a
                  href={`tel:${CLINIC.phone}`}
                  className="group w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary font-semibold rounded-2xl shadow-xl hover:shadow-2xl transition-all hover:-translate-y-0.5 text-sm md:text-base"
                >
                  <PhoneIcon className="w-5 h-5" />
                  Call Now
                </a>
                <a
                  href={`https://wa.me/${CLINIC.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-white/15 backdrop-blur-sm text-white font-semibold rounded-2xl border border-white/20 hover:bg-white/25 transition-all hover:-translate-y-0.5 text-sm md:text-base"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  WhatsApp Us
                </a>
              </motion.div>
            </div>
          </div>
        </FadeUp>

        {/* Contact Info Cards */}
        <div className="mt-12 grid sm:grid-cols-3 gap-6">
          <FadeUp delay={0.1}>
            <div className="flex items-center gap-4 p-6 rounded-2xl bg-white border border-border/50 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <PhoneIcon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted uppercase tracking-wider font-medium">
                  Phone
                </p>
                <p className="text-sm font-semibold text-foreground mt-0.5">
                  {CLINIC.phone}
                </p>
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.2}>
            <div className="flex items-center gap-4 p-6 rounded-2xl bg-white border border-border/50 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center shrink-0">
                <WhatsAppIcon className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <p className="text-xs text-muted uppercase tracking-wider font-medium">
                  WhatsApp
                </p>
                <p className="text-sm font-semibold text-foreground mt-0.5">
                  Quick Consultation
                </p>
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.3}>
            <div className="flex items-center gap-4 p-6 rounded-2xl bg-white border border-border/50 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <MapPinIcon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted uppercase tracking-wider font-medium">
                  Location
                </p>
                <p className="text-sm font-semibold text-foreground mt-0.5">
                  {CLINIC.address}
                </p>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
