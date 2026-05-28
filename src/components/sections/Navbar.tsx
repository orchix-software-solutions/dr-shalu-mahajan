"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS, CLINIC } from "@/lib/constants";
import { MenuIcon, CloseIcon } from "@/components/ui/icons";
import { ArrowRight, Phone } from "lucide-react";
import { useAppointment } from "@/components/ui/AppointmentProvider";

const TOP_BAR_HEIGHT = "h-10";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { open: openAppointment } = useAppointment();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Top Bar */}
      <div
        className={`fixed top-0 left-0 right-0 z-50 ${TOP_BAR_HEIGHT} bg-white border-b border-border/60 transition-all duration-500 ${
          scrolled ? "opacity-0 -translate-y-full pointer-events-none" : "opacity-100"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 h-full flex items-center justify-between">
          {/* Left: full address */}
          <p
            className="text-foreground/60 uppercase tracking-[0.08em] hidden sm:block"
            style={{ fontFamily: "var(--font-dm-sans)", fontSize: "11.5px" }}
          >
            Ashiyana Colony, Kanth Road, Moradabad, UP 244001
          </p>

          {/* Mobile: short address */}
          <p
            className="text-foreground/60 uppercase tracking-[0.08em] sm:hidden"
            style={{ fontFamily: "var(--font-dm-sans)", fontSize: "10.5px" }}
          >
            Moradabad, UP
          </p>

          {/* Right: phone */}
          <a
            href="tel:08273551192"
            className="group flex items-center gap-2 cursor-pointer"
          >
            <Phone className="w-4 h-4 text-primary" />
            <span
              className="text-foreground font-semibold tabular-nums tracking-wide"
              style={{ fontFamily: "var(--font-dm-sans)", fontSize: "13px" }}
            >
              +91 8273551192
            </span>
          </a>
        </div>
      </div>

      {/* Navbar */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "top-0 bg-white/95 backdrop-blur-xl shadow-[0_1px_30px_rgba(0,0,0,0.08)] border-b border-black/5"
            : "top-10 bg-transparent"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a href="#home" className="relative z-10 shrink-0">
              <Image
                src="/logo.png"
                alt="Dr. Shalu Mahajan's Dental & Wellness Clinic"
                width={280}
                height={132}
                className={`h-14 md:h-16 w-auto object-contain transition-all duration-500 ${
                  scrolled ? "" : "brightness-0 invert"
                }`}
                priority
              />
            </a>

            {/* Desktop Nav - Centered */}
            <div className="hidden lg:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
              {NAV_LINKS.filter((l) => l.label !== "Home" && l.label !== "Why Us").map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`px-5 py-2 text-[13px] tracking-wide uppercase font-medium transition-colors duration-300 ${
                    scrolled
                      ? "text-foreground/60 hover:text-foreground"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Right side - CTA */}
            <div className="hidden lg:block">
              <button
                onClick={openAppointment}
                className="group inline-flex items-center gap-2 px-5 py-2 text-[13px] tracking-wide font-medium rounded-full bg-primary text-white transition-all duration-300 hover:bg-primary-dark hover:gap-3 active:scale-[0.96] cursor-pointer"
              >
                Book Appointment
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors cursor-pointer ${
                scrolled ? "text-foreground" : "text-white"
              }`}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 right-0 bottom-0 w-full h-full z-40 bg-[#0f1923] lg:hidden"
          >
            <div className="flex flex-col items-center justify-center h-full gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-white/70 hover:text-white text-lg tracking-wide uppercase font-light py-3 px-8 transition-colors cursor-pointer"
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={() => { setMobileOpen(false); openAppointment(); }}
                className="mt-8 inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-white text-sm font-medium rounded-full tracking-wide active:scale-[0.97] transition-transform cursor-pointer"
              >
                Book Appointment
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
