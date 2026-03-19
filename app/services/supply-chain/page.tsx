import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BarChart3, Globe, Settings, TrendingUp, Phone, ArrowRight, CheckCircle2 } from "lucide-react"

const features = [
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description: "Real-time visibility into your entire supply chain with actionable insights and performance metrics.",
  },
  {
    icon: Globe,
    title: "Network Optimization",
    description: "Strategic planning for facility locations, transportation routes, and inventory positioning.",
  },
  {
    icon: Settings,
    title: "Process Automation",
    description: "Streamline repetitive tasks with intelligent automation and workflow optimization.",
  },
  {
    icon: TrendingUp,
    title: "Continuous Improvement",
    description: "Ongoing analysis and optimization to reduce costs and improve service levels.",
  },
]

const solutions = [
  { name: "Demand Forecasting", description: "AI-powered predictions for accurate inventory planning" },
  { name: "Route Optimization", description: "Multi-stop route planning with real-time adjustments" },
  { name: "Inventory Optimization", description: "Balance inventory levels across your network" },
  { name: "Supplier Management", description: "Coordinate with suppliers for seamless operations" },
]

export default function SupplyChainPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header variant="solid" />
      
      <section className="bg-brand-black py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-sm">
              <li>
                <Link href="/" className="text-white/50 transition-colors hover:text-white">Home</Link>
              </li>
              <li className="text-white/30">/</li>
              <li>
                <Link href="/services" className="text-white/50 transition-colors hover:text-white">Services</Link>
              </li>
              <li className="text-white/30">/</li>
              <li className="text-brand-red">Supply Chain</li>
            </ol>
          </nav>

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <span className="inline-block bg-brand-red/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-brand-red">
                End-to-End Solutions
              </span>
              <h1 className="mt-6 text-[42px] font-bold uppercase leading-[1.05] tracking-[-0.04em] text-white md:text-[64px]">
                Supply Chain Management
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/60">
                Transform your supply chain with data-driven insights, process optimization, and strategic planning that reduces costs and improves efficiency.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-brand-red px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-all hover:brightness-110"
                  style={{
                    clipPath: "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)",
                  }}
                >
                  Schedule Consultation
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div
                className="flex flex-col justify-center bg-white/5 p-6 backdrop-blur-sm md:p-8"
                style={{
                  clipPath: "polygon(16px 0, 100% 0, 100% 100%, 0 100%, 0 16px)",
                }}
              >
                <span className="text-[40px] font-bold leading-none text-brand-red md:text-[56px]">30%</span>
                <span className="mt-2 text-sm font-medium text-white/60">Cost Reduction</span>
              </div>
              <div
                className="flex flex-col justify-center bg-brand-red p-6 md:p-8"
                style={{
                  clipPath: "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)",
                }}
              >
                <span className="text-[40px] font-bold leading-none text-white md:text-[56px]">50%</span>
                <span className="mt-2 text-sm font-medium text-white/80">Faster Processing</span>
              </div>
              <div
                className="flex flex-col justify-center bg-brand-red p-6 md:p-8"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%)",
                }}
              >
                <span className="text-[40px] font-bold leading-none text-white md:text-[56px]">99%</span>
                <span className="mt-2 text-sm font-medium text-white/80">Order Accuracy</span>
              </div>
              <div
                className="flex flex-col justify-center bg-white/5 p-6 backdrop-blur-sm md:p-8"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 100% 100%, 16px 100%, 0 calc(100% - 16px))",
                }}
              >
                <span className="text-[40px] font-bold leading-none text-brand-red md:text-[56px]">Real-time</span>
                <span className="mt-2 text-sm font-medium text-white/60">Visibility</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">Our Capabilities</span>
            <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-brand-black md:text-[48px]">
              What We Optimize
            </h2>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="group border border-brand-black/10 p-8 transition-all hover:border-brand-red/30 hover:bg-brand-black"
                style={{
                  clipPath: index % 2 === 0
                    ? "polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px)"
                    : "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))",
                }}
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center bg-brand-red/10 transition-colors group-hover:bg-brand-red">
                  <feature.icon className="h-6 w-6 text-brand-red transition-colors group-hover:text-white" />
                </div>
                <h3 className="text-lg font-bold uppercase tracking-tight text-brand-black transition-colors group-hover:text-white">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-black/60 transition-colors group-hover:text-white/70">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-black py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">Solutions</span>
            <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-white md:text-[48px]">
              Specialized Services
            </h2>
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {solutions.map((solution, index) => (
              <div
                key={solution.name}
                className="border border-white/10 bg-white/5 p-6 transition-all hover:border-brand-red/30 hover:bg-white/[0.08]"
                style={{
                  clipPath: index === 0
                    ? "polygon(16px 0, 100% 0, 100% 100%, 0 100%, 0 16px)"
                    : index === 3
                    ? "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)"
                    : "none",
                }}
              >
                <h3 className="font-semibold text-white">{solution.name}</h3>
                <p className="mt-2 text-sm text-white/60">{solution.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">Get Started</span>
              <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-brand-black md:text-[48px]">
                Let's Optimize Your Supply Chain
              </h2>
              <p className="mt-6 text-base leading-relaxed text-brand-black/60">
                Our supply chain experts will analyze your current operations and develop a customized optimization strategy. Get started with a free consultation.
              </p>
              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-4">
                  <CheckCircle2 className="h-5 w-5 text-brand-red" />
                  <span className="text-sm text-brand-black">Free operations assessment</span>
                </div>
                <div className="flex items-center gap-4">
                  <CheckCircle2 className="h-5 w-5 text-brand-red" />
                  <span className="text-sm text-brand-black">Custom optimization roadmap</span>
                </div>
                <div className="flex items-center gap-4">
                  <CheckCircle2 className="h-5 w-5 text-brand-red" />
                  <span className="text-sm text-brand-black">Ongoing support and monitoring</span>
                </div>
              </div>
            </div>
            <div
              className="bg-brand-black p-8 md:p-10"
              style={{
                clipPath: "polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px)",
              }}
            >
              <h3 className="text-xl font-bold uppercase tracking-tight text-white">Request Consultation</h3>
              <p className="mt-2 text-sm text-white/60">Get a free supply chain assessment.</p>
              <form className="mt-8 space-y-5">
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="text-xs font-medium uppercase tracking-wider text-white/40">Company Name</label>
                    <input
                      type="text"
                      className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-white placeholder:text-white/30 focus:border-brand-red focus:outline-none"
                      placeholder="Your company"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium uppercase tracking-wider text-white/40">Annual Shipping Volume</label>
                    <input
                      type="text"
                      className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-white placeholder:text-white/30 focus:border-brand-red focus:outline-none"
                      placeholder="e.g., $10M"
                    />
                  </div>
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="text-xs font-medium uppercase tracking-wider text-white/40">Primary Challenge</label>
                    <select className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-white focus:border-brand-red focus:outline-none">
                      <option value="" className="bg-brand-black">Select challenge</option>
                      <option value="cost" className="bg-brand-black">Cost Reduction</option>
                      <option value="speed" className="bg-brand-black">Speed Improvement</option>
                      <option value="visibility" className="bg-brand-black">Visibility</option>
                      <option value="efficiency" className="bg-brand-black">Efficiency</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-medium uppercase tracking-wider text-white/40">Email</label>
                    <input
                      type="email"
                      className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-white placeholder:text-white/30 focus:border-brand-red focus:outline-none"
                      placeholder="you@company.com"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="group mt-4 flex w-full items-center justify-center gap-2 bg-brand-red px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-all hover:brightness-110"
                  style={{
                    clipPath: "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)",
                  }}
                >
                  Request Consultation
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-black py-12">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center bg-brand-red">
                <Phone className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-white/40">Ready to optimize?</p>
                <p className="text-lg font-bold text-white">+1 (555) 123-4567</p>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-all hover:border-brand-red hover:bg-brand-red"
              style={{
                clipPath: "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)",
              }}
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
