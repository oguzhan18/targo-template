"use client"

import { ArrowRight, Mail, MapPin, Phone } from "lucide-react"

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-white py-20 md:py-32">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-8 md:px-16">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* CTA Content */}
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">
              Get Started Today
            </span>
            <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-brand-black md:text-[48px]">
              Ready to Transform Your Logistics?
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-brand-black/60">
              Join thousands of businesses that trust Targo for their shipping needs. 
              Get a customized quote and see how we can optimize your supply chain.
            </p>

            {/* Contact Info */}
            <div className="mt-10 space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center bg-brand-red/10">
                  <Phone className="h-5 w-5 text-brand-red" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-brand-black/40">Call Us</p>
                  <p className="font-semibold text-brand-black">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center bg-brand-red/10">
                  <Mail className="h-5 w-5 text-brand-red" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-brand-black/40">Email</p>
                  <p className="font-semibold text-brand-black">hello@targo.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center bg-brand-red/10">
                  <MapPin className="h-5 w-5 text-brand-red" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-brand-black/40">Headquarters</p>
                  <p className="font-semibold text-brand-black">New York, NY 10001</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div
            className="bg-brand-black p-8 md:p-10"
            style={{
              clipPath: "polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px)",
            }}
          >
            <h3 className="text-xl font-bold uppercase tracking-tight text-white">
              Request a Quote
            </h3>
            <p className="mt-2 text-sm text-white/60">
              Fill out the form and we'll get back to you within 24 hours.
            </p>

            <form className="mt-8 space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="text-xs font-medium uppercase tracking-wider text-white/40">
                    First Name
                  </label>
                  <input
                    type="text"
                    className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-white placeholder:text-white/30 focus:border-brand-red focus:outline-none"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium uppercase tracking-wider text-white/40">
                    Last Name
                  </label>
                  <input
                    type="text"
                    className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-white placeholder:text-white/30 focus:border-brand-red focus:outline-none"
                    placeholder="Doe"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium uppercase tracking-wider text-white/40">
                  Email Address
                </label>
                <input
                  type="email"
                  className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-white placeholder:text-white/30 focus:border-brand-red focus:outline-none"
                  placeholder="john@company.com"
                />
              </div>
              <div>
                <label className="text-xs font-medium uppercase tracking-wider text-white/40">
                  Service Type
                </label>
                <select
                  className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-white focus:border-brand-red focus:outline-none"
                >
                  <option value="" className="bg-brand-black">Select a service</option>
                  <option value="freight" className="bg-brand-black">Road Freight</option>
                  <option value="shipping" className="bg-brand-black">Global Shipping</option>
                  <option value="express" className="bg-brand-black">Express Delivery</option>
                  <option value="warehouse" className="bg-brand-black">Warehousing</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium uppercase tracking-wider text-white/40">
                  Message
                </label>
                <textarea
                  rows={3}
                  className="mt-2 w-full resize-none border-b border-white/20 bg-transparent py-3 text-white placeholder:text-white/30 focus:border-brand-red focus:outline-none"
                  placeholder="Tell us about your logistics needs..."
                />
              </div>
              <button
                type="submit"
                className="group mt-4 flex w-full items-center justify-center gap-2 bg-brand-red px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-all hover:brightness-110"
                style={{
                  clipPath: "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)",
                }}
              >
                Send Request
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
