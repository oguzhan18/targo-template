import { Linkedin, Twitter } from "lucide-react"

const team = [
  {
    name: "Marcus Weber",
    role: "Founder & CEO",
    initials: "MW",
    bio: "Visionary leader with 20+ years in logistics innovation.",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Sarah Chen",
    role: "Chief Operations Officer",
    initials: "SC",
    bio: "Operations expert scaling global logistics networks.",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "James Rodriguez",
    role: "Chief Technology Officer",
    initials: "JR",
    bio: "Tech pioneer behind our award-winning tracking platform.",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Elena Kowalski",
    role: "VP of Sustainability",
    initials: "EK",
    bio: "Leading our carbon-neutral 2030 initiative.",
    linkedin: "#",
    twitter: "#",
  },
]

export function TeamSection() {
  return (
    <section className="bg-white py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-8 md:px-16">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">
              Leadership
            </span>
            <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-brand-black md:text-[48px]">
              Meet Our Team
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-brand-black/60">
            Our leadership team brings decades of combined experience in logistics, 
            technology, and sustainable business practices.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, index) => (
            <article
              key={member.name}
              className="group"
            >
              {/* Avatar Placeholder */}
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
                  <span className="text-[64px] font-bold text-brand-red/20">
                    {member.initials}
                  </span>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-brand-red/90 opacity-0 transition-opacity group-hover:opacity-100">
                  <p className="max-w-[80%] text-center text-sm text-white/90">
                    {member.bio}
                  </p>
                  <div className="mt-4 flex gap-3">
                    <a
                      href={member.linkedin}
                      className="flex h-9 w-9 items-center justify-center bg-white/20 text-white transition-colors hover:bg-white hover:text-brand-red"
                      aria-label={`${member.name} LinkedIn`}
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                    <a
                      href={member.twitter}
                      className="flex h-9 w-9 items-center justify-center bg-white/20 text-white transition-colors hover:bg-white hover:text-brand-red"
                      aria-label={`${member.name} Twitter`}
                    >
                      <Twitter className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="mt-4">
                <h3 className="text-lg font-bold text-brand-black">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm text-brand-black/50">{member.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
