"use client"

import { Phone } from "lucide-react"
import Link from "next/link"

export function TargoHero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-brand-black">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source
          src="/assets/video/hero-banner.mp4"
          type="video/mp4"
        />
      </video>

      {/* Content Overlay */}
      <div className="relative z-10 flex min-h-screen flex-col">
        {/* Header */}
        <header className="flex items-center justify-between px-8 py-6 md:px-16 md:py-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <svg
              width="40"
              height="40"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 md:h-10 md:w-10"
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
            <span className="text-xl font-bold tracking-tight text-white md:text-2xl">
              targo
            </span>
          </Link>

          {/* Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            <Link
              href="/"
              className="text-sm font-medium text-white transition-opacity hover:opacity-80"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium text-white transition-opacity hover:opacity-80"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="text-sm font-medium text-white transition-opacity hover:opacity-80"
            >
              Contact Us
            </Link>
          </nav>

          {/* Contact Button */}
          <Link
            href="/contact"
            className="hidden bg-brand-red px-5 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110 md:block"
            style={{
              clipPath: "polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)",
            }}
          >
            Contact Us
          </Link>

          {/* Mobile Menu Button */}
          <button className="flex flex-col gap-1.5 md:hidden">
            <span className="h-0.5 w-6 bg-white" />
            <span className="h-0.5 w-6 bg-white" />
            <span className="h-0.5 w-6 bg-white" />
          </button>
        </header>

        {/* Hero Content */}
        <div className="flex flex-1 flex-col justify-between px-8 pb-8 md:px-16 md:pb-16">
          {/* Main Headline - Upper Third */}
          <div className="mt-8 md:mt-12">
            <h1
              className="max-w-3xl text-[42px] font-bold uppercase leading-[1.05] tracking-[-0.04em] text-white md:text-[64px]"
            >
              Swift and Simple Transport
            </h1>
            <button
              className="mt-8 bg-brand-red px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-all hover:brightness-110"
              style={{
                clipPath: "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)",
              }}
            >
              Get Started
            </button>
          </div>

          {/* Consultation Card - Bottom Left */}
          <div
            className="mt-auto w-full max-w-sm"
            style={{
              background: "linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.05) 100%)",
              backdropFilter: "blur(40px) saturate(180%)",
              WebkitBackdropFilter: "blur(40px) saturate(180%)",
              border: "1px solid rgba(255,255,255,0.12)",
              boxShadow: "inset 0 1px 1px rgba(255,255,255,0.1), 0 8px 32px rgba(0,0,0,0.3)",
            }}
          >
            {/* Diagonal Shine Effect */}
            <div
              className="relative overflow-hidden p-6"
              style={{
                background: "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 50%)",
              }}
            >
              <h3 className="text-lg font-semibold text-white">
                Book a Free Consultation
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                Let our experts help you optimize your logistics and streamline your supply chain.
              </p>
              <button
                className="mt-5 flex items-center gap-2 bg-white px-6 py-3 text-sm font-semibold text-brand-black transition-all hover:bg-white/90"
                style={{
                  clipPath: "polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)",
                }}
              >
                <Phone className="h-4 w-4" />
                Book a Call
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
