import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-hp-accent">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="font-serif text-hp-text font-semibold tracking-widest text-xs uppercase mb-3">
              Heller Partnerships LLC
            </div>
            <p className="text-hp-muted text-sm leading-relaxed">
              Strategic Partnerships. Measurable Growth.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-hp-text text-xs font-semibold uppercase tracking-widest mb-4">
              Navigation
            </p>
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-hp-muted text-sm hover:text-hp-blue transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="text-hp-text text-xs font-semibold uppercase tracking-widest mb-4">
              Get In Touch
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:david@hellerpartnerships.com"
                className="text-hp-muted text-sm hover:text-hp-blue transition-colors"
              >
                david@hellerpartnerships.com
              </a>
              <a
                href="https://calendly.com/david-hellerpartnerships/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="text-hp-muted text-sm hover:text-hp-blue transition-colors"
              >
                Book a Discovery Call →
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-hp-muted/20">
          <p className="text-hp-muted text-xs text-center">
            © 2025 Heller Partnerships LLC. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
