const differentiators = [
  "Deep expertise across coaching, entrepreneurship, personal development, and the digital offer space",
  "Direct response knowledge — We understand copy, conversion, and what actually gets partners to promote",
  "A relationship-first philosophy — We build partnerships on trust, not transactions",
  "End-to-end capabilities: from high-level strategy down to tracking, copy, and swipe files",
  "A track record of building affiliate programs and JV ecosystems that generate consistent, repeatable revenue",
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

export default function AboutPage() {
  return (
    <div>
      {/* ── Page Header ── */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-hp-text mb-10 leading-tight">
              A Partnership Strategist Who Understands Both Sides of Every Deal
            </h1>
            <p className="text-hp-muted text-lg leading-relaxed mb-5">
              An affiliate and partnership manager who helps coaches,
              consultants, and digital entrepreneurs build and scale
              high-performing programs.
            </p>
            <p className="text-hp-muted text-base leading-relaxed">
              We develop and manage affiliate, JV, podcast, and influencer
              partnerships that drive measurable growth, strengthen
              relationships, and expand brand reach.
            </p>
          </div>
        </div>
      </section>

      {/* ── Why David ── */}
      <section className="bg-hp-accent py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-hp-text mb-12 leading-tight">
              Why Heller Partnerships
            </h2>
            <div className="space-y-8">
              {differentiators.map((item, i) => (
                <div key={i} className="flex items-start gap-6">
                  <span className="font-serif text-hp-blue font-bold text-sm flex-shrink-0 mt-0.5 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-hp-muted text-base leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-hp-text mb-14 text-center">
            What Others Are Saying
          </h2>
          <div className="space-y-8 max-w-3xl mx-auto">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-hp-accent rounded-lg p-10">
                <div className="font-serif text-6xl text-hp-blue/20 leading-none select-none mb-2">
                  &ldquo;
                </div>
                <p className="text-hp-muted text-base leading-relaxed mb-8">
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

      {/* ── CTA ── */}
      <section className="bg-hp-blue py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Ready to Work Together?
          </h2>
          <p className="text-white/75 text-base mb-10 leading-relaxed">
            Book a discovery call and let&apos;s talk about your offer, your
            goals, and whether we&apos;re a fit.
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
