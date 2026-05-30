"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-hp-bg transition-shadow duration-300 ${
        scrolled ? "shadow-md" : ""
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link
          href="/"
          className="font-serif text-hp-text font-semibold tracking-widest text-xs uppercase"
        >
          Heller Partnerships LLC
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm transition-colors duration-200 hover:text-hp-blue ${
                pathname === link.href
                  ? "text-hp-blue font-medium"
                  : "text-hp-muted"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://calendly.com/david-hellerpartnerships/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-hp-blue text-white text-sm px-5 py-2 rounded transition-opacity hover:opacity-90"
          >
            Book a Call
          </a>
        </nav>

        {/* Hamburger */}
        <button
          className="md:hidden text-hp-text p-2 -mr-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? (
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-hp-bg border-t border-hp-accent px-6 py-6 flex flex-col gap-5">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm transition-colors hover:text-hp-blue ${
                pathname === link.href
                  ? "text-hp-blue font-medium"
                  : "text-hp-muted"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://calendly.com/david-hellerpartnerships/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-hp-blue text-white text-sm px-5 py-3 rounded transition-opacity hover:opacity-90 text-center"
          >
            Book a Call
          </a>
        </div>
      )}
    </header>
  );
}
