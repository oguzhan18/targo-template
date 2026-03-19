"use client"

import { useState } from "react"
import { Send, CheckCircle2 } from "lucide-react"

const services = [
  "Road Freight",
  "Air Cargo",
  "Ocean Shipping",
  "Warehousing",
  "Express Delivery",
  "Custom Solutions",
]

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <section className="bg-white py-20 md:py-32">
        <div className="mx-auto max-w-xl px-8 text-center md:px-16">
          <div
            className="mx-auto flex h-20 w-20 items-center justify-center bg-brand-red"
            style={{
              clipPath:
                "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)",
            }}
          >
            <CheckCircle2 className="h-10 w-10 text-white" />
          </div>
          <h2 className="mt-8 text-[32px] font-bold uppercase tracking-[-0.04em] text-brand-black">
            Message Sent!
          </h2>
          <p className="mt-4 text-base leading-relaxed text-brand-black/60">
            Thank you for reaching out. Our team will get back to you within 24 hours.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section className="bg-white py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-8 md:px-16">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Form Info */}
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">
              Contact Form
            </span>
            <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-brand-black md:text-[48px]">
              Send Us a Message
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-brand-black/60">
              Fill out the form and our team will get back to you within 24 hours. 
              For urgent inquiries, please call our 24/7 support line.
            </p>

            {/* Quick Info */}
            <div className="mt-10 space-y-4">
              <div className="flex items-start gap-4">
                <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center bg-brand-red">
                  <span className="text-xs font-bold text-white">1</span>
                </div>
                <div>
                  <h4 className="font-semibold text-brand-black">Tell us about your needs</h4>
                  <p className="mt-1 text-sm text-brand-black/50">
                    Share your logistics requirements and timeline.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center bg-brand-red">
                  <span className="text-xs font-bold text-white">2</span>
                </div>
                <div>
                  <h4 className="font-semibold text-brand-black">Get a custom quote</h4>
                  <p className="mt-1 text-sm text-brand-black/50">
                    {"We'll analyze your needs and provide tailored pricing."}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center bg-brand-red">
                  <span className="text-xs font-bold text-white">3</span>
                </div>
                <div>
                  <h4 className="font-semibold text-brand-black">Start shipping</h4>
                  <p className="mt-1 text-sm text-brand-black/50">
                    Launch your optimized logistics solution.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="firstName"
                  className="mb-2 block text-sm font-medium text-brand-black"
                >
                  First Name
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  required
                  className="w-full border border-brand-black/20 bg-transparent px-5 py-3.5 text-sm text-brand-black placeholder:text-brand-black/40 focus:border-brand-red focus:outline-none"
                  style={{
                    clipPath:
                      "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)",
                  }}
                  placeholder="John"
                />
              </div>
              <div>
                <label
                  htmlFor="lastName"
                  className="mb-2 block text-sm font-medium text-brand-black"
                >
                  Last Name
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  required
                  className="w-full border border-brand-black/20 bg-transparent px-5 py-3.5 text-sm text-brand-black placeholder:text-brand-black/40 focus:border-brand-red focus:outline-none"
                  style={{
                    clipPath:
                      "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)",
                  }}
                  placeholder="Doe"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-brand-black"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full border border-brand-black/20 bg-transparent px-5 py-3.5 text-sm text-brand-black placeholder:text-brand-black/40 focus:border-brand-red focus:outline-none"
                style={{
                  clipPath:
                    "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)",
                }}
                placeholder="john@company.com"
              />
            </div>

            <div>
              <label
                htmlFor="company"
                className="mb-2 block text-sm font-medium text-brand-black"
              >
                Company Name
              </label>
              <input
                type="text"
                id="company"
                name="company"
                className="w-full border border-brand-black/20 bg-transparent px-5 py-3.5 text-sm text-brand-black placeholder:text-brand-black/40 focus:border-brand-red focus:outline-none"
                style={{
                  clipPath:
                    "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)",
                }}
                placeholder="Acme Inc."
              />
            </div>

            <div>
              <label
                htmlFor="service"
                className="mb-2 block text-sm font-medium text-brand-black"
              >
                Service Interest
              </label>
              <select
                id="service"
                name="service"
                className="w-full appearance-none border border-brand-black/20 bg-transparent px-5 py-3.5 text-sm text-brand-black focus:border-brand-red focus:outline-none"
                style={{
                  clipPath:
                    "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)",
                }}
              >
                <option value="">Select a service</option>
                {services.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium text-brand-black"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                className="w-full resize-none border border-brand-black/20 bg-transparent px-5 py-3.5 text-sm text-brand-black placeholder:text-brand-black/40 focus:border-brand-red focus:outline-none"
                style={{
                  clipPath:
                    "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)",
                }}
                placeholder="Tell us about your logistics needs..."
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 bg-brand-red px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-all hover:brightness-110 sm:w-auto"
              style={{
                clipPath:
                  "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)",
              }}
            >
              Send Message
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
