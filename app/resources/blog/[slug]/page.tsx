import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Clock, Calendar, ArrowLeft, Share2, Twitter, Linkedin, Facebook } from "lucide-react"

const blogPosts: Record<string, {
  title: string
  excerpt: string
  category: string
  date: string
  readTime: string
  content: string[]
}> = {
  "future-of-last-mile-delivery": {
    title: "The Future of Last-Mile Delivery: Trends to Watch in 2026",
    excerpt: "From autonomous vehicles to drone deliveries, discover the innovations transforming how packages reach customers.",
    category: "Innovation",
    date: "March 15, 2026",
    readTime: "5 min read",
    content: [
      "The last-mile delivery landscape is undergoing a dramatic transformation. As e-commerce continues to grow exponentially, companies are racing to develop faster, cheaper, and more sustainable delivery solutions.",
      "Autonomous vehicles are no longer science fiction. Several major logistics companies have already begun testing self-driving delivery vans in urban environments. These vehicles can operate around the clock, reducing delivery times and labor costs significantly.",
      "Drone delivery, once a novelty, is becoming a viable option for time-sensitive deliveries. In rural areas especially, drones can bypass traffic and deliver packages directly to customers' doorsteps within hours of ordering.",
      "Micro-fulfillment centers are popping up in urban areas, bringing inventory closer to customers. This approach reduces delivery distances and enables same-day delivery promises that customers increasingly expect.",
      "Electric vehicles are becoming the norm for urban deliveries. With zero emissions and lower operating costs, EV fleets are helping companies meet sustainability goals while improving their bottom line.",
      "The integration of AI and machine learning is optimizing route planning in real-time, adapting to traffic conditions, weather, and other variables to ensure the fastest possible delivery times.",
    ],
  },
  "sustainable-logistics-guide": {
    title: "A Comprehensive Guide to Sustainable Logistics Practices",
    excerpt: "How leading companies are reducing their carbon footprint while improving efficiency.",
    category: "Sustainability",
    date: "March 12, 2026",
    readTime: "7 min read",
    content: [
      "Sustainability in logistics is no longer optional—it's a business imperative. Companies that fail to address their environmental impact risk losing customers, facing regulatory penalties, and falling behind competitors.",
      "The first step toward sustainable logistics is measuring your current carbon footprint. This requires comprehensive tracking of emissions from transportation, warehousing, and packaging across your entire supply chain.",
      "Route optimization is one of the most effective ways to reduce emissions. By consolidating shipments and planning efficient routes, companies can significantly reduce fuel consumption and associated carbon emissions.",
      "Warehouse sustainability goes beyond energy efficiency. Green warehouses incorporate natural lighting, rainwater harvesting, and solar panels to minimize their environmental impact.",
      "Packaging innovation plays a crucial role in sustainability. Lightweight, recyclable, and biodegradable packaging materials reduce waste while lowering transportation costs due to decreased weight.",
      "Partnering with carbon-offset programs can help companies achieve carbon neutrality while they work on longer-term sustainability initiatives.",
    ],
  },
  "supply-chain-resilience": {
    title: "Building Supply Chain Resilience in Uncertain Times",
    excerpt: "Lessons learned from recent global disruptions and how to prepare your supply chain for future challenges.",
    category: "Strategy",
    date: "March 8, 2026",
    readTime: "6 min read",
    content: [
      "Recent global events have exposed the fragility of traditional supply chains. Companies that weathered the storms best were those with diversified supplier networks and flexible logistics capabilities.",
      "Resilience starts with visibility. You can't manage what you can't see. Modern supply chain management platforms provide real-time tracking across all stages of the supply chain.",
      "Supplier diversification is critical. Relying on a single supplier or region creates concentration risk. Smart companies maintain relationships with multiple suppliers across different geographies.",
      "Inventory strategy requires a careful balance. Too much inventory ties up capital and increases waste; too little results in stockouts. Advanced demand forecasting can help optimize inventory levels.",
      "Technology investments in automation and robotics can reduce reliance on human labor while increasing throughput and consistency.",
      "Regular stress testing of your supply chain helps identify vulnerabilities before they become crises. Simulate disruptions and develop contingency plans for various scenarios.",
    ],
  },
  "ai-in-logistics": {
    title: "How AI is Revolutionizing Route Optimization",
    excerpt: "Machine learning algorithms are helping logistics companies reduce delivery times and fuel consumption.",
    category: "Technology",
    date: "March 5, 2026",
    readTime: "4 min read",
    content: [
      "Artificial intelligence is transforming logistics operations, with route optimization being one of the most impactful applications. Machine learning algorithms can process millions of variables to find the most efficient paths.",
      "Traditional route planning relied on static maps and driver experience. AI-powered systems continuously analyze real-time traffic data, weather conditions, and delivery windows to dynamically adjust routes.",
      "Fuel costs represent a significant portion of logistics expenses. Optimized routes can reduce fuel consumption by 15-20%, resulting in substantial savings and lower emissions.",
      "Customer satisfaction improves when deliveries arrive on time. AI helps predict and prevent delays by identifying potential issues before they impact customers.",
      "The technology also improves driver safety by avoiding hazardous road conditions and reducing unnecessary stops and starts.",
      "As AI continues to evolve, we can expect even more sophisticated optimization that considers factors like delivery priority, vehicle capacity, and driver preferences.",
    ],
  },
  "cold-chain-management": {
    title: "Best Practices for Cold Chain Management",
    excerpt: "Ensuring product integrity from warehouse to customer in temperature-controlled supply chains.",
    category: "Operations",
    date: "March 1, 2026",
    readTime: "8 min read",
    content: [
      "Cold chain management is critical for industries ranging from pharmaceuticals to food and beverages. A single temperature deviation can result in spoiled products, regulatory violations, and lost revenue.",
      "Temperature monitoring technology has advanced significantly. IoT sensors now provide continuous, real-time temperature data throughout the cold chain, with instant alerts for any deviations.",
      "Packaging plays a vital role in maintaining cold chain integrity. Insulated containers, phase change materials, and gel packs help maintain consistent temperatures during transport.",
      "Training is essential. Everyone involved in handling temperature-sensitive products must understand the importance of maintaining the cold chain and know how to respond to temperature excursions.",
      "Regular equipment maintenance prevents cold chain failures. Refrigeration units, vehicles, and storage facilities require routine inspections and servicing.",
      "Documentation and compliance go hand in hand. Maintaining detailed records of all temperature data is essential for regulatory compliance and quality assurance.",
    ],
  },
  "ecommerce-fulfillment": {
    title: "E-commerce Fulfillment: Strategies for Scaling Your Business",
    excerpt: "Building a fulfillment operation that can scale with demand while maintaining customer satisfaction.",
    category: "E-commerce",
    date: "February 25, 2026",
    readTime: "5 min read",
    content: [
      "E-commerce fulfillment presents unique challenges that traditional retail logistics weren't designed to handle. The expectation of fast, free shipping has raised the bar for all online retailers.",
      "Strategic warehouse placement is crucial. Locating fulfillment centers near major population centers reduces delivery times and shipping costs.",
      "Automation is transforming e-commerce fulfillment. From robotic picking systems to automated packing stations, technology enables faster processing and reduced errors.",
      "Inventory management becomes more complex as SKUs multiply. Effective category management and slotting optimization help maintain efficiency despite growing product assortments.",
      "Returns processing is an often-overlooked aspect of e-commerce fulfillment. A seamless returns experience can actually increase customer loyalty.",
      "The key to scaling is building flexibility into your operations. Modular systems, temporary labor partnerships, and multi-carrier shipping strategies help you adapt to demand fluctuations.",
    ],
  },
}

export default function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <main className="min-h-screen bg-white">
      <Header variant="solid" />
      
      <section className="bg-brand-black py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <Link
            href="/resources/blog"
            className="mb-8 inline-flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </Link>

          <article>
            <div className="mx-auto max-w-3xl">
              <div className="mb-6 flex items-center gap-4 text-sm text-white/50">
                <span className="text-brand-red">Innovation</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  5 min read
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  March 15, 2026
                </span>
              </div>

              <h1 className="text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-white md:text-[48px]">
                The Future of Last-Mile Delivery: Trends to Watch in 2026
              </h1>

              <div className="mt-8 flex items-center justify-between border-b border-white/10 pb-8">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center bg-brand-red text-lg font-bold text-white">
                    TA
                  </div>
                  <div>
                    <p className="font-semibold text-white">Targo Editorial</p>
                    <p className="text-sm text-white/50">Content Team</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-white/50">Share:</span>
                  <a href="#" className="flex h-10 w-10 items-center justify-center border border-white/10 text-white/50 transition-all hover:border-brand-red hover:bg-brand-red hover:text-white">
                    <Twitter className="h-4 w-4" />
                  </a>
                  <a href="#" className="flex h-10 w-10 items-center justify-center border border-white/10 text-white/50 transition-all hover:border-brand-red hover:bg-brand-red hover:text-white">
                    <Linkedin className="h-4 w-4" />
                  </a>
                  <a href="#" className="flex h-10 w-10 items-center justify-center border border-white/10 text-white/50 transition-all hover:border-brand-red hover:bg-brand-red hover:text-white">
                    <Facebook className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <div className="mx-auto grid max-w-3xl gap-8 lg:grid-cols-[1fr_280px] lg:gap-16">
            <article>
              <div className="prose prose-lg max-w-none">
                <p className="text-xl leading-relaxed text-brand-black/80">
                  The last-mile delivery landscape is undergoing a dramatic transformation. As e-commerce continues to grow exponentially, companies are racing to develop faster, cheaper, and more sustainable delivery solutions.
                </p>
                
                <div className="relative my-12 aspect-video overflow-hidden bg-brand-black/5">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-[120px] font-bold text-brand-red/20">F</span>
                  </div>
                </div>

                <h2 className="mt-12 text-2xl font-bold uppercase tracking-tight text-brand-black">
                  Autonomous Vehicles Take the Wheel
                </h2>
                <p className="mt-4 leading-relaxed text-brand-black/70">
                  Autonomous vehicles are no longer science fiction. Several major logistics companies have already begun testing self-driving delivery vans in urban environments. These vehicles can operate around the clock, reducing delivery times and labor costs significantly.
                </p>

                <h2 className="mt-12 text-2xl font-bold uppercase tracking-tight text-brand-black">
                  Drone Delivery Goes Mainstream
                </h2>
                <p className="mt-4 leading-relaxed text-brand-black/70">
                  Drone delivery, once a novelty, is becoming a viable option for time-sensitive deliveries. In rural areas especially, drones can bypass traffic and deliver packages directly to customers' doorsteps within hours of ordering.
                </p>

                <h2 className="mt-12 text-2xl font-bold uppercase tracking-tight text-brand-black">
                  Micro-Fulfillment Centers
                </h2>
                <p className="mt-4 leading-relaxed text-brand-black/70">
                  Micro-fulfillment centers are popping up in urban areas, bringing inventory closer to customers. This approach reduces delivery distances and enables same-day delivery promises that customers increasingly expect.
                </p>

                <h2 className="mt-12 text-2xl font-bold uppercase tracking-tight text-brand-black">
                  Electric Fleet Expansion
                </h2>
                <p className="mt-4 leading-relaxed text-brand-black/70">
                  Electric vehicles are becoming the norm for urban deliveries. With zero emissions and lower operating costs, EV fleets are helping companies meet sustainability goals while improving their bottom line.
                </p>

                <h2 className="mt-12 text-2xl font-bold uppercase tracking-tight text-brand-black">
                  AI-Powered Optimization
                </h2>
                <p className="mt-4 leading-relaxed text-brand-black/70">
                  The integration of AI and machine learning is optimizing route planning in real-time, adapting to traffic conditions, weather, and other variables to ensure the fastest possible delivery times.
                </p>

                <div className="my-12 border-l-4 border-brand-red bg-brand-black/5 p-6">
                  <p className="italic leading-relaxed text-brand-black/80">
                    "The companies that invest in last-mile innovation today will be the industry leaders of tomorrow. The technology exists—the question is execution."
                  </p>
                  <p className="mt-2 text-sm font-semibold text-brand-black">— Targo Research Team</p>
                </div>
              </div>

              <div className="mt-12 border-t border-brand-black/10 pt-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-brand-black/50">Tags:</span>
                    <div className="flex gap-2">
                      <span className="bg-brand-black/5 px-3 py-1 text-xs font-medium text-brand-black">Last-Mile</span>
                      <span className="bg-brand-black/5 px-3 py-1 text-xs font-medium text-brand-black">Innovation</span>
                      <span className="bg-brand-black/5 px-3 py-1 text-xs font-medium text-brand-black">Technology</span>
                    </div>
                  </div>
                  <button className="flex items-center gap-2 text-sm font-semibold text-brand-black">
                    <Share2 className="h-4 w-4" />
                    Share
                  </button>
                </div>
              </div>
            </article>

            <aside className="hidden lg:block">
              <div className="sticky top-24">
                <div className="border border-brand-black/10 p-6">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-brand-black">Related Articles</h3>
                  <div className="mt-4 space-y-4">
                    <Link href="#" className="block group">
                      <p className="text-sm font-medium text-brand-black group-hover:text-brand-red">
                        AI in Logistics: Beyond Route Optimization
                      </p>
                      <p className="mt-1 text-xs text-brand-black/50">March 10, 2026</p>
                    </Link>
                    <Link href="#" className="block group">
                      <p className="text-sm font-medium text-brand-black group-hover:text-brand-red">
                        The Rise of Same-Day Delivery
                      </p>
                      <p className="mt-1 text-xs text-brand-black/50">March 5, 2026</p>
                    </Link>
                    <Link href="#" className="block group">
                      <p className="text-sm font-medium text-brand-black group-hover:text-brand-red">
                        Sustainable Delivery Solutions
                      </p>
                      <p className="mt-1 text-xs text-brand-black/50">February 28, 2026</p>
                    </Link>
                  </div>
                </div>

                <div className="mt-6 border border-brand-black/10 p-6">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-brand-black">Newsletter</h3>
                  <p className="mt-2 text-sm text-brand-black/60">
                    Get weekly insights delivered to your inbox.
                  </p>
                  <input
                    type="email"
                    placeholder="Your email"
                    className="mt-4 w-full border border-brand-black/20 px-4 py-3 text-sm focus:border-brand-red focus:outline-none"
                  />
                  <button className="mt-3 w-full bg-brand-red py-3 text-sm font-semibold text-white">
                    Subscribe
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-brand-black py-12">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center bg-brand-red">
                <Share2 className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-white/40">Enjoyed this article?</p>
                <p className="text-lg font-bold text-white">Share with your network</p>
              </div>
            </div>
            <div className="flex gap-3">
              <a href="#" className="flex h-12 w-12 items-center justify-center border border-white/10 text-white/50 transition-all hover:border-brand-red hover:bg-brand-red hover:text-white">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="flex h-12 w-12 items-center justify-center border border-white/10 text-white/50 transition-all hover:border-brand-red hover:bg-brand-red hover:text-white">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="flex h-12 w-12 items-center justify-center border border-white/10 text-white/50 transition-all hover:border-brand-red hover:bg-brand-red hover:text-white">
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
