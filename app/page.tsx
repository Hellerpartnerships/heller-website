import Link from "next/link";

const services = [
  {
    title: "Affiliate Program Strategy & Buildout",
    description:
      "Full ecosystem design — offer structuring, platform setup, commission structures, and KPI planning.",
  },
  {
    title: "Affiliate & JV Partner Recruitment",
    description:
      "Sourcing and securing aligned partners who can actually drive revenue for your offer.",
  },
  {
    title: "Launch Management",
    description:
      "Full-service coordination of summits, challenges, courses, and software launches.",
  },
  {
    title: "Partner Activation & Revenue Optimization",
    description:
      "Getting partners to actually promote and optimizing performance in real time throughout your launch.",
  },
  {
    title: "Copy & Promo Strategy for Affiliates",
    description:
      "Swipe files, email sequences, and messaging that makes it effortless for partners to promote.",
  },
  {
    title: "Systems, Tracking & Reporting",
    description:
      "Affiliate tracking setup, data organization, performance reporting, and optimization insights.",
  },
  {
    title: "Relationship Management & Long-Term Growth",
    description:
      "Building and nurturing JV relationships that generate repeat promotions and compounding growth.",
  },
  {
    title: "Podcast Booking & Authority Positioning",
    description:
      "Getting you in front of aligned audiences — podcast hosts often become your best JV partners.",
  },
  {
    title: "Speaker Recruitment for Summits & Events",
    description:
      "Identify, recruit, and onboard aligned speakers who also become active promoters of your offer.",
  },
];

const testimonials = [
  {
    quote:
      "He thinks through strategy, builds projections, drives toward goals, and invests in the mission like it's his own. Always available, always adding value, always going the extra mile — without ever being asked. He's a true partner, not just a hired hand.",
    author: "Derek Rydall",
    title:
      "Human Evolution Coach, Bestselling Author of Emergence, The Abundance Project, A Whole New Human",
  },
  {
    quote:
      "David is one of the best Affiliate Managers I've ever worked with. His superpower is building relationships — probably the #1 skill when it comes to running a 7-figure Affiliate Program. He brought energy and a run-through-walls, whatever-it-takes mindset to our business.",
    author: "Matt Duffett",
    title: "Senior Vice President, Growth, NeuroGym",
  },
  {
    quote:
      "Managing thousands of affiliates is no small feat, but David handles it with ease and precision. His proactive approach means he's always one step ahead. His likability and professionalism make him a fantastic ambassador — he consistently fosters strong relationships and makes people feel heard and valued.",
    author: "Jimmy Nguyen",
    title: "Operations Executive & Business Strategist",
  },
];

const problems = [
  "Audience growth has plateaued",
  "Paid ads aren't converting",
  "You know affiliates and JV partners could unlock massive scale — but you have no system",
  "Past partnership attempts were disorganized or never launched",
  "You're spending time on everything except the relationships that could 10x your reach",
];

const benefits = [
  "Reach warm, pre-qualified audiences already primed for your offer",
  "Generate revenue without increasing ad spend",
  "Build a compounding ecosystem of partners who promote you again and again",
  "Turn other people's audiences into your most reliable growth channel",
];

export default function HomePage() {
  return (
    <div>
      {/* ── Hero ── */}
      <section className="min-h-[calc(100vh-4rem)] flex flex-col justify-center px-6 py-24">
        <div className="max-w-6xl mx-auto w-full">
          <div className="max-w-3xl">
            <p className="text-hp-blue text-xs font-medium uppercase tracking-widest mb-6">
              Heller Partnerships LLC
            </p>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-hp-text leading-[1.1] mb-8">
              Scale Your Business Through Strategic Partnerships
            </h1>
            <p className="text-hp-muted text-lg md:text-xl leading-relaxed mb-10 max-w-2xl">
              Affiliate &amp; JV Program Strategy, Launch Management &amp; Partner
              Recruitment — Built for Coaches, Entrepreneurs &amp; Offer Owners
              Who Are Ready to Grow
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://calendly.com/david-hellerpartnerships/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-hp-blue text-white px-8 py-3.5 rounded text-sm font-medium transition-opacity hover:opacity-90 text-center"
              >
                Book Your Discovery Call
              </a>
              <a
                href="#services"
                className="border border-hp-blue text-hp-blue px-8 py-3.5 rounded text-sm font-medium hover:bg-hp-blue hover:text-white transition-colors text-center"
              >
                See How It Works
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Problem ── */}
      <section className="bg-hp-accent py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-hp-text mb-10 leading-tight">
              You Have a Great Offer. You&apos;re Just Not Getting It In Front
              of Enough People.
            </h2>
            <p className="text-hp-muted text-base mb-8 leading-relaxed">
              Most coaches, entrepreneurs, and offer owners hit a growth ceiling
              because:
            </p>
            <ul className="space-y-5">
              {problems.map((item, i) => (
                <li key={i} className="flex items-start gap-4 text-hp-muted">
                  <span className="text-hp-blue font-serif text-lg leading-none mt-0.5 flex-shrink-0">
                    —
                  </span>
                  <span className="text-base leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Opportunity ── */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-hp-text leading-tight">
              The Fastest Path to New Revenue Is Through Other People&apos;s Audiences
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-14 max-w-3xl mx-auto">
            {benefits.map((benefit, i) => (
              <div key={i} className="bg-hp-accent rounded-lg p-6">
                <p className="text-hp-text text-base leading-relaxed">
                  {benefit}
                </p>
              </div>
            ))}
          </div>

          {/* Pull Quote */}
          <div className="max-w-2xl mx-auto border-l-4 border-hp-blue bg-hp-accent rounded-r-lg px-8 py-7">
            <p className="font-serif text-2xl md:text-3xl text-hp-text italic leading-relaxed">
              &ldquo;A well-built system of JV launches and affiliate promotions
              can outperform months of traditional marketing.&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* ── Services Grid ── */}
      <section id="services" className="bg-hp-accent py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-hp-text mb-5 leading-tight">
              Everything You Need to Build a High-Performing Partnership Program
            </h2>
            <p className="text-hp-muted text-base max-w-xl mx-auto">
              From strategy to execution — every layer of your affiliate and JV
              program, done for you.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((service, i) => (
              <Link
                key={i}
                href="/services"
                className="bg-hp-bg rounded-lg p-6 hover:shadow-md transition-all duration-200 group"
              >
                <h3 className="font-serif text-lg font-semibold text-hp-text mb-3 group-hover:text-hp-blue transition-colors">
                  {service.title}
                </h3>
                <p className="text-hp-muted text-sm leading-relaxed">
                  {service.description}
                </p>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/services"
              className="text-hp-blue text-sm font-medium hover:underline"
            >
              View all services in full detail →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-serif text-4xl font-bold text-hp-text">
              What Partners &amp; Clients Say
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="bg-hp-accent rounded-lg p-8 flex flex-col"
              >
                <div className="font-serif text-6xl text-hp-blue/20 leading-none select-none mb-2">
                  &ldquo;
                </div>
                <p className="text-hp-muted text-sm leading-relaxed flex-grow mb-8">
                  {t.quote}
                </p>
                <div className="border-t border-hp-muted/20 pt-5">
                  <p className="text-hp-text text-sm font-semibold">
                    {t.author}
                  </p>
                  <p className="text-hp-muted text-xs mt-1 leading-relaxed">
                    {t.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="bg-hp-blue py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Ready to Build a Partnership Program That Actually Performs?
          </h2>
          <p className="text-white/75 text-base leading-relaxed mb-10 max-w-2xl mx-auto">
            Whether you&apos;re a coach, entrepreneur, or offer owner — let&apos;s
            find out if we&apos;re a fit. In one discovery conversation, we&apos;ll
            map your current offer and growth goals, identify your
            highest-leverage partnership opportunities, and outline a clear path
            to launching or scaling your affiliate and JV program.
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
