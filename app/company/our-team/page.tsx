import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Linkedin, Twitter, Users, Phone } from "lucide-react"

const leadership = [
  {
    name: "Marcus Weber",
    role: "Founder & CEO",
    initials: "MW",
    bio: "Visionary leader with 20+ years in logistics innovation. Founded Targo in 2010 with a mission to transform global shipping.",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Sarah Chen",
    role: "Chief Operations Officer",
    initials: "SC",
    bio: "Operations expert with proven track record scaling global logistics networks across 45+ countries.",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "James Rodriguez",
    role: "Chief Technology Officer",
    initials: "JR",
    bio: "Tech pioneer behind our award-winning tracking platform and AI-powered supply chain solutions.",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Elena Kowalski",
    role: "VP of Sustainability",
    initials: "EK",
    bio: "Leading our carbon-neutral 2030 initiative with expertise in green logistics and sustainable practices.",
    linkedin: "#",
    twitter: "#",
  },
]

const management = [
  { name: "David Park", role: "VP of Sales", initials: "DP" },
  { name: "Amanda Foster", role: "VP of Operations", initials: "AF" },
  { name: "Robert Kim", role: "VP of Engineering", initials: "RK" },
  { name: "Lisa Martinez", role: "VP of HR", initials: "LM" },
  { name: "Michael Brown", role: "Director of Customer Success", initials: "MB" },
  { name: "Jennifer Lee", role: "Director of Marketing", initials: "JL" },
]

export default function OurTeamPage() {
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
              <li className="text-brand-red">Our Team</li>
            </ol>
          </nav>

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <span className="inline-block bg-brand-red/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-brand-red">
                The People
              </span>
              <h1 className="mt-6 text-[42px] font-bold uppercase leading-[1.05] tracking-[-0.04em] text-white md:text-[64px]">
                Meet Our Team
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/60">
                The dedicated professionals behind Targo's success. Our diverse team brings together expertise from logistics, technology, and customer service.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div
                className="flex flex-col justify-center bg-white/5 p-6 backdrop-blur-sm md:p-8"
                style={{
                  clipPath: "polygon(16px 0, 100% 0, 100% 100%, 0 100%, 0 16px)",
                }}
              >
                <span className="text-[40px] font-bold leading-none text-brand-red md:text-[56px]">500+</span>
                <span className="mt-2 text-sm font-medium text-white/60">Team Members</span>
              </div>
              <div
                className="flex flex-col justify-center bg-brand-red p-6 md:p-8"
                style={{
                  clipPath: "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)",
                }}
              >
                <span className="text-[40px] font-bold leading-none text-white md:text-[56px]">25</span>
                <span className="mt-2 text-sm font-medium text-white/80">Countries</span>
              </div>
              <div
                className="flex flex-col justify-center bg-brand-red p-6 md:p-8"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%)",
                }}
              >
                <span className="text-[40px] font-bold leading-none text-white md:text-[56px]">15</span>
                <span className="mt-2 text-sm font-medium text-white/80">Languages Spoken</span>
              </div>
              <div
                className="flex flex-col justify-center bg-white/5 p-6 backdrop-blur-sm md:p-8"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 100% 100%, 16px 100%, 0 calc(100% - 16px))",
                }}
              >
                <span className="text-[40px] font-bold leading-none text-brand-red md:text-[56px]">12</span>
                <span className="mt-2 text-sm font-medium text-white/60">Years Avg. Experience</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">Leadership</span>
            <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-brand-black md:text-[48px]">
              Executive Team
            </h2>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {leadership.map((member, index) => (
              <article key={member.name} className="group">
                <div
                  className="relative aspect-[4/5] overflow-hidden bg-brand-black"
                  style={{
                    clipPath:
                      index % 2 === 0
                        ? "polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px)"
                        : "polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))",
                  }}
                >
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-black to-brand-black/80">
                    <span className="text-[64px] font-bold text-brand-red/20">{member.initials}</span>
                  </div>
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-brand-red/90 opacity-0 transition-opacity group-hover:opacity-100">
                    <p className="max-w-[80%] text-center text-sm text-white/90">{member.bio}</p>
                    <div className="mt-4 flex gap-3">
                      <a href={member.linkedin} className="flex h-9 w-9 items-center justify-center bg-white/20 text-white transition-colors hover:bg-white hover:text-brand-red" aria-label={`${member.name} LinkedIn`}>
                        <Linkedin className="h-4 w-4" />
                      </a>
                      <a href={member.twitter} className="flex h-9 w-9 items-center justify-center bg-white/20 text-white transition-colors hover:bg-white hover:text-brand-red" aria-label={`${member.name} Twitter`}>
                        <Twitter className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
                <div className="mt-4">
                  <h3 className="text-lg font-bold text-brand-black">{member.name}</h3>
                  <p className="mt-1 text-sm text-brand-black/50">{member.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-black py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">Management</span>
            <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-white md:text-[48px]">
              Department Leaders
            </h2>
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {management.map((member, index) => (
              <div
                key={member.name}
                className="flex items-center gap-4 border border-white/10 bg-white/5 p-6 transition-all hover:border-brand-red/30 hover:bg-white/[0.08]"
                style={{
                  clipPath: index === 0
                    ? "polygon(16px 0, 100% 0, 100% 100%, 0 100%, 0 16px)"
                    : index === 5
                    ? "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)"
                    : "none",
                }}
              >
                <div className="flex h-12 w-12 items-center justify-center bg-brand-red text-lg font-bold text-white">
                  {member.initials}
                </div>
                <div>
                  <h3 className="font-semibold text-white">{member.name}</h3>
                  <p className="text-sm text-white/50">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">Join Us</span>
              <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-brand-black md:text-[48px]">
                Want to Join the Team?
              </h2>
              <p className="mt-6 text-base leading-relaxed text-brand-black/60">
                We're always looking for talented individuals who share our passion for logistics and customer service. Check out our open positions and become part of the Targo family.
              </p>
              <Link
                href="/company/careers"
                className="mt-8 inline-flex items-center gap-2 bg-brand-red px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-all hover:brightness-110"
                style={{
                  clipPath: "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)",
                }}
              >
                View Open Positions
              </Link>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex h-16 w-16 items-center justify-center bg-brand-black/5">
                <Users className="h-8 w-8 text-brand-red" />
              </div>
              <div>
                <p className="text-sm text-brand-black/50">Questions about careers?</p>
                <p className="text-lg font-semibold text-brand-black">hr@targo.com</p>
              </div>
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
                <p className="text-xs font-medium uppercase tracking-wider text-white/40">General Inquiries</p>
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
