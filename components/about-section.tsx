"use client"

import { CheckCircle2 } from "lucide-react"

const highlights = [
  "Industry-leading delivery times",
  "Advanced fleet management technology",
  "Sustainable logistics practices",
  "Customized enterprise solutions",
]

export function AboutSection() {
  return (
    <section className="bg-white py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-8 md:px-16">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image Grid */}
          <div className="relative grid grid-cols-2 gap-4">
            {/* Main Large Image */}
            <div
              className="col-span-2 aspect-[16/10] overflow-hidden bg-brand-black/5"
              style={{
                clipPath: "polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px)",
              }}
            >
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-black to-brand-black/80">
                <div className="text-center">
                  <svg
                    className="mx-auto h-16 w-16 text-brand-red"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                    />
                  </svg>
                  <p className="mt-4 text-sm font-medium text-white/60">Global Network</p>
                </div>
              </div>
            </div>

            {/* Small Image 1 */}
            <div
              className="aspect-square overflow-hidden bg-brand-red"
              style={{
                clipPath: "polygon(12px 0, 100% 0, 100% 100%, 0 100%, 0 12px)",
              }}
            >
              <div className="flex h-full w-full items-center justify-center">
                <div className="text-center">
                  <span className="text-[32px] font-bold text-white">2010</span>
                  <p className="mt-1 text-xs font-medium text-white/80">Founded</p>
                </div>
              </div>
            </div>

            {/* Small Image 2 */}
            <div
              className="aspect-square overflow-hidden bg-brand-black/5"
              style={{
                clipPath: "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%)",
              }}
            >
              <div className="flex h-full w-full items-center justify-center bg-brand-black">
                <div className="text-center">
                  <span className="text-[32px] font-bold text-white">500+</span>
                  <p className="mt-1 text-xs font-medium text-white/60">Team Members</p>
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div
              className="absolute -bottom-4 -right-4 flex items-center gap-3 bg-white px-5 py-4 shadow-xl md:-right-8"
              style={{
                clipPath: "polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)",
              }}
            >
              <div className="flex h-12 w-12 items-center justify-center bg-brand-red">
                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-medium text-brand-black/50">ISO Certified</p>
                <p className="text-sm font-bold text-brand-black">Quality Assured</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-col justify-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">
              About Us
            </span>
            <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-brand-black md:text-[48px]">
              Moving the World Forward
            </h2>
            <p className="mt-6 text-base leading-relaxed text-brand-black/60">
              Since 2010, Targo has been at the forefront of logistics innovation. We combine 
              cutting-edge technology with deep industry expertise to deliver seamless transportation 
              solutions that keep businesses moving.
            </p>
            <p className="mt-4 text-base leading-relaxed text-brand-black/60">
              Our global network spans 45 countries, powered by a dedicated team of 500+ logistics 
              professionals committed to excellence in every shipment.
            </p>

            {/* Highlights */}
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-brand-red" />
                  <span className="text-sm font-medium text-brand-black">{item}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-wrap gap-4">
              <button
                className="bg-brand-red px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-all hover:brightness-110"
                style={{
                  clipPath: "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)",
                }}
              >
                Our Story
              </button>
              <button
                className="border-2 border-brand-black/20 px-8 py-4 text-sm font-semibold uppercase tracking-wide text-brand-black transition-all hover:border-brand-black hover:bg-brand-black hover:text-white"
                style={{
                  clipPath: "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)",
                }}
              >
                Meet the Team
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
