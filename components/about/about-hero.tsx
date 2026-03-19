import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-brand-black pb-20 pt-12 md:pb-32 md:pt-16">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="grid-pattern"
              width="60"
              height="60"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 60 0 L 0 0 0 60"
                fill="none"
                stroke="white"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-pattern)" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-8 md:px-16">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-2 text-sm">
            <li>
              <Link href="/" className="text-white/50 transition-colors hover:text-white">
                Home
              </Link>
            </li>
            <li className="text-white/30">/</li>
            <li className="text-brand-red">About Us</li>
          </ol>
        </nav>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Content */}
          <div>
            <span className="inline-block bg-brand-red/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-brand-red">
              Our Story
            </span>
            <h1 className="mt-6 text-[42px] font-bold uppercase leading-[1.05] tracking-[-0.04em] text-white md:text-[64px]">
              Pioneering Global Logistics
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/60">
              Since 2010, Targo has revolutionized the logistics industry by combining 
              cutting-edge technology with unwavering commitment to customer excellence.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-brand-red px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-all hover:brightness-110"
                style={{
                  clipPath:
                    "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)",
                }}
              >
                Work With Us
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div
              className="flex flex-col justify-center bg-white/5 p-6 backdrop-blur-sm md:p-8"
              style={{
                clipPath:
                  "polygon(16px 0, 100% 0, 100% 100%, 0 100%, 0 16px)",
              }}
            >
              <span className="text-[40px] font-bold leading-none text-brand-red md:text-[56px]">
                15K+
              </span>
              <span className="mt-2 text-sm font-medium text-white/60">
                Daily Deliveries
              </span>
            </div>
            <div
              className="flex flex-col justify-center bg-brand-red p-6 md:p-8"
              style={{
                clipPath:
                  "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)",
              }}
            >
              <span className="text-[40px] font-bold leading-none text-white md:text-[56px]">
                45+
              </span>
              <span className="mt-2 text-sm font-medium text-white/80">
                Countries Served
              </span>
            </div>
            <div
              className="flex flex-col justify-center bg-brand-red p-6 md:p-8"
              style={{
                clipPath:
                  "polygon(0 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%)",
              }}
            >
              <span className="text-[40px] font-bold leading-none text-white md:text-[56px]">
                500+
              </span>
              <span className="mt-2 text-sm font-medium text-white/80">
                Team Members
              </span>
            </div>
            <div
              className="flex flex-col justify-center bg-white/5 p-6 backdrop-blur-sm md:p-8"
              style={{
                clipPath:
                  "polygon(0 0, 100% 0, 100% 100%, 16px 100%, 0 calc(100% - 16px))",
              }}
            >
              <span className="text-[40px] font-bold leading-none text-brand-red md:text-[56px]">
                98%
              </span>
              <span className="mt-2 text-sm font-medium text-white/60">
                On-Time Rate
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
