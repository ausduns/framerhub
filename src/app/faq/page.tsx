"use client";

import { useState } from "react";
import Link from "next/link";
import { faqItems } from "@/lib/data";
import { ChevronDown } from "lucide-react";

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-16 md:py-24">
      <div className="container-main">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-[36px] md:text-[48px] font-bold font-heading text-text-primary-light dark:text-text-primary-dark mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-text-secondary-light dark:text-text-secondary-dark max-w-2xl mx-auto mb-6">
              With an emphasis on innovation and user experience, our templates and components are
              meticulously crafted to streamline.
            </p>
            <Link href="/membership" className="btn-primary">
              Get Started Now
            </Link>
          </div>

          <div className="space-y-3">
            {faqItems.map((faq, index) => (
              <div
                key={index}
                className="card-custom overflow-hidden"
              >
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-semibold text-sm text-text-primary-light dark:text-text-primary-dark pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-text-secondary-light dark:text-text-secondary-dark shrink-0 transition-transform duration-200 ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`faq-answer ${
                    openIndex === index ? "open" : ""
                  }`}
                >
                  <p className="px-5 pb-5 text-sm text-text-secondary-light dark:text-text-secondary-dark leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-text-secondary-light dark:text-text-secondary-dark mt-8">
            Trusted by Over 1500+ Global Companies
          </p>
        </div>
      </div>
    </section>
  );
}
