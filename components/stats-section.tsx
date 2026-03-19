"use client"

import { useEffect, useRef, useState } from "react"

const stats = [
  { value: 15, suffix: "K+", label: "Deliveries Completed" },
  { value: 98, suffix: "%", label: "On-Time Rate" },
  { value: 45, suffix: "+", label: "Countries Served" },
  { value: 24, suffix: "/7", label: "Support Available" },
]

const features = [
  {
    number: "01",
    title: "Real-Time Tracking",
    description: "Monitor your shipments with GPS precision. Get instant updates on location, ETA, and delivery status through our advanced tracking system.",
  },
  {
    number: "02",
    title: "Dedicated Support",
    description: "Our logistics experts are available around the clock to assist with routing, customs, and any shipping challenges you encounter.",
  },
  {
    number: "03",
    title: "Flexible Solutions",
    description: "From single parcels to full container loads, we adapt our services to match your unique requirements and budget constraints.",
  },
]

function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          const duration = 2000
          const steps = 60
          const increment = value / steps
          let current = 0

          const timer = setInterval(() => {
            current += increment
            if (current >= value) {
              setCount(value)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [value])

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  )
}

export function StatsSection() {
  return (
    <section className="bg-brand-black py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-8 md:px-16">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-8 border-b border-white/10 pb-16 md:grid-cols-4 md:gap-12">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center md:text-left">
              <div className="text-[40px] font-bold tracking-[-0.04em] text-white md:text-[56px]">
                <AnimatedNumber value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-2 text-sm font-medium text-white/50">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
          {features.map((feature) => (
            <div key={feature.number} className="group">
              <span className="text-sm font-bold text-brand-red">{feature.number}</span>
              <h3 className="mt-4 text-xl font-bold uppercase tracking-tight text-white">
                {feature.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-white/60">
                {feature.description}
              </p>
              <div className="mt-6 h-px w-full bg-white/10 transition-all duration-500 group-hover:bg-brand-red" />
            </div>
          ))}
        </div>

        {/* Quote Section */}
        <div className="mt-20 flex flex-col items-center text-center">
          <div
            className="relative max-w-3xl p-10 md:p-16"
            style={{
              background: "linear-gradient(135deg, rgba(238,63,44,0.08) 0%, rgba(238,63,44,0.02) 100%)",
              clipPath: "polygon(24px 0, 100% 0, 100% calc(100% - 24px), calc(100% - 24px) 100%, 0 100%, 0 24px)",
            }}
          >
            <svg
              className="absolute left-6 top-6 h-10 w-10 text-brand-red/30 md:left-10 md:top-10"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
            <blockquote className="relative z-10 text-xl font-medium leading-relaxed text-white md:text-2xl">
              Logistics is the ball and chain of armored warfare. The faster you move, the faster you need to 
              resupply—efficiency is everything.
            </blockquote>
            <cite className="mt-6 block text-sm font-semibold not-italic text-white/50">
              — Targo Philosophy
            </cite>
          </div>
        </div>
      </div>
    </section>
  )
}
