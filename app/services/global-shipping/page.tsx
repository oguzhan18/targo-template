import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Globe, Ship, Plane, Package, Clock, Shield, Phone, ArrowRight, CheckCircle2 } from "lucide-react"

const services = [
  {
    icon: Ship,
    title: "Ocean Freight",
    description: "Full Container Load (FCL) and Less than Container Load (LCL) options for shipments of any size.",
  },
  {
    icon: Plane,
    title: "Air Freight",
    description: "Time-critical shipments with expedited air cargo services to major international hubs.",
  },
  {
    icon: Package,
    title: "Door-to-Door",
    description: "Complete logistics from origin warehouse to final destination, handling all documentation.",
  },
  {
    icon: Shield,
    title: "Customs Clearance",
    description: "Expert handling of all customs requirements, duties, and international regulations.",
  },
]

const destinations = [
  { region: "Europe", countries: "30+", transit: "5-7 days" },
  { region: "Asia Pacific", countries: "25+", transit: "7-10 days" },
  { region: "Middle East", countries: "12+", transit: "6-8 days" },
  { region: "Africa", countries: "15+", transit: "10-14 days" },
]

export default function GlobalShippingPage() {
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
              <li className="text-brand-red">Global Shipping</li>
            </ol>
          </nav>

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <span className="inline-block bg-brand-red/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-brand-red">
                International Logistics
              </span>
              <h1 className="mt-6 text-[42px] font-bold uppercase leading-[1.05] tracking-[-0.04em] text-white md:text-[64px]">
                Global Shipping Network
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/60">
                Connect your business to the world. Our global network spans 45+ countries with seamless international shipping solutions.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-brand-red px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-all hover:brightness-110"
                  style={{
                    clipPath: "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)",
                  }}
                >
                  Get a Quote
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
                <span className="text-[40px] font-bold leading-none text-brand-red md:text-[56px]">45+</span>
                <span className="mt-2 text-sm font-medium text-white/60">Countries Served</span>
              </div>
              <div
                className="flex flex-col justify-center bg-brand-red p-6 md:p-8"
                style={{
                  clipPath: "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)",
                }}
              >
                <span className="text-[40px] font-bold leading-none text-white md:text-[56px]">500+</span>
                <span className="mt-2 text-sm font-medium text-white/80">Ports Covered</span>
              </div>
              <div
                className="flex flex-col justify-center bg-brand-red p-6 md:p-8"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%)",
                }}
              >
                <span className="text-[40px] font-bold leading-none text-white md:text-[56px]">200+</span>
                <span className="mt-2 text-sm font-medium text-white/80">Shipping Partners</span>
              </div>
              <div
                className="flex flex-col justify-center bg-white/5 p-6 backdrop-blur-sm md:p-8"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 100% 100%, 16px 100%, 0 calc(100% - 16px))",
                }}
              >
                <span className="text-[40px] font-bold leading-none text-brand-red md:text-[56px]">99%</span>
                <span className="mt-2 text-sm font-medium text-white/60">Clearance Rate</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">Shipping Options</span>
            <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-brand-black md:text-[48px]">
              Flexible Solutions
            </h2>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="group border border-brand-black/10 p-8 transition-all hover:border-brand-red/30 hover:bg-brand-black"
                style={{
                  clipPath: index % 2 === 0
                    ? "polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px)"
                    : "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))",
                }}
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center bg-brand-red/10 transition-colors group-hover:bg-brand-red">
                  <service.icon className="h-6 w-6 text-brand-red transition-colors group-hover:text-white" />
                </div>
                <h3 className="text-lg font-bold uppercase tracking-tight text-brand-black transition-colors group-hover:text-white">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-black/60 transition-colors group-hover:text-white/70">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-black py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">Global Reach</span>
            <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-white md:text-[48px]">
              Coverage by Region
            </h2>
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {destinations.map((dest, index) => (
              <div
                key={dest.region}
                className="border border-white/10 bg-white/5 p-6 transition-all hover:border-brand-red/30 hover:bg-white/[0.08]"
                style={{
                  clipPath: index === 0
                    ? "polygon(16px 0, 100% 0, 100% 100%, 0 100%, 0 16px)"
                    : index === 3
                    ? "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)"
                    : "none",
                }}
              >
                <Globe className="mb-4 h-8 w-8 text-brand-red" />
                <h3 className="text-xl font-bold text-white">{dest.region}</h3>
                <p className="mt-4 text-2xl font-bold text-white">{dest.countries}</p>
                <p className="mt-1 text-sm text-white/50">countries covered</p>
                <p className="mt-2 text-sm text-brand-red">~{dest.transit} transit</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">Documentation</span>
              <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-brand-black md:text-[48px]">
                We Handle the Paperwork
              </h2>
              <p className="mt-6 text-base leading-relaxed text-brand-black/60">
                International shipping requires extensive documentation. Our experts manage all customs declarations, bills of lading, certificates of origin, and compliance requirements.
              </p>
              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-4">
                  <CheckCircle2 className="h-5 w-5 text-brand-red" />
                  <span className="text-sm text-brand-black">Customs clearance support</span>
                </div>
                <div className="flex items-center gap-4">
                  <CheckCircle2 className="h-5 w-5 text-brand-red" />
                  <span className="text-sm text-brand-black">Import/export documentation</span>
                </div>
                <div className="flex items-center gap-4">
                  <CheckCircle2 className="h-5 w-5 text-brand-red" />
                  <span className="text-sm text-brand-black">Trade compliance advisory</span>
                </div>
              </div>
            </div>
            <div
              className="bg-brand-black p-8 md:p-10"
              style={{
                clipPath: "polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px)",
              }}
            >
              <h3 className="text-xl font-bold uppercase tracking-tight text-white">
                Request Shipping Quote
              </h3>
              <p className="mt-2 text-sm text-white/60">Get competitive rates for international shipments.</p>
              <form className="mt-8 space-y-5">
                <div>
                  <label className="text-xs font-medium uppercase tracking-wider text-white/40">Origin Country</label>
                  <input
                    type="text"
                    className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-white placeholder:text-white/30 focus:border-brand-red focus:outline-none"
                    placeholder="e.g., United States"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium uppercase tracking-wider text-white/40">Destination Country</label>
                  <input
                    type="text"
                    className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-white placeholder:text-white/30 focus:border-brand-red focus:outline-none"
                    placeholder="e.g., Germany"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium uppercase tracking-wider text-white/40">Cargo Type</label>
                  <select className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-white focus:border-brand-red focus:outline-none">
                    <option value="" className="bg-brand-black">Select type</option>
                    <option value="fcl" className="bg-brand-black">Full Container (FCL)</option>
                    <option value="lcl" className="bg-brand-black">Less than Container (LCL)</option>
                    <option value="air" className="bg-brand-black">Air Freight</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="group mt-4 flex w-full items-center justify-center gap-2 bg-brand-red px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-all hover:brightness-110"
                  style={{
                    clipPath: "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)",
                  }}
                >
                  Get Quote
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
                <p className="text-xs font-medium uppercase tracking-wider text-white/40">Need international shipping?</p>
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
