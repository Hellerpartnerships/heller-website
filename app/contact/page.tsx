"use client";

import { useState } from "react";

const inputBase =
  "w-full border border-hp-accent rounded px-4 py-3 text-hp-text text-sm bg-white focus:outline-none focus:border-hp-blue transition-colors placeholder:text-hp-muted/60";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    businessType: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, businessType, message } = formData;
    const subject = `Partnership Inquiry from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\nBusiness Type: ${businessType}\n\nMessage:\n${message}`;
    window.location.href = `mailto:david@hellerpartnerships.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div>
      {/* ── Page Header ── */}
      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-hp-text mb-6 leading-tight">
            Let&apos;s Find Out If We&apos;re a Fit
          </h1>
          <p className="text-hp-muted text-lg mb-10">
            Book a discovery call or send a message below.
          </p>
          <a
            href="https://calendly.com/david-hellerpartnerships/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-hp-blue text-white px-8 py-3.5 rounded text-sm font-medium transition-opacity hover:opacity-90"
          >
            Book Your Discovery Call
          </a>
        </div>
      </section>

      {/* ── Contact Form ── */}
      <section className="bg-hp-accent py-16 px-6">
        <div className="max-w-xl mx-auto">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-hp-text mb-10 text-center">
            Or Send a Message
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name */}
            <div>
              <label
                htmlFor="name"
                className="block text-hp-text text-sm font-medium mb-2"
              >
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                className={inputBase}
                placeholder="Your full name"
              />
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-hp-text text-sm font-medium mb-2"
              >
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className={inputBase}
                placeholder="you@example.com"
              />
            </div>

            {/* Business Type */}
            <div>
              <label
                htmlFor="businessType"
                className="block text-hp-text text-sm font-medium mb-2"
              >
                Business Type
              </label>
              <select
                id="businessType"
                name="businessType"
                required
                value={formData.businessType}
                onChange={handleChange}
                className={inputBase}
              >
                <option value="">Select your business type</option>
                <option value="Coach / Course Creator">
                  Coach / Course Creator
                </option>
                <option value="Entrepreneur / Business Owner">
                  Entrepreneur / Business Owner
                </option>
                <option value="Digital Product / Software / Membership">
                  Digital Product / Software / Membership
                </option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="message"
                className="block text-hp-text text-sm font-medium mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                value={formData.message}
                onChange={handleChange}
                className={`${inputBase} min-h-[140px] resize-y`}
                placeholder="Tell me about your offer and what you're looking to build"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-hp-blue text-white py-3.5 rounded text-sm font-medium transition-opacity hover:opacity-90"
            >
              Send Message
            </button>
          </form>

          {/* Direct email */}
          <div className="mt-10 pt-8 border-t border-hp-muted/20 text-center">
            <p className="text-hp-muted text-sm mb-2">
              Or reach out directly:
            </p>
            <a
              href="mailto:david@hellerpartnerships.com"
              className="text-hp-blue text-sm font-medium hover:underline"
            >
              david@hellerpartnerships.com
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
