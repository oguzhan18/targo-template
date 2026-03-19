import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AboutHero } from "@/components/about/about-hero"
import { Timeline } from "@/components/about/timeline"
import { TeamSection } from "@/components/about/team-section"
import { ValuesSection } from "@/components/about/values-section"

export const metadata: Metadata = {
  title: "About Us | Targo - Global Logistics Leader Since 2010",
  description:
    "Learn about Targo's journey from a local courier service to a global logistics powerhouse. 500+ team members, 45 countries, 15K+ deliveries daily.",
  keywords: [
    "logistics company",
    "freight services",
    "supply chain",
    "global shipping",
    "transportation",
    "Targo history",
  ],
  openGraph: {
    title: "About Us | Targo - Global Logistics Leader Since 2010",
    description:
      "Learn about Targo's journey from a local courier service to a global logistics powerhouse.",
    type: "website",
    siteName: "Targo Logistics",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Targo",
    description:
      "Learn about Targo's journey from a local courier service to a global logistics powerhouse.",
  },
  alternates: {
    canonical: "/about",
  },
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-brand-black">
      <Header variant="solid" />
      <AboutHero />
      <Timeline />
      <ValuesSection />
      <TeamSection />
      <Footer />
    </main>
  )
}
