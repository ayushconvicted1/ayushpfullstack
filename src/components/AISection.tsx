"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/* ── Custom SVG Illustrations for AI Spaces ──────────────── */

const MagicEraserIcon: ReactNode = (
  <svg viewBox="0 0 64 64" className="w-14 h-14 group-hover:scale-110 transition-transform duration-300">
    {/* Eraser wand */}
    <line x1="14" y1="50" x2="42" y2="18" stroke="var(--color-accent-purple)" strokeWidth="3" strokeLinecap="round" opacity="0.8"/>
    <rect x="38" y="10" width="12" height="18" rx="3" fill="var(--color-accent-purple)" opacity="0.3" transform="rotate(-52 44 19)"/>
    {/* Sparkle trails */}
    <circle cx="22" cy="42" r="2" fill="var(--color-accent-cyan)" opacity="0.6">
      <animate attributeName="opacity" values="0.6;0.1;0.6" dur="1.5s" repeatCount="indefinite"/>
    </circle>
    <circle cx="28" cy="34" r="1.5" fill="var(--color-accent-pink)" opacity="0.5">
      <animate attributeName="opacity" values="0.5;0.1;0.5" dur="1.8s" repeatCount="indefinite"/>
    </circle>
    <circle cx="34" cy="26" r="1.8" fill="var(--color-accent-cyan)" opacity="0.7">
      <animate attributeName="opacity" values="0.7;0.1;0.7" dur="2s" repeatCount="indefinite"/>
    </circle>
    {/* Disappearing pixels */}
    <rect x="10" y="28" width="4" height="4" rx="1" fill="var(--color-accent-purple)" opacity="0.2" transform="rotate(10 12 30)"/>
    <rect x="18" y="22" width="3" height="3" rx="0.5" fill="var(--color-accent-purple)" opacity="0.15"/>
    {/* Sparkle star */}
    <path d="M50 40 l1.5-4 l1.5 4 l4-1.5 l-4 1.5 l1.5 4 l-1.5-4 l-4 1.5z" fill="var(--color-accent-cyan)" opacity="0.8">
      <animate attributeName="opacity" values="0.8;0.2;0.8" dur="2s" repeatCount="indefinite"/>
    </path>
  </svg>
);

const AgeDetectionIcon: ReactNode = (
  <svg viewBox="0 0 64 64" className="w-14 h-14 group-hover:scale-110 transition-transform duration-300">
    {/* Face outline */}
    <circle cx="32" cy="28" r="16" fill="none" stroke="var(--color-accent-purple)" strokeWidth="1.5" opacity="0.7"/>
    {/* Eyes */}
    <circle cx="26" cy="25" r="2" fill="var(--color-accent-purple)" opacity="0.6"/>
    <circle cx="38" cy="25" r="2" fill="var(--color-accent-purple)" opacity="0.6"/>
    {/* Smile */}
    <path d="M26 33 q6 5 12 0" fill="none" stroke="var(--color-accent-purple)" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>
    {/* Scanning lines */}
    <line x1="14" y1="20" x2="14" y2="36" stroke="var(--color-accent-cyan)" strokeWidth="1.5" opacity="0.6">
      <animate attributeName="x1" values="14;50;14" dur="3s" repeatCount="indefinite"/>
      <animate attributeName="x2" values="14;50;14" dur="3s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.6;0.2;0.6" dur="3s" repeatCount="indefinite"/>
    </line>
    {/* Age output */}
    <rect x="18" y="48" width="28" height="12" rx="6" fill="var(--color-accent-cyan)" opacity="0.1"/>
    <text x="32" y="57" fontSize="8" fill="var(--color-accent-cyan)" textAnchor="middle" opacity="0.8" fontWeight="bold" fontFamily="monospace">AGE: 25</text>
  </svg>
);

const LowLightIcon: ReactNode = (
  <svg viewBox="0 0 64 64" className="w-14 h-14 group-hover:scale-110 transition-transform duration-300">
    {/* Dark half */}
    <rect x="6" y="12" width="24" height="36" rx="3" fill="var(--color-bg-card)" stroke="var(--color-accent-purple)" strokeWidth="1" opacity="0.6"/>
    <circle cx="18" cy="24" r="4" fill="var(--color-accent-purple)" opacity="0.15"/>
    <path d="M8 38 l8-6 l6 4 l4-2 l4 4" fill="none" stroke="var(--color-accent-purple)" strokeWidth="0.8" opacity="0.2"/>
    {/* Arrow */}
    <path d="M33 30 l5 0" stroke="var(--color-accent-cyan)" strokeWidth="1.5" strokeLinecap="round" opacity="0.6"/>
    <path d="M36 27 l3 3 l-3 3" fill="none" stroke="var(--color-accent-cyan)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.6"/>
    {/* Bright half */}
    <rect x="40" y="12" width="24" height="36" rx="3" fill="none" stroke="var(--color-accent-cyan)" strokeWidth="1.5" opacity="0.8"/>
    <circle cx="52" cy="24" r="4" fill="var(--color-accent-cyan)" opacity="0.3"/>
    <path d="M42 38 l8-6 l6 4 l4-2 l4 4" fill="none" stroke="var(--color-accent-cyan)" strokeWidth="1.2" opacity="0.6"/>
    {/* Sun rays */}
    <circle cx="52" cy="24" r="6" fill="none" stroke="var(--color-accent-cyan)" strokeWidth="0.8" opacity="0.3">
      <animate attributeName="r" values="6;8;6" dur="2.5s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.3;0.1;0.3" dur="2.5s" repeatCount="indefinite"/>
    </circle>
    {/* Light beam */}
    <line x1="52" y1="14" x2="52" y2="8" stroke="var(--color-accent-cyan)" strokeWidth="1" opacity="0.4" strokeLinecap="round"/>
    <line x1="58" y1="16" x2="62" y2="12" stroke="var(--color-accent-cyan)" strokeWidth="1" opacity="0.3" strokeLinecap="round"/>
    <line x1="46" y1="16" x2="42" y2="12" stroke="var(--color-accent-cyan)" strokeWidth="1" opacity="0.3" strokeLinecap="round"/>
  </svg>
);

interface HFSpace {
  title: string;
  description: string;
  tech: string[];
  url: string;
  icon: ReactNode;
}

const huggingFaceSpaces: HFSpace[] = [
  {
    title: "MagicEraser",
    description:
      "AI-powered tool for removing unwanted objects from images using inpainting models. Upload a photo, mark the area to remove, and get clean results.",
    tech: ["Python", "Gradio", "Transformers", "PIL", "HuggingFace Spaces"],
    url: "https://huggingface.co/spaces/ayushpfullstack/MagicEraser",
    icon: MagicEraserIcon,
  },
  {
    title: "Age Detection",
    description:
      "Predict age from uploaded photos using deep learning vision models. Fast inference with a simple, intuitive interface for real-time predictions.",
    tech: ["Python", "Gradio", "Deep Learning", "Computer Vision", "HuggingFace"],
    url: "https://huggingface.co/spaces/ayushpfullstack/age-detection",
    icon: AgeDetectionIcon,
  },
  {
    title: "Low Light Fixer",
    description:
      "Enhance and fix low-light photographs using AI image enhancement models. Transform dark, noisy images into clear, well-lit results.",
    tech: ["Python", "Gradio", "Image Enhancement", "Deep Learning", "HuggingFace"],
    url: "https://huggingface.co/spaces/ayushpfullstack/low-light-fixer",
    icon: LowLightIcon,
  },
];

export default function AISection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="ai-ml" ref={ref} className="section-container">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-display)] mb-4">
          <span className="gradient-text">AI & Machine Learning</span>
        </h2>
        <p className="text-[var(--color-text-secondary)] max-w-xl mx-auto">
          Exploring the intersection of AI and practical applications — from
          computer vision to image enhancement, deployed on HuggingFace Spaces.
        </p>
      </div>

      {/* HuggingFace Profile Link */}
      <div className="text-center mb-10">
        <a
          href="https://huggingface.co/ayushpfullstack"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass border border-[var(--color-accent-purple)]/30 text-[var(--color-accent-purple)] hover:bg-[var(--color-accent-purple)]/10 transition-all duration-300 hover:scale-105"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="1.5"/>
            <circle cx="8.5" cy="10" r="1.2"/>
            <circle cx="15.5" cy="10" r="1.2"/>
            <path d="M8.5 15c1 1.5 6 1.5 7 0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <span className="font-semibold">View HuggingFace Profile</span>
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
            />
          </svg>
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {huggingFaceSpaces.map((space, i) => (
          <a
            key={space.title}
            href={space.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`glass rounded-2xl p-6 group hover:scale-[1.03] transition-all duration-500 block ${
              visible ? "animate-fade-in-up" : "opacity-0"
            }`}
            style={{ animationDelay: `${i * 0.15}s` }}
          >
            <div className="mb-4">
              {space.icon}
            </div>
            <h3 className="text-lg font-bold text-[var(--color-accent-purple)] mb-2">
              {space.title}
            </h3>
            <p className="text-sm text-[var(--color-text-secondary)] mb-4 leading-relaxed">
              {space.description}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {space.tech.map((t) => (
                <span
                  key={t}
                  className="px-2 py-0.5 text-xs rounded-full bg-[var(--color-bg-primary)] text-[var(--color-text-secondary)] border border-[var(--color-border)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
