import { Shield, Zap, Users, Globe, Leaf, Award } from "lucide-react"

const values = [
  {
    icon: Shield,
    title: "Reliability",
    description:
      "We deliver on our promises. Every package, every time, with 98% on-time delivery rate.",
  },
  {
    icon: Zap,
    title: "Speed",
    description:
      "Time matters. Our optimized routes and processes ensure the fastest delivery possible.",
  },
  {
    icon: Users,
    title: "Partnership",
    description:
      "We build lasting relationships with our clients, becoming an extension of their business.",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description:
      "From local deliveries to international freight, we connect businesses worldwide.",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    description:
      "Committed to carbon-neutral operations by 2030 with eco-friendly practices today.",
  },
  {
    icon: Award,
    title: "Excellence",
    description:
      "ISO certified operations with continuous improvement at every step of the journey.",
  },
]

export function ValuesSection() {
  return (
    <section className="bg-brand-black py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-8 md:px-16">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">
            What Drives Us
          </span>
          <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-white md:text-[48px]">
            Our Core Values
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/60">
            These principles guide every decision we make and every shipment we handle.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value, index) => (
            <article
              key={value.title}
              className="group relative overflow-hidden border border-white/10 bg-white/5 p-8 transition-all hover:border-brand-red/50 hover:bg-white/[0.08]"
              style={{
                clipPath:
                  index % 2 === 0
                    ? "polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px)"
                    : "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))",
              }}
            >
              {/* Icon */}
              <div
                className="flex h-14 w-14 items-center justify-center bg-brand-red transition-transform group-hover:scale-110"
                style={{
                  clipPath:
                    "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)",
                }}
              >
                <value.icon className="h-6 w-6 text-white" />
              </div>

              <h3 className="mt-6 text-lg font-bold text-white">{value.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">
                {value.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
