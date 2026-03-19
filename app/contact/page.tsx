import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactHero } from "@/components/contact/contact-hero"
import { ContactForm } from "@/components/contact/contact-form"
import { OfficesSection } from "@/components/contact/offices-section"
import { FaqSection } from "@/components/contact/faq-section"

export const metadata: Metadata = {
  title: "Contact Us | Targo - Get in Touch Today",
  description:
    "Contact Targo for logistics solutions, freight quotes, and support. 24/7 customer service. Offices worldwide. Call +1 (555) 123-4567 or email hello@targo.com",
  keywords: [
    "contact Targo",
    "logistics support",
    "freight quote",
    "shipping inquiry",
    "customer service",
  ],
  openGraph: {
    title: "Contact Us | Targo - Get in Touch Today",
    description:
      "Contact Targo for logistics solutions, freight quotes, and support. 24/7 customer service.",
    type: "website",
    siteName: "Targo Logistics",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Targo",
    description:
      "Contact Targo for logistics solutions, freight quotes, and support. 24/7 customer service.",
  },
  alternates: {
    canonical: "/contact",
  },
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-brand-black">
      <Header variant="solid" />
      <ContactHero />
      <ContactForm />
      <OfficesSection />
      <FaqSection />
      <Footer />
    </main>
  )
}
