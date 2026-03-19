import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FileText, Clock, ArrowRight } from "lucide-react"

const blogPosts = [
  {
    slug: "future-of-last-mile-delivery",
    title: "The Future of Last-Mile Delivery: Trends to Watch in 2026",
    excerpt: "From autonomous vehicles to drone deliveries, discover the innovations transforming how packages reach customers. Learn about the technologies shaping the future of logistics.",
    category: "Innovation",
    date: "March 15, 2026",
    readTime: "5 min read",
    featured: true,
  },
  {
    slug: "sustainable-logistics-guide",
    title: "A Comprehensive Guide to Sustainable Logistics Practices",
    excerpt: "How leading companies are reducing their carbon footprint while improving efficiency. Explore practical strategies for implementing green logistics in your operations.",
    category: "Sustainability",
    date: "March 12, 2026",
    readTime: "7 min read",
    featured: false,
  },
  {
    slug: "supply-chain-resilience",
    title: "Building Supply Chain Resilience in Uncertain Times",
    excerpt: "Lessons learned from recent global disruptions and how to prepare your supply chain for future challenges. Expert insights on risk management and flexibility.",
    category: "Strategy",
    date: "March 8, 2026",
    readTime: "6 min read",
    featured: false,
  },
  {
    slug: "ai-in-logistics",
    title: "How AI is Revolutionizing Route Optimization",
    excerpt: "Machine learning algorithms are helping logistics companies reduce delivery times and fuel consumption. See real-world examples of AI-powered optimization.",
    category: "Technology",
    date: "March 5, 2026",
    readTime: "4 min read",
    featured: false,
  },
  {
    slug: "cold-chain-management",
    title: "Best Practices for Cold Chain Management",
    excerpt: "Ensuring product integrity from warehouse to customer. Learn the key factors in maintaining temperature-controlled supply chains for pharmaceuticals and food.",
    category: "Operations",
    date: "March 1, 2026",
    readTime: "8 min read",
    featured: false,
  },
  {
    slug: "ecommerce-fulfillment",
    title: "E-commerce Fulfillment: Strategies for Scaling Your Business",
    excerpt: "As online shopping continues to grow, discover how to build a fulfillment operation that can scale with demand while maintaining customer satisfaction.",
    category: "E-commerce",
    date: "February 25, 2026",
    readTime: "5 min read",
    featured: false,
  },
]

export default function BlogPage() {
  const featuredPost = blogPosts.find(p => p.featured)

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
              <li className="text-brand-red">Blog</li>
            </ol>
          </nav>

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <span className="inline-block bg-brand-red/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-brand-red">
                Insights & News
              </span>
              <h1 className="mt-6 text-[42px] font-bold uppercase leading-[1.05] tracking-[-0.04em] text-white md:text-[64px]">
                Targo Blog
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/60">
                Expert insights, industry trends, and practical advice for modern logistics. Stay ahead with our curated content.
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
                <span className="mt-2 text-sm font-medium text-white/60">Articles Published</span>
              </div>
              <div
                className="flex flex-col justify-center bg-brand-red p-6 md:p-8"
                style={{
                  clipPath: "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)",
                }}
              >
                <span className="text-[40px] font-bold leading-none text-white md:text-[56px]">10K+</span>
                <span className="mt-2 text-sm font-medium text-white/80">Monthly Readers</span>
              </div>
              <div
                className="flex flex-col justify-center bg-brand-red p-6 md:p-8"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%)",
                }}
              >
                <span className="text-[40px] font-bold leading-none text-white md:text-[56px]">Weekly</span>
                <span className="mt-2 text-sm font-medium text-white/80">New Content</span>
              </div>
              <div
                className="flex flex-col justify-center bg-white/5 p-6 backdrop-blur-sm md:p-8"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 100% 100%, 16px 100%, 0 calc(100% - 16px))",
                }}
              >
                <span className="text-[40px] font-bold leading-none text-brand-red md:text-[56px]">6</span>
                <span className="mt-2 text-sm font-medium text-white/60">Categories</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {featuredPost && (
        <section className="bg-white py-12">
          <div className="mx-auto max-w-7xl px-8 md:px-16">
            <Link
              href={`/resources/blog/${featuredPost.slug}`}
              className="group block"
            >
              <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
                <div className="relative aspect-video overflow-hidden bg-brand-black lg:aspect-[4/3]">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-[80px] font-bold text-brand-red/20">{featuredPost.category.charAt(0)}</span>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="bg-brand-red px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                      Featured
                    </span>
                  </div>
                </div>
                <div className="flex flex-col justify-center">
                  <div className="mb-4 flex items-center gap-4 text-sm text-brand-black/50">
                    <span className="text-brand-red">{featuredPost.category}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {featuredPost.readTime}
                    </span>
                    <span>•</span>
                    <span>{featuredPost.date}</span>
                  </div>
                  <h2 className="text-[28px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-brand-black md:text-[36px] group-hover:text-brand-red">
                    {featuredPost.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-brand-black/60">
                    {featuredPost.excerpt}
                  </p>
                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-red">
                    Read Article
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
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
            {blogPosts.filter(p => !p.featured).map((post, index) => (
              <Link
                key={post.slug}
                href={`/resources/blog/${post.slug}`}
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
                  <div className="relative aspect-video bg-brand-black/5">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-[48px] font-bold text-brand-red/20">{post.category.charAt(0)}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="mb-3 flex items-center gap-3 text-xs text-brand-black/50">
                      <span className="text-brand-red">{post.category}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="text-lg font-bold text-brand-black group-hover:text-brand-red">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-black/60 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <p className="mt-4 text-xs text-brand-black/50">{post.date}</p>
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
              Load More Articles
            </button>
          </div>
        </div>
      </section>

      <section className="bg-brand-black py-12">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center bg-brand-red">
                <FileText className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-white/40">Subscribe to newsletter</p>
                <p className="text-lg font-bold text-white">Get weekly insights</p>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-all hover:border-brand-red hover:bg-brand-red"
              style={{
                clipPath: "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)",
              }}
            >
              Subscribe
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
