import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Search, HelpCircle, Phone, Mail, MessageCircle, Book, Video, FileText, ChevronDown, ArrowRight } from "lucide-react"

const categories = [
  {
    name: "Getting Started",
    icon: Book,
    questions: [
      { q: "How do I create an account?", a: "Click the 'Sign Up' button on our homepage, enter your business details, and verify your email. Your account will be ready within minutes." },
      { q: "What services does Targo offer?", a: "We offer Road Freight, Global Shipping, Express Delivery, Warehousing, and Supply Chain Management solutions." },
      { q: "How do I request a quote?", a: "You can request a quote by filling out the form on any service page or by contacting our sales team directly." },
    ],
  },
  {
    name: "Shipping & Delivery",
    icon: Package,
    questions: [
      { q: "How can I track my shipment?", a: "Enter your tracking number on our tracking page or log in to your dashboard for real-time updates on all your shipments." },
      { q: "What are your delivery timeframes?", a: "Delivery times vary by service: Express (same-day/next-day), Road Freight (1-5 days), Global Shipping (5-14 days)." },
      { q: "Do you offer international shipping?", a: "Yes! We ship to 45+ countries worldwide with full customs clearance support included." },
    ],
  },
  {
    name: "Billing & Payments",
    icon: CreditCard,
    questions: [
      { q: "What payment methods do you accept?", a: "We accept all major credit cards, bank transfers, and offer NET-30 terms for qualified business accounts." },
      { q: "How do I view my invoices?", a: "Log in to your dashboard and navigate to 'Billing' to view and download all your invoices." },
      { q: "Do you offer volume discounts?", a: "Yes, we offer tiered pricing based on monthly shipping volume. Contact our sales team for a custom quote." },
    ],
  },
  {
    name: "Account & Settings",
    icon: Settings,
    questions: [
      { q: "How do I update my company information?", a: "Go to Settings > Company Profile in your dashboard to update your business details, addresses, and contact information." },
      { q: "Can I add multiple users to my account?", a: "Yes, you can add team members with different permission levels from Settings > Team Management." },
      { q: "How do I reset my password?", a: "Click 'Forgot Password' on the login page or contact support for assistance." },
    ],
  },
]

const popularArticles = [
  { title: "How to Track Your Shipment", views: "125K" },
  { title: "Understanding Shipping Rates", views: "89K" },
  { title: "Setting Up Your Account", views: "76K" },
  { title: "International Shipping Guide", views: "54K" },
  { title: "Managing Returns", views: "43K" },
]

export default function HelpCenterPage() {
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
              <li className="text-brand-red">Help Center</li>
            </ol>
          </nav>

          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block bg-brand-red/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-brand-red">
              Support
            </span>
            <h1 className="mt-6 text-[42px] font-bold uppercase leading-[1.05] tracking-[-0.04em] text-white md:text-[64px]">
              How Can We Help?
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-white/60">
              Find answers to common questions, browse documentation, or contact our support team for personalized assistance.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-2xl">
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-5">
                <Search className="h-5 w-5 text-white/40" />
              </div>
              <input
                type="text"
                placeholder="Search for answers..."
                className="block w-full border border-white/20 bg-white/5 py-4 pl-14 pr-5 text-white placeholder:text-white/30 focus:border-brand-red focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="flex items-center gap-4 border border-brand-black/10 p-6">
              <div className="flex h-14 w-14 items-center justify-center bg-brand-red">
                <Phone className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="font-bold text-brand-black">Call Us</p>
                <p className="text-sm text-brand-black/50">+1 (555) 123-4567</p>
              </div>
            </div>
            <div className="flex items-center gap-4 border border-brand-black/10 p-6">
              <div className="flex h-14 w-14 items-center justify-center bg-brand-red">
                <Mail className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="font-bold text-brand-black">Email Support</p>
                <p className="text-sm text-brand-black/50">support@targo.com</p>
              </div>
            </div>
            <div className="flex items-center gap-4 border border-brand-black/10 p-6">
              <div className="flex h-14 w-14 items-center justify-center bg-brand-red">
                <MessageCircle className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="font-bold text-brand-black">Live Chat</p>
                <p className="text-sm text-brand-black/50">Available 24/7</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">Browse Topics</span>
            <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-brand-black md:text-[48px]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-16 space-y-8">
            {categories.map((category, catIndex) => (
              <div key={category.name} className="border border-brand-black/10">
                <div
                  className="flex items-center gap-4 p-6"
                  style={{
                    clipPath: catIndex % 2 === 0
                      ? "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%)"
                      : "none",
                  }}
                >
                  <div className="flex h-12 w-12 items-center justify-center bg-brand-red/10">
                    <category.icon className="h-6 w-6 text-brand-red" />
                  </div>
                  <h3 className="flex-1 text-lg font-bold text-brand-black">{category.name}</h3>
                  <ChevronDown className="h-5 w-5 text-brand-black/50" />
                </div>
                <div className="border-t border-brand-black/10">
                  {category.questions.map((item, qIndex) => (
                    <details key={qIndex} className="group border-b border-brand-black/10 last:border-b-0">
                      <summary className="flex cursor-pointer items-center justify-between px-6 py-4 hover:bg-brand-black/5">
                        <span className="font-medium text-brand-black">{item.q}</span>
                        <ChevronDown className="h-4 w-4 text-brand-black/50 transition-transform group-open:rotate-180" />
                      </summary>
                      <div className="px-6 pb-4">
                        <p className="text-sm leading-relaxed text-brand-black/60">{item.a}</p>
                      </div>
                    </details>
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
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">Popular Articles</span>
            <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-white md:text-[48px]">
              Most Viewed Help Articles
            </h2>
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {popularArticles.map((article, index) => (
              <Link
                key={article.title}
                href="#"
                className="group flex items-center justify-between border border-white/10 bg-white/5 p-6 transition-all hover:border-brand-red/30 hover:bg-white/[0.08]"
              >
                <div className="flex items-center gap-4">
                  <HelpCircle className="h-5 w-5 text-brand-red" />
                  <span className="font-semibold text-white group-hover:text-brand-red">{article.title}</span>
                </div>
                <span className="text-sm text-white/50">{article.views}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">Still Need Help?</span>
              <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-brand-black md:text-[48px]">
                Contact Support
              </h2>
              <p className="mt-6 text-base leading-relaxed text-brand-black/60">
                Our support team is available 24/7 to help you with any questions or issues. Average response time is under 2 hours.
              </p>
              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center bg-brand-red/10">
                    <Phone className="h-5 w-5 text-brand-red" />
                  </div>
                  <div>
                    <p className="font-semibold text-brand-black">Phone Support</p>
                    <p className="text-sm text-brand-black/50">+1 (555) 123-4567 (24/7)</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center bg-brand-red/10">
                    <Mail className="h-5 w-5 text-brand-red" />
                  </div>
                  <div>
                    <p className="font-semibold text-brand-black">Email Support</p>
                    <p className="text-sm text-brand-black/50">support@targo.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center bg-brand-red/10">
                    <MessageCircle className="h-5 w-5 text-brand-red" />
                  </div>
                  <div>
                    <p className="font-semibold text-brand-black">Live Chat</p>
                    <p className="text-sm text-brand-black/50">Available in dashboard</p>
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
              <h3 className="text-xl font-bold uppercase tracking-tight text-white">Send a Message</h3>
              <form className="mt-8 space-y-5">
                <div>
                  <label className="text-xs font-medium uppercase tracking-wider text-white/40">Email</label>
                  <input
                    type="email"
                    className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-white placeholder:text-white/30 focus:border-brand-red focus:outline-none"
                    placeholder="you@company.com"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium uppercase tracking-wider text-white/40">Subject</label>
                  <input
                    type="text"
                    className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-white placeholder:text-white/30 focus:border-brand-red focus:outline-none"
                    placeholder="How can we help?"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium uppercase tracking-wider text-white/40">Message</label>
                  <textarea
                    rows={4}
                    className="mt-2 w-full resize-none border-b border-white/20 bg-transparent py-3 text-white placeholder:text-white/30 focus:border-brand-red focus:outline-none"
                    placeholder="Describe your issue..."
                  />
                </div>
                <button
                  type="submit"
                  className="group mt-4 flex w-full items-center justify-center gap-2 bg-brand-red px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-all hover:brightness-110"
                  style={{
                    clipPath: "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)",
                  }}
                >
                  Send Message
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

function Package({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  )
}

function CreditCard({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
    </svg>
  )
}

function Settings({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  )
}
