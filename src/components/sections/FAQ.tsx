"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FadeUp } from "@/components/animations/motion";

const faqs = [
  {
    question: "Is Root Canal Treatment painful?",
    answer:
      "No, modern root canal treatment is generally painless. We use advanced techniques and gentle care to ensure a comfortable experience.",
  },
  {
    question: "Do you provide cosmetic dentistry services?",
    answer:
      "Yes, we offer smile designing, teeth whitening, veneers, and other cosmetic dental treatments to enhance your smile.",
  },
  {
    question: "How often should I visit the dentist?",
    answer:
      "We recommend a dental checkup every 6 months for healthy teeth and early detection of dental problems.",
  },
  {
    question: "Do you treat children as well?",
    answer:
      "Yes, we provide gentle and comfortable pediatric dental care for children of all ages.",
  },
  {
    question: "Do you offer dental implants?",
    answer:
      "Yes, we provide advanced dental implant treatments for missing teeth restoration.",
  },
  {
    question: "How can I book an appointment?",
    answer:
      "You can book an appointment by calling the clinic or contacting us through WhatsApp.",
  },
  {
    question: "What makes your clinic different?",
    answer:
      "We focus on painless treatment, modern technology, personalized care, and creating a comfortable experience for every patient.",
  },
  {
    question: "Is teeth whitening safe?",
    answer:
      "Yes, professional teeth whitening performed by a dentist is safe and effective when done properly.",
  },
];

function FAQItem({
  question,
  answer,
  index,
}: {
  question: string;
  answer: string;
  index: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-border/40 last:border-b-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 py-5 text-left cursor-pointer group"
      >
        <span
          className="text-[14px] font-medium text-foreground group-hover:text-primary transition-colors"
          style={{ fontFamily: "var(--font-dm-sans)" }}
        >
          {question}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-muted shrink-0 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p
              className="pb-5 text-[13px] text-muted leading-[1.7] max-w-2xl"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const mid = Math.ceil(faqs.length / 2);
  const left = faqs.slice(0, mid);
  const right = faqs.slice(mid);

  return (
    <section id="faq" className="py-16 md:py-20 bg-white relative">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <FadeUp className="max-w-xl mb-10">
          <p
            className="text-primary text-[13px] font-semibold tracking-[0.15em] uppercase mb-3"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            FAQ
          </p>
          <h2
            className="text-3xl md:text-4xl font-light text-foreground leading-tight tracking-tight"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            Frequently asked{" "}
            <span
              className="font-medium italic text-primary"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              questions
            </span>
          </h2>
        </FadeUp>

        {/* Two-column FAQ */}
        <FadeUp>
          <div className="grid lg:grid-cols-2 gap-x-12 gap-y-0">
            <div>
              {left.map((faq, i) => (
                <FAQItem key={i} question={faq.question} answer={faq.answer} index={i} />
              ))}
            </div>
            <div>
              {right.map((faq, i) => (
                <FAQItem key={i + mid} question={faq.question} answer={faq.answer} index={i + mid} />
              ))}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
