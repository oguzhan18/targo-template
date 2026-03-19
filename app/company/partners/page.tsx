import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Handshake, Phone, ArrowRight, CheckCircle2, Globe, Truck, Package } from "lucide-react"

const partnerTypes = [
  {
    icon: Truck,
    title: "Carrier Partners",
    description: "Join our network of trucking companies, airlines, and shipping lines to expand your reach.",
  },
  {
    icon: Package,
    title: "Warehouse Partners",
    description: "Collaborate with our fulfillment network to offer storage and distribution services.",
  },
  {
    icon: Globe,
    title: "Technology Partners",
    description: "Integrate your solutions with our platform to serve mutual customers better.",
  },
]

const benefits = [
  "Access to Targo's global network of shippers",
  "Competitive rates and volume discounts",
  "Dedicated account management",
  "Real-time tracking and reporting tools",
  "Co-marketing opportunities",
  "Priority freight allocation",
]

const partners = ["GlobalFreight Inc.", "ExpressCarriers", "LogiTech Solutions", "FastShip Network", "CargoConnect", "SupplyChain Pro"]

export default function PartnersPage() {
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
                <Link href="/company" className="text-white/50 transition-colors hover:text-white">Company</Link>
              </li>
              <li className="text-white/30">/</li>
              <li className="text-brand-red">Partners</li>
            </ol>
          </nav>

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <span className="inline-block bg-brand-red/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-brand-red">
                Partnership Program
              </span>
              <h1 className="mt-6 text-[42px] font-bold uppercase leading-[1.05] tracking-[-0.04em] text-white md:text-[64px]">
                Grow With Targo
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/60">
                Join our partner ecosystem and unlock new business opportunities. Whether you're a carrier, warehouse operator, or technology provider, we have a place for you.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="#become-partner"
                  className="inline-flex items-center gap-2 bg-brand-red px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-all hover:brightness-110"
                  style={{
                    clipPath: "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)",
                  }}
                >
                  Become a Partner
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
                <span className="text-[40px] font-bold leading-none text-brand-red md:text-[56px]">200+</span>
                <span className="mt-2 text-sm font-medium text-white/60">Active Partners</span>
              </div>
              <div
                className="flex flex-col justify-center bg-brand-red p-6 md:p-8"
                style={{
                  clipPath: "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)",
                }}
              >
                <span className="text-[40px] font-bold leading-none text-white md:text-[56px]">45+</span>
                <span className="mt-2 text-sm font-medium text-white/80">Countries</span>
              </div>
              <div
                className="flex flex-col justify-center bg-brand-red p-6 md:p-8"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%)",
                }}
              >
                <span className="text-[40px] font-bold leading-none text-white md:text-[56px]">$500M+</span>
                <span className="mt-2 text-sm font-medium text-white/80">Freight Volume</span>
              </div>
              <div
                className="flex flex-col justify-center bg-white/5 p-6 backdrop-blur-sm md:p-8"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 100% 100%, 16px 100%, 0 calc(100% - 16px))",
                }}
              >
                <span className="text-[40px] font-bold leading-none text-brand-red md:text-[56px]">98%</span>
                <span className="mt-2 text-sm font-medium text-white/60">Partner Retention</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">Partnership Types</span>
            <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-brand-black md:text-[48px]">
              Partner With Us
            </h2>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {partnerTypes.map((type, index) => (
              <div
                key={type.title}
                className="group border border-brand-black/10 p-8 transition-all hover:border-brand-red/30 hover:bg-brand-black"
                style={{
                  clipPath: index === 0
                    ? "polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px)"
                    : index === 2
                    ? "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))"
                    : "none",
                }}
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center bg-brand-red/10 transition-colors group-hover:bg-brand-red">
                  <type.icon className="h-6 w-6 text-brand-red transition-colors group-hover:text-white" />
                </div>
                <h3 className="text-lg font-bold uppercase tracking-tight text-brand-black transition-colors group-hover:text-white">
                  {type.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-black/60 transition-colors group-hover:text-white/70">
                  {type.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-black py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">Partner Benefits</span>
              <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-white md:text-[48px]">
                Why Partner With Targo
              </h2>
              <p className="mt-6 text-base leading-relaxed text-white/60">
                Our partners benefit from our extensive network, technology platform, and industry expertise. We're committed to helping our partners grow their businesses.
              </p>
              <div className="mt-8 space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <CheckCircle2 className="h-5 w-5 text-brand-red" />
                    <span className="text-sm text-white/80">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">Our Partners</span>
              <h3 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-white md:text-[48px]">
                Trusted By Industry Leaders
              </h3>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {partners.map((partner, index) => (
                  <div
                    key={partner}
                    className="flex items-center justify-center border border-white/10 bg-white/5 p-6 transition-all hover:border-brand-red/30"
                    style={{
                      clipPath: index % 4 === 0
                        ? "polygon(8px 0, 100% 0, 100% 100%, 0 100%, 0 8px)"
                        : index % 4 === 3
                        ? "polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)"
                        : "none",
                    }}
                  >
                    <span className="font-semibold text-white/60">{partner}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="become-partner" className="bg-white py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">Get Started</span>
              <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-brand-black md:text-[48px]">
                Become a Partner
              </h2>
              <p className="mt-6 text-base leading-relaxed text-brand-black/60">
                Ready to join our partner network? Fill out the form and our partnerships team will reach out within 48 hours to discuss opportunities.
              </p>
            </div>
            <div
              className="bg-brand-black p-8 md:p-10"
              style={{
                clipPath: "polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px)",
              }}
            >
              <h3 className="text-xl font-bold uppercase tracking-tight text-white">Partner Application</h3>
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
                    <label className="text-xs font-medium uppercase tracking-wider text-white/40">Contact Name</label>
                    <input
                      type="text"
                      className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-white placeholder:text-white/30 focus:border-brand-red focus:outline-none"
                      placeholder="Your name"
                    />
                  </div>
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="text-xs font-medium uppercase tracking-wider text-white/40">Partner Type</label>
                    <select className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-white focus:border-brand-red focus:outline-none">
                      <option value="" className="bg-brand-black">Select type</option>
                      <option value="carrier" className="bg-brand-black">Carrier Partner</option>
                      <option value="warehouse" className="bg-brand-black">Warehouse Partner</option>
                      <option value="technology" className="bg-brand-black">Technology Partner</option>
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
                <div>
                  <label className="text-xs font-medium uppercase tracking-wider text-white/40">About Your Business</label>
                  <textarea
                    rows={3}
                    className="mt-2 w-full resize-none border-b border-white/20 bg-transparent py-3 text-white placeholder:text-white/30 focus:border-brand-red focus:outline-none"
                    placeholder="Tell us about your services and how you'd like to partner with Targo..."
                  />
                </div>
                <button
                  type="submit"
                  className="group mt-4 flex w-full items-center justify-center gap-2 bg-brand-red px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-all hover:brightness-110"
                  style={{
                    clipPath: "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)",
                  }}
                >
                  Submit Application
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
                <Handshake className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-white/40">Partnership Inquiries</p>
                <p className="text-lg font-bold text-white">partners@targo.com</p>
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
