import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Briefcase, TrendingUp, Clock, ArrowRight } from "lucide-react"

const caseStudies = [
  {
    slug: "techflow-supply-chain",
    company: "TechFlow Inc.",
    industry: "Technology",
    title: "How TechFlow Reduced Delivery Times by 40%",
    excerpt: "A leading tech company transformed their supply chain operations with Targo's integrated logistics platform, resulting in faster deliveries and reduced costs.",
    results: ["40% faster deliveries", "$2M annual savings", "99.2% on-time rate"],
    logo: "TF",
    featured: true,
  },
  {
    slug: "freshgoods-cold-chain",
    company: "FreshGoods Ltd.",
    industry: "Food & Beverage",
    title: "Ensuring Freshness from Farm to Table",
    excerpt: "FreshGoods partnered with Targo to build a cold chain solution that maintains product quality while expanding to new markets.",
    results: ["100% temperature compliance", "30% waste reduction", "Next-day national delivery"],
    logo: "FG",
    featured: false,
  },
  {
    slug: "globalretail-ecommerce",
    company: "Global Retail Co.",
    industry: "E-commerce",
    title: "Scaling E-commerce Fulfillment for Peak Seasons",
    excerpt: "A major retailer prepared for 10x volume increases during peak seasons with Targo's flexible fulfillment solution.",
    results: ["10x scalable capacity", "24hr order processing", "99.5% order accuracy"],
    logo: "GR",
    featured: false,
  },
  {
    slug: "metroship-international",
    company: "MetroShip",
    industry: "Automotive",
    title: "Streamlining International Parts Logistics",
    excerpt: "MetroShip optimized their global parts distribution network, reducing lead times and improving dealer satisfaction.",
    results: ["45% shorter lead times", "98.5% parts availability", "15+ countries served"],
    logo: "MS",
    featured: false,
  },
  {
    slug: "swifttrade-warehousing",
    company: "SwiftTrade",
    industry: "Wholesale",
    title: "Modernizing Warehouse Operations",
    excerpt: "A wholesale distributor transformed their outdated warehouses into modern fulfillment centers with Targo's technology.",
    results: ["60% faster picking", "Real-time inventory", "50% labor savings"],
    logo: "ST",
    featured: false,
  },
  {
    slug: "cargomax-last-mile",
    company: "CargoMax",
    industry: "Logistics",
    title: "Revolutionizing Last-Mile Delivery",
    excerpt: "CargoMax expanded their delivery network with Targo's last-mile platform, reaching new customers efficiently.",
    results: ["200% network growth", "Same-day delivery", "30% cost reduction"],
    logo: "CM",
    featured: false,
  },
]

export default function CaseStudiesPage() {
  const featuredStudy = caseStudies.find(s => s.featured)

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
              <li className="text-brand-red">Case Studies</li>
            </ol>
          </nav>

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <span className="inline-block bg-brand-red/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-brand-red">
                Success Stories
              </span>
              <h1 className="mt-6 text-[42px] font-bold uppercase leading-[1.05] tracking-[-0.04em] text-white md:text-[64px]">
                Case Studies
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/60">
                Discover how leading companies transformed their logistics operations with Targo. Real results, measurable impact.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div
                className="flex flex-col justify-center bg-white/5 p-6 backdrop-blur-sm md:p-8"
                style={{
                  clipPath: "polygon(16px 0, 100% 0, 100% 100%, 0 100%, 0 16px)",
                }}
              >
                <span className="text-[40px] font-bold leading-none text-brand-red md:text-[56px]">50+</span>
                <span className="mt-2 text-sm font-medium text-white/60">Case Studies</span>
              </div>
              <div
                className="flex flex-col justify-center bg-brand-red p-6 md:p-8"
                style={{
                  clipPath: "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)",
                }}
              >
                <span className="text-[40px] font-bold leading-none text-white md:text-[56px]">30%</span>
                <span className="mt-2 text-sm font-medium text-white/80">Avg Cost Savings</span>
              </div>
              <div
                className="flex flex-col justify-center bg-brand-red p-6 md:p-8"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%)",
                }}
              >
                <span className="text-[40px] font-bold leading-none text-white md:text-[56px]">98%</span>
                <span className="mt-2 text-sm font-medium text-white/80">Avg On-Time Rate</span>
              </div>
              <div
                className="flex flex-col justify-center bg-white/5 p-6 backdrop-blur-sm md:p-8"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 100% 100%, 16px 100%, 0 calc(100% - 16px))",
                }}
              >
                <span className="text-[40px] font-bold leading-none text-brand-red md:text-[56px]">15</span>
                <span className="mt-2 text-sm font-medium text-white/60">Industries Served</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {featuredStudy && (
        <section className="bg-white py-12">
          <div className="mx-auto max-w-7xl px-8 md:px-16">
            <Link href={`/resources/case-studies/${featuredStudy.slug}`} className="group block">
              <div
                className="relative overflow-hidden bg-brand-black"
                style={{
                  clipPath: "polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px)",
                }}
              >
                <div className="grid gap-8 p-8 md:grid-cols-2 md:p-16 lg:gap-20">
                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <div className="flex h-16 w-16 items-center justify-center bg-brand-red text-2xl font-bold text-white">
                        {featuredStudy.logo}
                      </div>
                      <div>
                        <p className="font-bold text-white">{featuredStudy.company}</p>
                        <p className="text-sm text-white/50">{featuredStudy.industry}</p>
                      </div>
                    </div>
                    <h2 className="mt-6 text-[28px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-white md:text-[36px]">
                      {featuredStudy.title}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-white/60">
                      {featuredStudy.excerpt}
                    </p>
                    <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-red">
                      Read Full Case Study
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    {featuredStudy.results.map((result, i) => (
                      <div key={i} className="bg-white/10 p-4 text-center">
                        <p className="text-lg font-bold text-white">{result}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      <section className="bg-white py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {caseStudies.filter(s => !s.featured).map((study, index) => (
              <Link
                key={study.slug}
                href={`/resources/case-studies/${study.slug}`}
                className="group"
              >
                <article
                  className="h-full border border-brand-black/10 transition-all hover:border-brand-red/30"
                  style={{
                    clipPath: index % 3 === 0
                      ? "polygon(16px 0, 100% 0, 100% 100%, 0 100%, 0 16px)"
                      : index % 3 === 2
                      ? "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)"
                      : "none",
                  }}
                >
                  <div className="p-6">
                    <div className="mb-4 flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center bg-brand-black text-lg font-bold text-white">
                        {study.logo}
                      </div>
                      <div>
                        <p className="font-bold text-brand-black">{study.company}</p>
                        <p className="text-sm text-brand-black/50">{study.industry}</p>
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-brand-black group-hover:text-brand-red">
                      {study.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-black/60 line-clamp-2">
                      {study.excerpt}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {study.results.slice(0, 2).map((result, i) => (
                        <span key={i} className="bg-brand-red/10 px-2 py-1 text-xs font-medium text-brand-red">
                          {result}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>

          <div className="mt-16 text-center">
            <button
              className="inline-flex items-center gap-2 border border-brand-black/20 px-8 py-4 text-sm font-semibold uppercase tracking-wide text-brand-black transition-all hover:border-brand-red hover:bg-brand-red hover:text-white"
              style={{
                clipPath: "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)",
              }}
            >
              View All Case Studies
            </button>
          </div>
        </div>
      </section>

      <section className="bg-brand-black py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">Next Step</span>
              <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-white md:text-[48px]">
                Want Results Like These?
              </h2>
              <p className="mt-6 text-base leading-relaxed text-white/60">
                Let us analyze your current operations and show you how Targo can transform your logistics. Get a customized assessment.
              </p>
              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 bg-brand-red px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-all hover:brightness-110"
                style={{
                  clipPath: "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)",
                }}
              >
                Request Assessment
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-4 border border-white/10 bg-white/5 p-6">
                <TrendingUp className="h-8 w-8 text-brand-red" />
                <div>
                  <p className="text-2xl font-bold text-white">$500M+</p>
                  <p className="text-sm text-white/50">Customer Savings</p>
                </div>
              </div>
              <div className="flex items-center gap-4 border border-white/10 bg-white/5 p-6">
                <Clock className="h-8 w-8 text-brand-red" />
                <div>
                  <p className="text-2xl font-bold text-white">50+</p>
                  <p className="text-sm text-white/50">Million Deliveries</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
