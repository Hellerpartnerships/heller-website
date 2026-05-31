const servicesList = [
  {
    number: "01",
    title: "Affiliate Program Strategy & Buildout",
    tagline: "We Design Affiliate Ecosystems That Are Built to Scale — Not Just Launch.",
    items: [
      "Offer structuring (pricing, commissions, attribution models)",
      "Funnel strategy alignment (lead magnets → conversion events → backend)",
      "Affiliate platform setup (Ontraport and others)",
      "Partner terms, commission structures and cookie windows",
      "KPI planning (EPC, opt-in rates, conversion benchmarks)",
    ],
    split: false,
  },
  {
    number: "02",
    title: "Affiliate & JV Partner Recruitment",
    tagline: "We Don't Just Recruit Affiliates — We Bring In Partners Who Can Actually Drive Revenue.",
    items: [
      "Identify and source aligned partners (affiliates, JV partners, influencers, speakers, podcasters)",
      "Warm and cold outreach via email, DMs, and network leverage",
      "Relationship-based deal-making — not mass blasting",
      "Securing top-tier partners for launches and evergreen promotions",
    ],
    split: false,
  },
  {
    number: "03",
    title: "Launch Management",
    tagline: "We Turn Launches Into Coordinated Revenue Events Driven by Aligned Partners.",
    items: [
      "Full affiliate launch strategy (pre-launch, launch, post-launch)",
      "Promo calendar creation and timeline management",
      "Partner onboarding and activation",
      "Real-time communication and performance management",
      "Leaderboards, contests, and partner incentives",
      "Daily optimization throughout the live launch window",
    ],
    split: false,
  },
];

const splitServices = [
  {
    number: "04",
    title: "Partner Activation & Copy Strategy",
    tagline: "Most Affiliates Sign Up. Ours Actually Promote.",
    columns: [
      {
        heading: "Activation",
        items: [
          "Get partners to actually mail",
          "Personal outreach to increase send volume during key windows",
          "Real-time optimization based on live data (EPC, opt-ins, sales)",
          "Rally-the-troops communication during peak launch windows",
        ],
      },
      {
        heading: "Copy Strategy",
        items: [
          "Affiliate email swipes, subject lines and hooks",
          "Lead magnet and conversion event messaging (webinars, masterclasses, challenges)",
          "Angle testing across audience types",
          "Messaging that makes it easy for partners to say yes",
        ],
      },
    ],
  },
  {
    number: "05",
    title: "Systems, Tracking & Reporting + Relationship Management",
    tagline: "Built for Performance. Built to Last.",
    columns: [
      {
        heading: "Systems & Tracking",
        items: [
          "Affiliate tracking setup",
          "Data organization by affiliate/product/funnel stage",
          "Performance reporting and optimization insights",
        ],
      },
      {
        heading: "Relationship Management",
        items: [
          "Build and nurture long-term JV relationships",
          "Facilitate cross-promotions between partners",
          "Create repeat promotion cycles",
          "Expand and strengthen the partner ecosystem over time",
        ],
      },
    ],
  },
  {
    number: "06",
    title: "Podcast Booking & Speaker Recruitment",
    tagline: "Beyond Revenue — Building the Authority That Attracts Better Partners.",
    columns: [
      {
        heading: "Podcast Booking",
        items: [
          "Identify aligned podcasts in niche",
          "Pitch development (topic hooks, authority framing)",
          "Booking management and follow-up",
          "Media kit/talking points/asset creation",
          "Pipeline tracking (bonus: podcast hosts often become best JV partners)",
        ],
      },
      {
        heading: "Speaker Recruitment",
        items: [
          "Identify and recruit aligned speakers",
          "Outreach and relationship positioning",
          "Coordinate speaker onboarding",
          "Align speakers as active promoters",
        ],
      },
    ],
  },
];

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 text-hp-muted text-sm">
          <span className="text-hp-blue mt-0.5 flex-shrink-0">→</span>
          <span className="leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ServicesPage() {
  return (
    <div>
      {/* ── Page Header ── */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-hp-text mb-6 leading-tight">
              A Full-Suite Partnership Growth Operation — Done For You
            </h1>
            <p className="text-hp-muted text-lg leading-relaxed">
              We handle every layer of your affiliate and JV program so you can
              focus on what you do best.
            </p>
          </div>
        </div>
      </section>

      {/* ── Single-column Services ── */}
      {servicesList.map((service, idx) => (
        <section
          key={service.number}
          className={idx % 2 === 0 ? "bg-hp-accent py-16 px-6" : "py-16 px-6"}
        >
          <div className="max-w-6xl mx-auto">
            <div className="max-w-3xl">
              <p className="text-hp-blue text-xs font-medium uppercase tracking-widest mb-4">
                Service {service.number}
              </p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-hp-text mb-3 leading-tight">
                {service.title}
              </h2>
              <p className="font-serif text-xl text-hp-muted italic mb-10">
                &ldquo;{service.tagline}&rdquo;
              </p>
              <BulletList items={service.items} />
            </div>
          </div>
        </section>
      ))}

      {/* ── Split-column Services ── */}
      {splitServices.map((service, idx) => (
        <section
          key={service.number}
          className={
            (servicesList.length + idx) % 2 === 0
              ? "bg-hp-accent py-16 px-6"
              : "py-16 px-6"
          }
        >
          <div className="max-w-6xl mx-auto">
            <div className="max-w-4xl">
              <p className="text-hp-blue text-xs font-medium uppercase tracking-widest mb-4">
                Service {service.number}
              </p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-hp-text mb-3 leading-tight">
                {service.title}
              </h2>
              <p className="font-serif text-xl text-hp-muted italic mb-10">
                &ldquo;{service.tagline}&rdquo;
              </p>
              <div className="grid sm:grid-cols-2 gap-10">
                {service.columns.map((col) => (
                  <div key={col.heading}>
                    <h4 className="text-hp-text text-xs font-semibold uppercase tracking-widest mb-5">
                      {col.heading}
                    </h4>
                    <BulletList items={col.items} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* ── Bottom CTA ── */}
      <section className="bg-hp-blue py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Ready to Get Started?
          </h2>
          <p className="text-white/75 text-base mb-10 leading-relaxed">
            Book a discovery call and let&apos;s map out the right services for
            your offer and growth goals.
          </p>
          <a
            href="https://calendly.com/david-hellerpartnerships/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-hp-blue px-8 py-3.5 rounded text-sm font-medium transition-opacity hover:opacity-90"
          >
            Book Your Discovery Call
          </a>
        </div>
      </section>
    </div>
  );
}
