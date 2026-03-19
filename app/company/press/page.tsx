import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FileText, Phone, ArrowRight, Calendar, ExternalLink, Download } from "lucide-react"

const pressReleases = [
  {
    date: "March 15, 2026",
    title: "Targo Expands Electric Fleet with 200 New Vehicles",
    excerpt: "Leading logistics company announces major sustainability investment as part of carbon-neutral 2030 initiative.",
    category: "Sustainability",
  },
  {
    date: "February 28, 2026",
    title: "Targo Launches AI-Powered Route Optimization Platform",
    excerpt: "New technology reduces delivery times by 25% and fuel consumption by 15% across North American operations.",
    category: "Technology",
  },
  {
    date: "January 20, 2026",
    title: "Targo Opens New European Hub in Warsaw",
    excerpt: "Strategic expansion strengthens presence in Central and Eastern European markets.",
    category: "Expansion",
  },
]

const mediaAssets = [
  { name: "Brand Guidelines", size: "2.4 MB", format: "PDF" },
  { name: "Logo Package", size: "5.1 MB", format: "ZIP" },
  { name: "Executive Photos", size: "12.3 MB", format: "ZIP" },
  { name: "Product Images", size: "45.8 MB", format: "ZIP" },
]

export default function PressPage() {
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
                <Link href="/company" className="text-white/50 transition-colors hover:text-white">Company</Link>
              </li>
              <li className="text-white/30">/</li>
              <li className="text-brand-red">Press</li>
            </ol>
          </nav>

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <span className="inline-block bg-brand-red/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-brand-red">
                Media Center
              </span>
              <h1 className="mt-6 text-[42px] font-bold uppercase leading-[1.05] tracking-[-0.04em] text-white md:text-[64px]">
                Press & News
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/60">
                The latest news, press releases, and media resources from Targo. For media inquiries, please contact our communications team.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div
                className="flex flex-col justify-center bg-white/5 p-6 backdrop-blur-sm md:p-8"
                style={{
                  clipPath: "polygon(16px 0, 100% 0, 100% 100%, 0 100%, 0 16px)",
                }}
              >
                <span className="text-[40px] font-bold leading-none text-brand-red md:text-[56px]">45+</span>
                <span className="mt-2 text-sm font-medium text-white/60">Countries in News</span>
              </div>
              <div
                className="flex flex-col justify-center bg-brand-red p-6 md:p-8"
                style={{
                  clipPath: "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)",
                }}
              >
                <span className="text-[40px] font-bold leading-none text-white md:text-[56px]">200+</span>
                <span className="mt-2 text-sm font-medium text-white/80">Media Mentions</span>
              </div>
              <div
                className="flex flex-col justify-center bg-brand-red p-6 md:p-8"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%)",
                }}
              >
                <span className="text-[40px] font-bold leading-none text-white md:text-[56px]">15</span>
                <span className="mt-2 text-sm font-medium text-white/80">Press Releases</span>
              </div>
              <div
                className="flex flex-col justify-center bg-white/5 p-6 backdrop-blur-sm md:p-8"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 100% 100%, 16px 100%, 0 calc(100% - 16px))",
                }}
              >
                <span className="text-[40px] font-bold leading-none text-brand-red md:text-[56px]">24hr</span>
                <span className="mt-2 text-sm font-medium text-white/60">Response Time</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">Latest News</span>
            <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-brand-black md:text-[48px]">
              Press Releases
            </h2>
          </div>

          <div className="mt-16 space-y-6">
            {pressReleases.map((release, index) => (
              <article
                key={release.title}
                className="group border border-brand-black/10 p-8 transition-all hover:border-brand-red/30"
                style={{
                  clipPath: index === 0
                    ? "polygon(16px 0, 100% 0, 100% 100%, 0 100%, 0 16px)"
                    : index === pressReleases.length - 1
                    ? "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)"
                    : "none",
                }}
              >
                <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-block bg-brand-red/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-red">
                    {release.category}
                  </span>
                  <span className="flex items-center gap-1 text-sm text-brand-black/50">
                    <Calendar className="h-4 w-4" />
                    {release.date}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-bold text-brand-black">{release.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-brand-black/60">{release.excerpt}</p>
                <Link
                  href="#"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-red transition-colors hover:text-brand-black"
                >
                  Read More
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="#"
              className="inline-flex items-center gap-2 border border-brand-black/20 px-6 py-3 text-sm font-semibold text-brand-black transition-all hover:border-brand-red hover:bg-brand-red hover:text-white"
              style={{
                clipPath: "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)",
              }}
            >
              View All Press Releases
              <ExternalLink className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-brand-black py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">Media Resources</span>
            <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-white md:text-[48px]">
              Download Assets
            </h2>
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {mediaAssets.map((asset, index) => (
              <div
                key={asset.name}
                className="border border-white/10 bg-white/5 p-6 transition-all hover:border-brand-red/30 hover:bg-white/[0.08]"
                style={{
                  clipPath: index === 0
                    ? "polygon(16px 0, 100% 0, 100% 100%, 0 100%, 0 16px)"
                    : index === 3
                    ? "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)"
                    : "none",
                }}
              >
                <FileText className="h-8 w-8 text-brand-red" />
                <h3 className="mt-4 font-semibold text-white">{asset.name}</h3>
                <p className="mt-1 text-sm text-white/50">{asset.size} • {asset.format}</p>
                <button className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-red transition-colors hover:text-white">
                  <Download className="h-4 w-4" />
                  Download
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">Media Contact</span>
              <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-brand-black md:text-[48px]">
                Press Inquiries
              </h2>
              <p className="mt-6 text-base leading-relaxed text-brand-black/60">
                For media inquiries, interview requests, or additional information, please contact our communications team. We typically respond within 24 hours.
              </p>
              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center bg-brand-red">
                    <FileText className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-brand-black/50">Press Contact</p>
                    <p className="text-lg font-semibold text-brand-black">press@targo.com</p>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="bg-brand-black p-8 md:p-10"
              style={{
                clipPath: "polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px)",
              }}
            >
              <h3 className="text-xl font-bold uppercase tracking-tight text-white">Media Inquiry</h3>
              <form className="mt-8 space-y-5">
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="text-xs font-medium uppercase tracking-wider text-white/40">Name</label>
                    <input
                      type="text"
                      className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-white placeholder:text-white/30 focus:border-brand-red focus:outline-none"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium uppercase tracking-wider text-white/40">Publication</label>
                    <input
                      type="text"
                      className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-white placeholder:text-white/30 focus:border-brand-red focus:outline-none"
                      placeholder="Media outlet"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium uppercase tracking-wider text-white/40">Email</label>
                  <input
                    type="email"
                    className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-white placeholder:text-white/30 focus:border-brand-red focus:outline-none"
                    placeholder="you@publication.com"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium uppercase tracking-wider text-white/40">Inquiry</label>
                  <textarea
                    rows={3}
                    className="mt-2 w-full resize-none border-b border-white/20 bg-transparent py-3 text-white placeholder:text-white/30 focus:border-brand-red focus:outline-none"
                    placeholder="Describe your inquiry..."
                  />
                </div>
                <button
                  type="submit"
                  className="group mt-4 flex w-full items-center justify-center gap-2 bg-brand-red px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-all hover:brightness-110"
                  style={{
                    clipPath: "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)",
                  }}
                >
                  Submit Inquiry
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-black py-12">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center bg-brand-red">
                <Phone className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-white/40">Direct Press Line</p>
                <p className="text-lg font-bold text-white">+1 (555) 123-4567</p>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-all hover:border-brand-red hover:bg-brand-red"
              style={{
                clipPath: "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)",
              }}
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
