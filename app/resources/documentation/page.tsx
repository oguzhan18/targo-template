import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Book, Search, ExternalLink, Download, ArrowRight } from "lucide-react"

const categories = [
  {
    name: "Getting Started",
    docs: 12,
    icon: Book,
    articles: [
      { title: "Quick Start Guide", description: "Get up and running with Targo in 5 minutes" },
      { title: "Account Setup", description: "Configure your account and preferences" },
      { title: "Platform Overview", description: "Learn the basics of our platform" },
    ],
  },
  {
    name: "Shipping & Tracking",
    docs: 24,
    icon: Search,
    articles: [
      { title: "Creating Shipments", description: "Step-by-step shipment creation guide" },
      { title: "Tracking API Integration", description: "Integrate real-time tracking" },
      { title: "Delivery Notifications", description: "Set up customer notifications" },
    ],
  },
]

const popularDocs = [
  { title: "API Reference Guide", views: "45K" },
  { title: "Rate Calculator Integration", views: "32K" },
  { title: "Webhook Configuration", views: "28K" },
  { title: "Warehouse Management Setup", views: "21K" },
  { title: "Multi-Carrier Shipping", views: "18K" },
]

export default function DocumentationPage() {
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
                <Link href="/resources" className="text-white/50 transition-colors hover:text-white">Resources</Link>
              </li>
              <li className="text-white/30">/</li>
              <li className="text-brand-red">Documentation</li>
            </ol>
          </nav>

          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block bg-brand-red/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-brand-red">
              Developer Resources
            </span>
            <h1 className="mt-6 text-[42px] font-bold uppercase leading-[1.05] tracking-[-0.04em] text-white md:text-[64px]">
              Documentation
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-white/60">
              Complete guides, API references, and tutorials to help you integrate and optimize Targo's logistics solutions.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-2xl">
            <div className="relative">
              <div className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2">
                <Search className="h-5 w-5 text-white/40" />
              </div>
              <input
                type="text"
                placeholder="Search documentation..."
                className="block w-full border border-white/20 bg-white/5 py-4 pl-14 pr-5 text-white placeholder:text-white/30 focus:border-brand-red focus:outline-none"
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-4">
                <kbd className="hidden border border-white/20 bg-white/10 px-2 py-1 text-xs text-white/50 sm:block">⌘K</kbd>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">Browse by Category</span>
            <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-brand-black md:text-[48px]">
              Documentation Sections
            </h2>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {categories.map((category, index) => (
              <div
                key={category.name}
                className="border border-brand-black/10 p-8 transition-all hover:border-brand-red/30"
                style={{
                  clipPath: index % 2 === 0
                    ? "polygon(16px 0, 100% 0, 100% 100%, 0 100%, 0 16px)"
                    : "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)",
                }}
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center bg-brand-red">
                      <category.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-brand-black">{category.name}</h3>
                      <p className="text-sm text-brand-black/50">{category.docs} articles</p>
                    </div>
                  </div>
                  <Link href="#" className="text-sm font-semibold text-brand-red">
                    View All
                  </Link>
                </div>
                <div className="space-y-4">
                  {category.articles.map((article) => (
                    <Link key={article.title} href="#" className="group block">
                      <p className="font-medium text-brand-black group-hover:text-brand-red">{article.title}</p>
                      <p className="mt-1 text-sm text-brand-black/50">{article.description}</p>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-black py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">Most Viewed</span>
            <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-white md:text-[48px]">
              Popular Documentation
            </h2>
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {popularDocs.map((doc, index) => (
              <Link
                key={doc.title}
                href="#"
                className="group flex items-center justify-between border border-white/10 bg-white/5 p-6 transition-all hover:border-brand-red/30 hover:bg-white/[0.08]"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-8 w-8 items-center justify-center bg-brand-red text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-white group-hover:text-brand-red">{doc.title}</p>
                    <p className="mt-1 text-sm text-white/50">{doc.views} views</p>
                  </div>
                </div>
                <ExternalLink className="h-5 w-5 text-white/30 transition-colors group-hover:text-brand-red" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">API Access</span>
              <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-brand-black md:text-[48px]">
                Developer API
              </h2>
              <p className="mt-6 text-base leading-relaxed text-brand-black/60">
                Integrate Targo's logistics capabilities directly into your systems. Our RESTful API provides access to shipping, tracking, rate calculation, and more.
              </p>
              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-1.5 w-1.5 rounded-full bg-brand-red" />
                  <span className="text-sm text-brand-black">RESTful API with JSON responses</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-1.5 w-1.5 rounded-full bg-brand-red" />
                  <span className="text-sm text-brand-black">Sandbox environment for testing</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-1.5 w-1.5 rounded-full bg-brand-red" />
                  <span className="text-sm text-brand-black">SDKs for major programming languages</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-1.5 w-1.5 rounded-full bg-brand-red" />
                  <span className="text-sm text-brand-black">24/7 technical support</span>
                </div>
              </div>
              <Link
                href="#"
                className="mt-8 inline-flex items-center gap-2 bg-brand-red px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-all hover:brightness-110"
                style={{
                  clipPath: "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)",
                }}
              >
                Get API Key
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div
              className="bg-brand-black p-8 md:p-10"
              style={{
                clipPath: "polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px)",
              }}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white">Quick Example</h3>
                <button className="flex items-center gap-2 text-sm text-brand-red">
                  <Download className="h-4 w-4" />
                  Copy
                </button>
              </div>
              <pre className="mt-6 overflow-x-auto text-sm text-white/70">
{`// Create a shipment
const shipment = await targo.shipments.create({
  origin: {
    address: "123 Main St",
    city: "New York",
    country: "US"
  },
  destination: {
    address: "456 Oak Ave", 
    city: "Los Angeles",
    country: "US"
  },
  packages: [{
    weight: 5,
    dimensions: "10x8x4"
  }]
});`}
              </pre>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
