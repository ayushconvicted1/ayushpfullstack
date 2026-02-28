"use client";

import { useEffect, useRef, useState } from "react";

export default function Contact() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const contactLinks = [
    {
      label: "Email",
      value: "ayushpfullstack@gmail.com",
      href: "mailto:ayushpfullstack@gmail.com",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      color: "var(--color-accent-cyan)",
    },
    {
      label: "LinkedIn",
      value: "ayushpfullstack",
      href: "https://www.linkedin.com/in/ayushpfullstack/",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
      color: "var(--color-accent-purple)",
    },
    {
      label: "GitHub",
      value: "ayushconvicted1",
      href: "https://github.com/ayushconvicted1",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
      ),
      color: "var(--color-text-primary)",
    },
  ];

  return (
    <section id="contact" ref={ref} className="section-container">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-display)] mb-4">
          <span className="gradient-text">Get in Touch</span>
        </h2>
        <p className="text-[var(--color-text-secondary)] max-w-xl mx-auto">
          Interested in working together? Feel free to reach out — I&apos;m always
          open to discussing new projects, ideas, and opportunities.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
        {contactLinks.map((link, i) => (
          <a
            key={link.label}
            href={link.href}
            target={link.label !== "Email" ? "_blank" : undefined}
            rel={link.label !== "Email" ? "noopener noreferrer" : undefined}
            className={`glass rounded-2xl p-6 text-center group hover:scale-105 transition-all duration-500 block ${
              visible ? "animate-fade-in-up" : "opacity-0"
            }`}
            style={{ animationDelay: `${i * 0.15}s` }}
          >
            <div
              className="w-14 h-14 mx-auto mb-4 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
              style={{
                background: `linear-gradient(135deg, ${link.color}20, ${link.color}05)`,
                color: link.color,
              }}
            >
              {link.icon}
            </div>
            <h3 className="font-semibold mb-1" style={{ color: link.color }}>
              {link.label}
            </h3>
            <p className="text-sm text-[var(--color-text-secondary)]">
              {link.value}
            </p>
          </a>
        ))}
      </div>

      {/* Resume Download */}
      <div
        className={`text-center mt-16 ${
          visible ? "animate-fade-in-up delay-500" : "opacity-0"
        }`}
      >
        <a
          href="/resume.pdf"
          download
          className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[var(--color-accent-cyan)] to-[var(--color-accent-purple)] text-black font-semibold hover:shadow-lg hover:shadow-[var(--color-accent-cyan)]/25 transition-all duration-300 hover:scale-105"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          Download Resume
        </a>
        <p className="text-xs text-[var(--color-text-secondary)] mt-3">
          PDF format · Updated February 2026
        </p>
      </div>
    </section>
  );
}
