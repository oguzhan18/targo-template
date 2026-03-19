"use client"

import Link from "next/link"
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react"

const footerLinks = {
  services: [
    { label: "Road Freight", href: "/services/road-freight" },
    { label: "Global Shipping", href: "/services/global-shipping" },
    { label: "Express Delivery", href: "/services/express-delivery" },
    { label: "Warehousing", href: "/services/warehousing" },
    { label: "Supply Chain", href: "/services/supply-chain" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Our Team", href: "/company/our-team" },
    { label: "Careers", href: "/company/careers" },
    { label: "Press", href: "/company/press" },
    { label: "Partners", href: "/company/partners" },
  ],
  resources: [
    { label: "Blog", href: "/resources/blog" },
    { label: "Case Studies", href: "/resources/case-studies" },
    { label: "Documentation", href: "/resources/documentation" },
    { label: "Help Center", href: "/resources/help-center" },
    { label: "Contact", href: "/contact" },
  ],
}

const socialLinks = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
]

export function Footer() {
  return (
    <footer className="bg-brand-black">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-8 py-16 md:px-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <svg
                width="40"
                height="40"
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-10 w-10"
              >
                <path
                  d="M20 4L36 12V28L20 36L4 28V12L20 4Z"
                  stroke="white"
                  strokeWidth="2"
                  fill="none"
                />
                <path
                  d="M20 4V36M4 12L36 28M36 12L4 28"
                  stroke="white"
                  strokeWidth="2"
                />
              </svg>
              <span className="text-2xl font-bold tracking-tight text-white">
                targo
              </span>
            </Link>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/50">
              Streamlining global logistics with innovative technology and dedicated service since 2010.
            </p>

            {/* Social Links */}
            <div className="mt-8 flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center border border-white/10 text-white/50 transition-all hover:border-brand-red hover:bg-brand-red hover:text-white"
                  style={{
                    clipPath: "polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)",
                  }}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

            {/* Services Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Services
            </h4>
            <ul className="mt-6 space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 transition-colors hover:text-brand-red"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Company
            </h4>
            <ul className="mt-6 space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 transition-colors hover:text-brand-red"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Resources
            </h4>
            <ul className="mt-6 space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 transition-colors hover:text-brand-red"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-16 border-t border-white/10 pt-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h4 className="text-lg font-bold text-white">Stay Updated</h4>
              <p className="mt-1 text-sm text-white/50">
                Subscribe to our newsletter for the latest logistics insights.
              </p>
            </div>
            <form className="flex gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border border-white/20 bg-transparent px-5 py-3 text-sm text-white placeholder:text-white/30 focus:border-brand-red focus:outline-none md:w-64"
                style={{
                  clipPath: "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)",
                }}
              />
              <button
                type="submit"
                className="whitespace-nowrap bg-brand-red px-6 py-3 text-sm font-semibold text-white transition-all hover:brightness-110"
                style={{
                  clipPath: "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)",
                }}
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-8 py-6 text-center md:flex-row md:px-16 md:text-left">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} Targo Logistics. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="text-xs text-white/40 transition-colors hover:text-white/60">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="text-xs text-white/40 transition-colors hover:text-white/60">
              Terms of Service
            </Link>
            <Link href="/cookie-policy" className="text-xs text-white/40 transition-colors hover:text-white/60">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
