import { MapPin, Phone, Mail } from "lucide-react"

const offices = [
  {
    city: "Berlin",
    country: "Germany",
    region: "EMEA Headquarters",
    address: "Friedrichstrasse 123, 10117 Berlin",
    phone: "+49 30 1234 5678",
    email: "berlin@targo.com",
  },
  {
    city: "New York",
    country: "United States",
    region: "Americas Hub",
    address: "350 Fifth Avenue, NY 10118",
    phone: "+1 212 123 4567",
    email: "newyork@targo.com",
  },
  {
    city: "Singapore",
    country: "Singapore",
    region: "APAC Center",
    address: "1 Raffles Place, #20-01",
    phone: "+65 6123 4567",
    email: "singapore@targo.com",
  },
  {
    city: "Dubai",
    country: "UAE",
    region: "Middle East Office",
    address: "Sheikh Zayed Road, Tower 1",
    phone: "+971 4 123 4567",
    email: "dubai@targo.com",
  },
]

export function OfficesSection() {
  return (
    <section className="bg-brand-black py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-8 md:px-16">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">
            Global Presence
          </span>
          <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-white md:text-[48px]">
            Our Offices
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/60">
            With offices spanning four continents, we provide local expertise with global reach.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {offices.map((office, index) => (
            <address
              key={office.city}
              className="not-italic border border-white/10 bg-white/5 p-6 transition-all hover:border-brand-red/30 hover:bg-white/[0.08]"
              style={{
                clipPath:
                  index === 0
                    ? "polygon(16px 0, 100% 0, 100% 100%, 0 100%, 0 16px)"
                    : index === 3
                    ? "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)"
                    : "none",
              }}
            >
              {/* Region Tag */}
              <span className="inline-block bg-brand-red/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-red">
                {office.region}
              </span>

              {/* City */}
              <h3 className="mt-4 text-xl font-bold text-white">
                {office.city}
              </h3>
              <p className="text-sm text-white/50">{office.country}</p>

              {/* Details */}
              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-red" />
                  <span className="text-sm leading-relaxed text-white/70">
                    {office.address}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 flex-shrink-0 text-brand-red" />
                  <a
                    href={`tel:${office.phone.replace(/\s/g, "")}`}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {office.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 flex-shrink-0 text-brand-red" />
                  <a
                    href={`mailto:${office.email}`}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {office.email}
                  </a>
                </div>
              </div>
            </address>
          ))}
        </div>
      </div>
    </section>
  )
}
