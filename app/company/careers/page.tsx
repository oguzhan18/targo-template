import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Briefcase, Heart, TrendingUp, Globe, Users, Award, Phone, ArrowRight, Send } from "lucide-react"

const benefits = [
  { icon: Heart, title: "Health & Wellness", description: "Comprehensive medical, dental, and vision coverage for you and your family." },
  { icon: Globe, title: "Remote Work", description: "Flexible work arrangements with home office stipend and equipment." },
  { icon: TrendingUp, title: "Growth Opportunities", description: "Clear career paths with training programs and tuition reimbursement." },
  { icon: Award, title: "Competitive Pay", description: "Market-leading salaries with annual performance bonuses." },
]

const departments = [
  { name: "Operations", positions: 12, color: "bg-brand-red" },
  { name: "Technology", positions: 8, color: "bg-brand-black" },
  { name: "Sales", positions: 6, color: "bg-brand-red" },
  { name: "Customer Service", positions: 10, color: "bg-brand-black" },
  { name: "Marketing", positions: 4, color: "bg-brand-red" },
  { name: "HR & Admin", positions: 3, color: "bg-brand-black" },
]

const openings = [
  { title: "Senior Logistics Coordinator", department: "Operations", location: "New York, NY", type: "Full-time" },
  { title: "Full Stack Developer", department: "Technology", location: "Remote", type: "Full-time" },
  { title: "Regional Sales Manager", department: "Sales", location: "Chicago, IL", type: "Full-time" },
  { title: "Customer Success Manager", department: "Customer Service", location: "Los Angeles, CA", type: "Full-time" },
  { title: "Warehouse Supervisor", department: "Operations", location: "Dallas, TX", type: "Full-time" },
  { title: "DevOps Engineer", department: "Technology", location: "Remote", type: "Full-time" },
]

export default function CareersPage() {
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
              <li className="text-brand-red">Careers</li>
            </ol>
          </nav>

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <span className="inline-block bg-brand-red/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-brand-red">
                Join Our Team
              </span>
              <h1 className="mt-6 text-[42px] font-bold uppercase leading-[1.05] tracking-[-0.04em] text-white md:text-[64px]">
                Build Your Career at Targo
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/60">
                Join a team of passionate professionals transforming the logistics industry. We're looking for talented individuals who want to make an impact.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#openings"
                  className="inline-flex items-center gap-2 bg-brand-red px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-all hover:brightness-110"
                  style={{
                    clipPath: "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)",
                  }}
                >
                  View Openings
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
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
                <span className="text-[40px] font-bold leading-none text-white md:text-[56px]">25+</span>
                <span className="mt-2 text-sm font-medium text-white/80">Open Positions</span>
              </div>
              <div
                className="flex flex-col justify-center bg-brand-red p-6 md:p-8"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%)",
                }}
              >
                <span className="text-[40px] font-bold leading-none text-white md:text-[56px]">4.7</span>
                <span className="mt-2 text-sm font-medium text-white/80">Glassdoor Rating</span>
              </div>
              <div
                className="flex flex-col justify-center bg-white/5 p-6 backdrop-blur-sm md:p-8"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 100% 100%, 16px 100%, 0 calc(100% - 16px))",
                }}
              >
                <span className="text-[40px] font-bold leading-none text-brand-red md:text-[56px]">92%</span>
                <span className="mt-2 text-sm font-medium text-white/60">Retention Rate</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">Benefits</span>
            <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-brand-black md:text-[48px]">
              Why Work at Targo
            </h2>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, index) => (
              <div
                key={benefit.title}
                className="group border border-brand-black/10 p-8 transition-all hover:border-brand-red/30 hover:bg-brand-black"
                style={{
                  clipPath: index % 2 === 0
                    ? "polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px)"
                    : "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))",
                }}
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center bg-brand-red/10 transition-colors group-hover:bg-brand-red">
                  <benefit.icon className="h-6 w-6 text-brand-red transition-colors group-hover:text-white" />
                </div>
                <h3 className="text-lg font-bold uppercase tracking-tight text-brand-black transition-colors group-hover:text-white">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-black/60 transition-colors group-hover:text-white/70">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-black py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">Departments</span>
            <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-white md:text-[48px]">
              Where You'll Make an Impact
            </h2>
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {departments.map((dept, index) => (
              <div
                key={dept.name}
                className="flex items-center justify-between border border-white/10 bg-white/5 p-6 transition-all hover:border-brand-red/30 hover:bg-white/[0.08]"
                style={{
                  clipPath: index === 0
                    ? "polygon(16px 0, 100% 0, 100% 100%, 0 100%, 0 16px)"
                    : index === 5
                    ? "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)"
                    : "none",
                }}
              >
                <div className="flex items-center gap-4">
                  <div className={`h-3 w-3 ${dept.color}`} />
                  <h3 className="font-semibold text-white">{dept.name}</h3>
                </div>
                <span className="text-sm text-white/50">{dept.positions} positions</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="openings" className="bg-white py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">Open Positions</span>
            <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-brand-black md:text-[48px]">
              Current Openings
            </h2>
          </div>

          <div className="mt-16 space-y-4">
            {openings.map((job, index) => (
              <div
                key={job.title}
                className="flex flex-col items-start justify-between gap-4 border border-brand-black/10 p-6 transition-all hover:border-brand-red/30 md:flex-row md:items-center"
                style={{
                  clipPath: index === 0
                    ? "polygon(12px 0, 100% 0, 100% 100%, 0 100%, 0 12px)"
                    : index === openings.length - 1
                    ? "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%)"
                    : "none",
                }}
              >
                <div>
                  <h3 className="font-semibold text-brand-black">{job.title}</h3>
                  <div className="mt-2 flex flex-wrap gap-3 text-sm text-brand-black/50">
                    <span className="text-brand-red">{job.department}</span>
                    <span>•</span>
                    <span>{job.location}</span>
                    <span>•</span>
                    <span>{job.type}</span>
                  </div>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 border border-brand-black/20 px-5 py-2.5 text-sm font-semibold text-brand-black transition-all hover:border-brand-red hover:bg-brand-red hover:text-white"
                  style={{
                    clipPath: "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)",
                  }}
                >
                  Apply
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-black py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-8 md:px-16">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">Don't See a Match?</span>
              <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-white md:text-[48px]">
                Send Us Your Resume
              </h2>
              <p className="mt-6 text-base leading-relaxed text-white/60">
                We're always interested in meeting talented individuals. Even if there are no current openings that match your skills, we'd love to hear from you.
              </p>
            </div>
            <div
              className="bg-white/5 p-8 md:p-10"
              style={{
                clipPath: "polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px)",
              }}
            >
              <form className="space-y-5">
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="text-xs font-medium uppercase tracking-wider text-white/40">First Name</label>
                    <input
                      type="text"
                      className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-white placeholder:text-white/30 focus:border-brand-red focus:outline-none"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium uppercase tracking-wider text-white/40">Last Name</label>
                    <input
                      type="text"
                      className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-white placeholder:text-white/30 focus:border-brand-red focus:outline-none"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium uppercase tracking-wider text-white/40">Email</label>
                  <input
                    type="email"
                    className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-white placeholder:text-white/30 focus:border-brand-red focus:outline-none"
                    placeholder="you@company.com"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium uppercase tracking-wider text-white/40">Areas of Interest</label>
                  <input
                    type="text"
                    className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-white placeholder:text-white/30 focus:border-brand-red focus:outline-none"
                    placeholder="e.g., Operations, Technology"
                  />
                </div>
                <button
                  type="submit"
                  className="group mt-4 flex w-full items-center justify-center gap-2 bg-brand-red px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-all hover:brightness-110"
                  style={{
                    clipPath: "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)",
                  }}
                >
                  Submit Resume
                  <Send className="h-4 w-4" />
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
                <p className="text-xs font-medium uppercase tracking-wider text-white/40">Questions about careers?</p>
                <p className="text-lg font-bold text-white">hr@targo.com</p>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-all hover:border-brand-red hover:bg-brand-red"
              style={{
                clipPath: "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)",
              }}
            >
              Contact HR
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
