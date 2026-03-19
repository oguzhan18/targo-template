"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    question: "What services does Targo offer?",
    answer:
      "We provide comprehensive logistics solutions including road freight, air cargo, ocean shipping, warehousing, express delivery, and custom supply chain solutions tailored to your business needs.",
  },
  {
    question: "How can I track my shipment?",
    answer:
      "You can track your shipment in real-time through our online tracking portal or mobile app. Simply enter your tracking number to get instant updates on your package location and estimated delivery time.",
  },
  {
    question: "What are your delivery timeframes?",
    answer:
      "Delivery times vary based on service type and destination. Express delivery offers same-day or next-day service for local shipments. International freight typically takes 3-7 business days depending on the route.",
  },
  {
    question: "Do you offer insurance for shipments?",
    answer:
      "Yes, we offer comprehensive cargo insurance options to protect your goods during transit. Our team can help you choose the right coverage based on your shipment value and requirements.",
  },
  {
    question: "How do I get a quote for my shipment?",
    answer:
      "You can request a quote by filling out our contact form, calling our customer service line, or using our online quote calculator. We typically respond to quote requests within 2 hours during business hours.",
  },
  {
    question: "What countries do you ship to?",
    answer:
      "We operate in 45+ countries across Europe, North America, Asia, Middle East, and Africa. Our global network allows us to provide seamless logistics solutions for international shipments.",
  },
]

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="bg-white py-20 md:py-32">
      <div className="mx-auto max-w-4xl px-8 md:px-16">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">
            Support
          </span>
          <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-brand-black md:text-[48px]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-12 space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-brand-black/10 transition-colors hover:border-brand-black/20"
              style={{
                clipPath:
                  "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)",
              }}
            >
              <button
                className="flex w-full items-center justify-between px-6 py-5 text-left"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                aria-expanded={openIndex === index}
              >
                <span className="pr-4 text-base font-semibold text-brand-black">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 flex-shrink-0 text-brand-red transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="border-t border-brand-black/10 px-6 py-5">
                  <p className="text-sm leading-relaxed text-brand-black/60">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
