"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { X, Menu } from "lucide-react"

interface HeaderProps {
  variant?: "transparent" | "solid"
}

export function Header({ variant = "transparent" }: HeaderProps) {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact Us" },
  ]

  const isActive = (href: string) => pathname === href

  return (
    <header
      className={`w-full px-8 py-6 md:px-16 md:py-8 ${
        variant === "solid" ? "bg-brand-black" : ""
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <svg
            width="40"
            height="40"
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8 md:h-10 md:w-10"
            aria-hidden="true"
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

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-opacity hover:opacity-80 ${
                isActive(link.href) ? "text-brand-red" : "text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Contact Button - Desktop */}
        <Link
          href="/contact"
          className="hidden bg-brand-red px-5 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110 md:block"
          style={{
            clipPath:
              "polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)",
          }}
        >
          Contact Us
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="flex h-10 w-10 items-center justify-center text-white md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <nav
          className="mt-6 flex flex-col gap-4 border-t border-white/10 pt-6 md:hidden"
          aria-label="Mobile navigation"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-lg font-medium ${
                isActive(link.href) ? "text-brand-red" : "text-white"
              }`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="mt-2 inline-flex w-fit bg-brand-red px-6 py-3 text-sm font-semibold text-white"
            style={{
              clipPath:
                "polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)",
            }}
            onClick={() => setMobileMenuOpen(false)}
          >
            Get Started
          </Link>
        </nav>
      )}
    </header>
  )
}
