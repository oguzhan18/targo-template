import { Phone, Mail, Clock } from "lucide-react"
import Link from "next/link"

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (555) 123-4567",
    subtext: "Mon-Fri 8am-8pm",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@targo.com",
    subtext: "We reply within 24h",
  },
  {
    icon: Clock,
    label: "Support",
    value: "24/7 Available",
    subtext: "Emergency logistics",
  },
]

export function ContactHero() {
  return (
    <section className="relative overflow-hidden bg-brand-black pb-20 pt-12 md:pb-32 md:pt-16">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="contact-grid"
              width="60"
              height="60"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 60 0 L 0 0 0 60"
                fill="none"
                stroke="white"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#contact-grid)" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-8 md:px-16">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-2 text-sm">
            <li>
              <Link href="/" className="text-white/50 transition-colors hover:text-white">
                Home
              </Link>
            </li>
            <li className="text-white/30">/</li>
            <li className="text-brand-red">Contact Us</li>
          </ol>
        </nav>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Content */}
          <div>
            <span className="inline-block bg-brand-red/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-brand-red">
              Get in Touch
            </span>
            <h1 className="mt-6 text-[42px] font-bold uppercase leading-[1.05] tracking-[-0.04em] text-white md:text-[64px]">
              {"Let's Start a Conversation"}
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/60">
              Have questions about our services? Need a quote? Our team is ready to help 
              you find the perfect logistics solution for your business.
            </p>
          </div>

          {/* Contact Cards */}
          <div className="flex flex-col gap-4">
            {contactInfo.map((item, index) => (
              <div
                key={item.label}
                className="flex items-center gap-5 border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition-all hover:border-brand-red/30 hover:bg-white/[0.08]"
                style={{
                  clipPath:
                    index === 0
                      ? "polygon(16px 0, 100% 0, 100% 100%, 0 100%, 0 16px)"
                      : index === 2
                      ? "polygon(0 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%)"
                      : "none",
                }}
              >
                <div
                  className="flex h-14 w-14 flex-shrink-0 items-center justify-center bg-brand-red"
                  style={{
                    clipPath:
                      "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)",
                  }}
                >
                  <item.icon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-white/40">
                    {item.label}
                  </p>
                  <p className="mt-1 text-lg font-bold text-white">{item.value}</p>
                  <p className="mt-0.5 text-sm text-white/50">{item.subtext}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
