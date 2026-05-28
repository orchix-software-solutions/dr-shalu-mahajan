"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, CheckCircle } from "lucide-react";
import { CLINIC } from "@/lib/constants";

const services = [
  "Root Canal Treatment",
  "Cosmetic Dentistry",
  "Dental Implants",
  "Smile Designing",
  "Teeth Whitening",
  "Wisdom Tooth Extraction",
  "Pediatric Dentistry",
  "Braces & Aligners",
  "Scaling & Cleaning",
  "General Consultation",
];

interface AppointmentDialogProps {
  open: boolean;
  onClose: () => void;
}

export default function AppointmentDialog({ open, onClose }: AppointmentDialogProps) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const text = `Hi Dr. Shalu, I'd like to book an appointment.%0A%0AName: ${form.name}%0APhone: ${form.phone}%0AService: ${form.service}%0APreferred Date: ${form.date}%0AMessage: ${form.message || "N/A"}`;
    window.open(`https://wa.me/${CLINIC.whatsapp}?text=${text}`, "_blank");

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: "", phone: "", service: "", date: "", message: "" });
      onClose();
    }, 2500);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[101] flex items-center justify-center p-4"
          >
            <div
              className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-border/40">
                <div>
                  <h3
                    className="text-[16px] font-semibold text-foreground"
                    style={{ fontFamily: "var(--font-dm-sans)" }}
                  >
                    Book Appointment
                  </h3>
                  <p
                    className="text-[12px] text-muted mt-0.5"
                    style={{ fontFamily: "var(--font-dm-sans)" }}
                  >
                    Fill the form and we'll confirm via WhatsApp
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-foreground hover:bg-surface transition-colors cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Content */}
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="px-6 py-12 text-center"
                  >
                    <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                    <p
                      className="text-[16px] font-semibold text-foreground"
                      style={{ fontFamily: "var(--font-dm-sans)" }}
                    >
                      Redirecting to WhatsApp
                    </p>
                    <p
                      className="text-[13px] text-muted mt-1"
                      style={{ fontFamily: "var(--font-dm-sans)" }}
                    >
                      We'll confirm your appointment shortly
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="px-6 py-5 space-y-4"
                  >
                    {/* Name */}
                    <div>
                      <label
                        className="block text-[12px] font-medium text-foreground/70 mb-1.5"
                        style={{ fontFamily: "var(--font-dm-sans)" }}
                      >
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        className="w-full px-4 py-2.5 text-[13px] rounded-lg border border-border/60 bg-surface/50 text-foreground placeholder:text-muted/50 focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all"
                        style={{ fontFamily: "var(--font-dm-sans)" }}
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label
                        className="block text-[12px] font-medium text-foreground/70 mb-1.5"
                        style={{ fontFamily: "var(--font-dm-sans)" }}
                      >
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full px-4 py-2.5 text-[13px] rounded-lg border border-border/60 bg-surface/50 text-foreground placeholder:text-muted/50 focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all"
                        style={{ fontFamily: "var(--font-dm-sans)" }}
                      />
                    </div>

                    {/* Service */}
                    <div>
                      <label
                        className="block text-[12px] font-medium text-foreground/70 mb-1.5"
                        style={{ fontFamily: "var(--font-dm-sans)" }}
                      >
                        Service Needed
                      </label>
                      <select
                        required
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="w-full px-4 py-2.5 text-[13px] rounded-lg border border-border/60 bg-surface/50 text-foreground focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all appearance-none cursor-pointer"
                        style={{ fontFamily: "var(--font-dm-sans)" }}
                      >
                        <option value="">Select a service</option>
                        {services.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>

                    {/* Date */}
                    <div>
                      <label
                        className="block text-[12px] font-medium text-foreground/70 mb-1.5"
                        style={{ fontFamily: "var(--font-dm-sans)" }}
                      >
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        required
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        min={new Date().toISOString().split("T")[0]}
                        className="w-full px-4 py-2.5 text-[13px] rounded-lg border border-border/60 bg-surface/50 text-foreground focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all"
                        style={{ fontFamily: "var(--font-dm-sans)" }}
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        className="block text-[12px] font-medium text-foreground/70 mb-1.5"
                        style={{ fontFamily: "var(--font-dm-sans)" }}
                      >
                        Message <span className="text-muted/50">(optional)</span>
                      </label>
                      <textarea
                        rows={2}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Any specific concern..."
                        className="w-full px-4 py-2.5 text-[13px] rounded-lg border border-border/60 bg-surface/50 text-foreground placeholder:text-muted/50 focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all resize-none"
                        style={{ fontFamily: "var(--font-dm-sans)" }}
                      />
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-[#3b6fd4] hover:bg-[#2f5cb8] text-white text-[13px] font-medium rounded-lg transition-all duration-300 active:scale-[0.98] cursor-pointer"
                      style={{ fontFamily: "var(--font-dm-sans)" }}
                    >
                      <Send className="w-3.5 h-3.5" />
                      Send via WhatsApp
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
