"use client";

import Image from "next/image";
import { CLINIC, NAV_LINKS } from "@/lib/constants";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

function InstagramIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

function FacebookIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

const services = [
  "Root Canal Treatment",
  "Cosmetic Dentistry",
  "Dental Implants",
  "Smile Designing",
  "Teeth Whitening",
  "Braces & Aligners",
];

export default function Footer() {
  return (
    <footer className="bg-[#0a1218] text-white/60 relative">
      {/* Map */}
      <div className="w-full h-[250px] md:h-[300px] relative">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3497.5!2d78.7426217!3d28.8802081!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390aff00173f2ae9%3A0x4f90046e8d1caabb!2sDr.%20Shalu%20Mahajan&#39;s%20Dental%20and%20Wellness%20Clinic%20best%20dentist%20in%20moradabad!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0, filter: "grayscale(0.3) contrast(1.1)" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Clinic Location"
        />
      </div>

      {/* Footer content */}
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 py-12 md:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Image
              src="/logo.png"
              alt="Dr. Shalu Mahajan's Dental & Wellness Clinic"
              width={180}
              height={85}
              className="h-12 w-auto object-contain brightness-0 invert mb-5"
            />
            <p
              className="text-[13px] leading-[1.7] text-white/40"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              Advanced dental care with a gentle, modern approach.
              Your smile is our priority.
            </p>

            {/* Socials */}
            <div className="flex items-center gap-3 mt-5">
              <a
                href="https://www.instagram.com/endo_expertise_shalumahajan/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/50 hover:text-white transition-all cursor-pointer"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/p/Dr-Shalu-Mahajans-s-Dental-and-Wellness-Clinic-61561082675095/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/50 hover:text-white transition-all cursor-pointer"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href="https://maps.app.goo.gl/EkNaEgvKaQHvxhGH6"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/50 hover:text-white transition-all cursor-pointer"
                aria-label="Google Maps"
              >
                <MapPin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="text-[11px] font-semibold text-white/80 mb-5 tracking-[0.12em] uppercase"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[13px] text-white/40 hover:text-white/80 transition-colors cursor-pointer"
                    style={{ fontFamily: "var(--font-dm-sans)" }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4
              className="text-[11px] font-semibold text-white/80 mb-5 tracking-[0.12em] uppercase"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              Services
            </h4>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-[13px] text-white/40 hover:text-white/80 transition-colors cursor-pointer"
                    style={{ fontFamily: "var(--font-dm-sans)" }}
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-[11px] font-semibold text-white/80 mb-5 tracking-[0.12em] uppercase"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#6aaad4]" />
                <span
                  className="text-[13px] text-white/40 leading-relaxed"
                  style={{ fontFamily: "var(--font-dm-sans)" }}
                >
                  Ashiyana Colony, Kanth Road,
                  <br />
                  Moradabad, UP 244001
                </span>
              </li>
              <li>
                <a
                  href="tel:+918273551192"
                  className="flex items-center gap-3 text-[13px] text-white/40 hover:text-white/80 transition-colors cursor-pointer"
                  style={{ fontFamily: "var(--font-dm-sans)" }}
                >
                  <Phone className="w-4 h-4 shrink-0 text-[#6aaad4]" />
                  +91 8273551192
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CLINIC.email}`}
                  className="flex items-center gap-3 text-[13px] text-white/40 hover:text-white/80 transition-colors cursor-pointer"
                  style={{ fontFamily: "var(--font-dm-sans)" }}
                >
                  <Mail className="w-4 h-4 shrink-0 text-[#6aaad4]" />
                  {CLINIC.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 mt-0.5 shrink-0 text-[#6aaad4]" />
                <span
                  className="text-[13px] text-white/40 leading-relaxed"
                  style={{ fontFamily: "var(--font-dm-sans)" }}
                >
                  Mon - Sat: 10 AM - 8 PM
                  <br />
                  Sunday: Closed
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/8 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p
            className="text-[11px] text-white/25"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            &copy; {new Date().getFullYear()} {CLINIC.name}. All rights reserved.
          </p>
          <p
            className="text-[11px] text-white/25"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            Built with ❤️ by{" "}
            <a
              href="https://www.orchixsoftwaresolutions.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-white/70 transition-colors cursor-pointer"
            >
              OrchiX Software Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
