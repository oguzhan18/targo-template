const milestones = [
  {
    year: "2010",
    title: "The Beginning",
    description:
      "Founded as a local courier service in Berlin with just 5 delivery vans and a vision to transform logistics.",
  },
  {
    year: "2013",
    title: "European Expansion",
    description:
      "Expanded operations across 12 European countries, establishing key partnerships with major retailers.",
  },
  {
    year: "2016",
    title: "Technology Revolution",
    description:
      "Launched our proprietary tracking platform, revolutionizing real-time shipment visibility for customers.",
  },
  {
    year: "2019",
    title: "Global Reach",
    description:
      "Opened offices in North America and Asia, achieving truly global coverage with 30+ country presence.",
  },
  {
    year: "2022",
    title: "Sustainability Pledge",
    description:
      "Committed to carbon-neutral operations by 2030, introducing electric vehicle fleet and green warehouses.",
  },
  {
    year: "2024",
    title: "Industry Leader",
    description:
      "Recognized as top 10 global logistics provider, serving 45+ countries with 500+ dedicated professionals.",
  },
]

export function Timeline() {
  return (
    <section className="bg-white py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-8 md:px-16">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">
            Our Journey
          </span>
          <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-brand-black md:text-[48px]">
            Milestones That Define Us
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative mt-16 md:mt-24">
          {/* Vertical Line - Desktop */}
          <div className="absolute left-1/2 hidden h-full w-px -translate-x-1/2 bg-brand-black/10 md:block" />

          <div className="space-y-12 md:space-y-0">
            {milestones.map((milestone, index) => (
              <div
                key={milestone.year}
                className={`relative md:flex md:items-center ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Content */}
                <div
                  className={`md:w-1/2 ${
                    index % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"
                  }`}
                >
                  <div
                    className="bg-brand-black/[0.02] p-6 transition-all hover:bg-brand-black/[0.04] md:p-8"
                    style={{
                      clipPath:
                        index % 2 === 0
                          ? "polygon(12px 0, 100% 0, 100% 100%, 0 100%, 0 12px)"
                          : "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%)",
                    }}
                  >
                    <span className="text-[32px] font-bold text-brand-red md:text-[40px]">
                      {milestone.year}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-brand-black">
                      {milestone.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-black/60">
                      {milestone.description}
                    </p>
                  </div>
                </div>

                {/* Center Dot - Desktop */}
                <div className="absolute left-1/2 hidden h-4 w-4 -translate-x-1/2 items-center justify-center md:flex">
                  <div className="h-4 w-4 rounded-full border-4 border-white bg-brand-red" />
                </div>

                {/* Empty Space */}
                <div className="hidden md:block md:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
