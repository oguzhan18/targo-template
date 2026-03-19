"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "Operations Director",
    company: "TechFlow Inc.",
    content: "Targo transformed our supply chain efficiency. Their real-time tracking and dedicated support team have reduced our delivery times by 40%. Absolutely exceptional service.",
    rating: 5,
  },
  {
    id: 2,
    name: "Marcus Chen",
    role: "CEO",
    company: "Global Retail Co.",
    content: "We've worked with many logistics providers, but Targo stands out. Their attention to detail and proactive communication make them an invaluable partner for our international operations.",
    rating: 5,
  },
  {
    id: 3,
    name: "Elena Rodriguez",
    role: "Supply Chain Manager",
    company: "FreshGoods Ltd.",
    content: "The flexibility and reliability of Targo's services have been game-changing for our perishable goods business. They understand the urgency and deliver every time.",
    rating: 5,
  },
]

const clients = [
  "TechFlow", "GlobalRetail", "FreshGoods", "MetroShip", "SwiftTrade", "CargoMax"
]

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="bg-brand-black py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-8 md:px-16">
        {/* Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">
              Testimonials
            </span>
            <h2 className="mt-3 max-w-lg text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-white md:text-[48px]">
              Trusted by Industry Leaders
            </h2>
          </div>

          {/* Navigation Arrows */}
          <div className="flex gap-3">
            <button
              onClick={prevTestimonial}
              className="flex h-12 w-12 items-center justify-center border border-white/20 text-white transition-all hover:border-brand-red hover:bg-brand-red"
              style={{
                clipPath: "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)",
              }}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={nextTestimonial}
              className="flex h-12 w-12 items-center justify-center border border-white/20 text-white transition-all hover:border-brand-red hover:bg-brand-red"
              style={{
                clipPath: "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)",
              }}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Testimonial Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className={`relative overflow-hidden p-8 transition-all duration-500 ${
                index === activeIndex
                  ? "bg-brand-red"
                  : "border border-white/10 bg-white/5"
              }`}
              style={{
                clipPath: "polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px)",
                backdropFilter: index !== activeIndex ? "blur(20px)" : undefined,
              }}
            >
              {/* Rating */}
              <div className="flex gap-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 fill-current ${
                      index === activeIndex ? "text-white" : "text-brand-red"
                    }`}
                  />
                ))}
              </div>

              {/* Content */}
              <p
                className={`mt-6 text-base leading-relaxed ${
                  index === activeIndex ? "text-white" : "text-white/70"
                }`}
              >
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="mt-8 flex items-center gap-4">
                <div
                  className={`flex h-12 w-12 items-center justify-center text-lg font-bold ${
                    index === activeIndex
                      ? "bg-white text-brand-red"
                      : "bg-white/10 text-white"
                  }`}
                  style={{
                    clipPath: "polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)",
                  }}
                >
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p
                    className={`font-semibold ${
                      index === activeIndex ? "text-white" : "text-white"
                    }`}
                  >
                    {testimonial.name}
                  </p>
                  <p
                    className={`text-sm ${
                      index === activeIndex ? "text-white/80" : "text-white/50"
                    }`}
                  >
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Client Logos */}
        <div className="mt-20 border-t border-white/10 pt-12">
          <p className="text-center text-sm font-medium uppercase tracking-wider text-white/40">
            Trusted by Leading Companies
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-8 md:gap-16">
            {clients.map((client) => (
              <span
                key={client}
                className="text-lg font-bold tracking-tight text-white/30 transition-colors hover:text-white/60"
              >
                {client}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
