"use client"

import { Truck, Package, Globe, Clock, Shield, BarChart3 } from "lucide-react"

const services = [
  {
    icon: Truck,
    title: "Road Freight",
    description: "Efficient ground transportation with real-time tracking across all major routes.",
  },
  {
    icon: Package,
    title: "Warehousing",
    description: "Secure storage solutions with inventory management and distribution services.",
  },
  {
    icon: Globe,
    title: "Global Shipping",
    description: "International logistics with customs clearance and door-to-door delivery.",
  },
  {
    icon: Clock,
    title: "Express Delivery",
    description: "Time-critical shipments with guaranteed same-day and next-day options.",
  },
  {
    icon: Shield,
    title: "Secure Transport",
    description: "High-value cargo handling with enhanced security protocols and insurance.",
  },
  {
    icon: BarChart3,
    title: "Supply Chain",
    description: "End-to-end supply chain optimization with analytics and reporting.",
  },
]

export function ServicesSection() {
  return (
    <section className="bg-white py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-8 md:px-16">
        {/* Section Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">
              Our Services
            </span>
            <h2 className="mt-3 max-w-xl text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-brand-black md:text-[48px]">
              Comprehensive Logistics Solutions
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-brand-black/60 md:text-right">
            From local deliveries to international freight, we provide tailored solutions for every logistics challenge.
          </p>
        </div>

        {/* Services Grid */}
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group relative overflow-hidden border border-brand-black/10 bg-white p-8 transition-all duration-300 hover:border-brand-red/30 hover:bg-brand-black"
              style={{
                clipPath: index % 2 === 0 
                  ? "polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px)"
                  : "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))",
              }}
            >
              {/* Icon */}
              <div className="mb-6 flex h-14 w-14 items-center justify-center bg-brand-red/10 transition-colors duration-300 group-hover:bg-brand-red">
                <service.icon className="h-6 w-6 text-brand-red transition-colors duration-300 group-hover:text-white" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-bold uppercase tracking-tight text-brand-black transition-colors duration-300 group-hover:text-white">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-brand-black/60 transition-colors duration-300 group-hover:text-white/70">
                {service.description}
              </p>

              {/* Arrow */}
              <div className="mt-6 flex items-center gap-2 text-brand-red transition-colors duration-300 group-hover:text-white">
                <span className="text-sm font-semibold">Learn More</span>
                <svg
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
