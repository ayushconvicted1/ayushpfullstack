"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface ProjectLink {
  label: string;
  url: string;
  icon: ReactNode;
}

interface Project {
  title: string;
  description: string;
  tech: string[];
  links: ProjectLink[];
  accentColor: string;
  illustration: ReactNode;
}

/* ── SVG Link Icons ──────────────────────────────────────── */

const LinkIcons = {
  globe: (
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10A15.3 15.3 0 0112 2z" />
    </svg>
  ),
  github: (
    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  ),
  playStore: (
    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zM5.864 3.458L16.8 9.791l-2.302 2.302L5.864 3.458zm13.296 7.027l-2.49 1.441-2.526-2.526 2.526-2.526 2.49 1.441c.82.47.82 1.7 0 2.17z" />
    </svg>
  ),
  appStore: (
    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  ),
  huggingface: (
    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="8.5" cy="10" r="1.2"/>
      <circle cx="15.5" cy="10" r="1.2"/>
      <path d="M8.5 15c1 1.5 6 1.5 7 0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  server: (
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
      <rect x="3" y="3" width="18" height="6" rx="1.5"/>
      <rect x="3" y="15" width="18" height="6" rx="1.5"/>
      <circle cx="7" cy="6" r="1"/>
      <circle cx="7" cy="18" r="1"/>
      <path d="M12 9v6"/>
    </svg>
  ),
};

/* ── Custom Project Illustrations ────────────────────────── */

// Engage HRMS — People/org chart with geofence ring
const HRMSIllustration = (
  <svg viewBox="0 0 120 100" className="w-28 h-28 group-hover:scale-110 transition-transform duration-500">
    {/* Geofence ring */}
    <circle cx="60" cy="50" r="38" fill="none" stroke="var(--color-accent-cyan)" strokeWidth="1" strokeDasharray="4 3" opacity="0.4">
      <animateTransform attributeName="transform" type="rotate" from="0 60 50" to="360 60 50" dur="20s" repeatCount="indefinite"/>
    </circle>
    {/* Central person */}
    <circle cx="60" cy="35" r="8" fill="var(--color-accent-cyan)" opacity="0.9"/>
    <path d="M48 55 a12 10 0 0 1 24 0" fill="var(--color-accent-cyan)" opacity="0.6"/>
    {/* Left person */}
    <circle cx="30" cy="45" r="5" fill="var(--color-accent-purple)" opacity="0.7"/>
    <path d="M23 58 a7 6 0 0 1 14 0" fill="var(--color-accent-purple)" opacity="0.4"/>
    {/* Right person */}
    <circle cx="90" cy="45" r="5" fill="var(--color-accent-purple)" opacity="0.7"/>
    <path d="M83 58 a7 6 0 0 1 14 0" fill="var(--color-accent-purple)" opacity="0.4"/>
    {/* Connection lines */}
    <line x1="48" y1="42" x2="35" y2="45" stroke="var(--color-accent-cyan)" strokeWidth="1" opacity="0.3"/>
    <line x1="72" y1="42" x2="85" y2="45" stroke="var(--color-accent-cyan)" strokeWidth="1" opacity="0.3"/>
    {/* Location pin */}
    <path d="M58 70 l2-4 l2 4z" fill="var(--color-accent-pink)" opacity="0.8"/>
    <circle cx="60" cy="68" r="2" fill="none" stroke="var(--color-accent-pink)" strokeWidth="1" opacity="0.6"/>
  </svg>
);

// Animate Memories — Layered photo frames with sparkle
const AnimateIllustration = (
  <svg viewBox="0 0 120 100" className="w-28 h-28 group-hover:scale-110 transition-transform duration-500">
    {/* Back photo frame */}
    <rect x="25" y="18" width="45" height="55" rx="4" fill="var(--color-accent-purple)" opacity="0.15" transform="rotate(-8 47 45)"/>
    {/* Middle photo frame */}
    <rect x="35" y="22" width="45" height="55" rx="4" fill="var(--color-accent-purple)" opacity="0.25" transform="rotate(3 57 49)"/>
    {/* Front photo frame */}
    <rect x="40" y="20" width="45" height="55" rx="4" fill="none" stroke="var(--color-accent-purple)" strokeWidth="1.5" opacity="0.9"/>
    {/* Image icon inside */}
    <circle cx="55" cy="38" r="5" fill="var(--color-accent-purple)" opacity="0.4"/>
    <path d="M44 60 l10-12 l8 8 l5-4 l10 8" fill="none" stroke="var(--color-accent-purple)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.6"/>
    {/* Sparkles */}
    <path d="M88 25 l2-5 l2 5 l5-2 l-5 2 l2 5 l-2-5 l-5 2z" fill="var(--color-accent-cyan)" opacity="0.9">
      <animate attributeName="opacity" values="0.9;0.3;0.9" dur="2s" repeatCount="indefinite"/>
    </path>
    <path d="M22 65 l1.5-3.5 l1.5 3.5 l3.5-1.5 l-3.5 1.5 l1.5 3.5 l-1.5-3.5 l-3.5 1.5z" fill="var(--color-accent-pink)" opacity="0.7">
      <animate attributeName="opacity" values="0.7;0.2;0.7" dur="2.5s" repeatCount="indefinite"/>
    </path>
    {/* Motion lines */}
    <path d="M92 40 l8 0" stroke="var(--color-accent-cyan)" strokeWidth="1" opacity="0.4" strokeLinecap="round"/>
    <path d="M90 47 l10 0" stroke="var(--color-accent-cyan)" strokeWidth="1" opacity="0.3" strokeLinecap="round"/>
    <path d="M91 54 l7 0" stroke="var(--color-accent-cyan)" strokeWidth="1" opacity="0.2" strokeLinecap="round"/>
  </svg>
);

// Medibot — Stethoscope + AI brain
const MedibotIllustration = (
  <svg viewBox="0 0 120 100" className="w-28 h-28 group-hover:scale-110 transition-transform duration-500">
    {/* AI Brain circle */}
    <circle cx="60" cy="42" r="22" fill="none" stroke="var(--color-accent-pink)" strokeWidth="1.5" opacity="0.6"/>
    {/* Neural network nodes */}
    <circle cx="52" cy="35" r="3" fill="var(--color-accent-pink)" opacity="0.8"/>
    <circle cx="68" cy="35" r="3" fill="var(--color-accent-pink)" opacity="0.8"/>
    <circle cx="60" cy="48" r="3" fill="var(--color-accent-pink)" opacity="0.8"/>
    <circle cx="50" cy="48" r="2.5" fill="var(--color-accent-pink)" opacity="0.5"/>
    <circle cx="70" cy="48" r="2.5" fill="var(--color-accent-pink)" opacity="0.5"/>
    <circle cx="60" cy="32" r="2.5" fill="var(--color-accent-pink)" opacity="0.5"/>
    {/* Neural connections */}
    <line x1="52" y1="35" x2="68" y2="35" stroke="var(--color-accent-pink)" strokeWidth="0.8" opacity="0.3"/>
    <line x1="52" y1="35" x2="60" y2="48" stroke="var(--color-accent-pink)" strokeWidth="0.8" opacity="0.3"/>
    <line x1="68" y1="35" x2="60" y2="48" stroke="var(--color-accent-pink)" strokeWidth="0.8" opacity="0.3"/>
    <line x1="50" y1="48" x2="60" y2="32" stroke="var(--color-accent-pink)" strokeWidth="0.8" opacity="0.2"/>
    <line x1="70" y1="48" x2="60" y2="32" stroke="var(--color-accent-pink)" strokeWidth="0.8" opacity="0.2"/>
    {/* Heartbeat line */}
    <path d="M20 72 l15 0 l3-8 l4 16 l4-16 l3 8 l15 0 l3-8 l4 16 l4-16 l3 8 l15 0" fill="none" stroke="var(--color-accent-pink)" strokeWidth="1.5" opacity="0.5" strokeLinecap="round" strokeLinejoin="round">
      <animate attributeName="stroke-dashoffset" from="100" to="0" dur="3s" repeatCount="indefinite"/>
    </path>
    {/* Cross icon */}
    <rect x="56" y="24" width="8" height="2" rx="1" fill="var(--color-accent-cyan)" opacity="0.5" transform="rotate(0 60 25)"/>
    <rect x="59" y="21" width="2" height="8" rx="1" fill="var(--color-accent-cyan)" opacity="0.5"/>
    {/* Pulse dot */}
    <circle cx="60" cy="42" r="1.5" fill="var(--color-accent-pink)">
      <animate attributeName="r" values="1.5;4;1.5" dur="2s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="1;0.2;1" dur="2s" repeatCount="indefinite"/>
    </circle>
  </svg>
);

// Viby Video Chat — Camera + connection waves
const VibyIllustration = (
  <svg viewBox="0 0 120 100" className="w-28 h-28 group-hover:scale-110 transition-transform duration-500">
    {/* Left screen */}
    <rect x="15" y="25" width="35" height="45" rx="5" fill="none" stroke="var(--color-accent-cyan)" strokeWidth="1.5" opacity="0.8"/>
    <circle cx="32" cy="42" r="8" fill="var(--color-accent-cyan)" opacity="0.2"/>
    <circle cx="32" cy="38" r="4" fill="var(--color-accent-cyan)" opacity="0.5"/>
    <path d="M25 50 a7 5 0 0 1 14 0" fill="var(--color-accent-cyan)" opacity="0.3"/>
    {/* Right screen */}
    <rect x="70" y="25" width="35" height="45" rx="5" fill="none" stroke="var(--color-accent-cyan)" strokeWidth="1.5" opacity="0.8"/>
    <circle cx="87" cy="42" r="8" fill="var(--color-accent-purple)" opacity="0.2"/>
    <circle cx="87" cy="38" r="4" fill="var(--color-accent-purple)" opacity="0.5"/>
    <path d="M80 50 a7 5 0 0 1 14 0" fill="var(--color-accent-purple)" opacity="0.3"/>
    {/* Connection waves */}
    <path d="M52 42 q4-6 8 0" fill="none" stroke="var(--color-accent-cyan)" strokeWidth="1" opacity="0.6">
      <animate attributeName="opacity" values="0.6;0.1;0.6" dur="1.5s" repeatCount="indefinite"/>
    </path>
    <path d="M50 42 q5-10 12 0" fill="none" stroke="var(--color-accent-cyan)" strokeWidth="1" opacity="0.4">
      <animate attributeName="opacity" values="0.4;0.1;0.4" dur="1.5s" begin="0.3s" repeatCount="indefinite"/>
    </path>
    <path d="M48 42 q6-14 16 0" fill="none" stroke="var(--color-accent-cyan)" strokeWidth="1" opacity="0.2">
      <animate attributeName="opacity" values="0.2;0.05;0.2" dur="1.5s" begin="0.6s" repeatCount="indefinite"/>
    </path>
    {/* Camera icon */}
    <circle cx="60" cy="80" r="6" fill="none" stroke="var(--color-accent-cyan)" strokeWidth="1" opacity="0.4"/>
    <circle cx="60" cy="80" r="2.5" fill="var(--color-accent-cyan)" opacity="0.5"/>
  </svg>
);

// Sassy Shringaar — Diamond/gem with sparkles
const SassyIllustration = (
  <svg viewBox="0 0 120 100" className="w-28 h-28 group-hover:scale-110 transition-transform duration-500">
    {/* Diamond shape */}
    <polygon points="60,15 85,40 60,80 35,40" fill="none" stroke="var(--color-accent-purple)" strokeWidth="1.5" opacity="0.9"/>
    {/* Inner facets */}
    <line x1="60" y1="15" x2="45" y2="40" stroke="var(--color-accent-purple)" strokeWidth="0.8" opacity="0.4"/>
    <line x1="60" y1="15" x2="75" y2="40" stroke="var(--color-accent-purple)" strokeWidth="0.8" opacity="0.4"/>
    <line x1="35" y1="40" x2="85" y2="40" stroke="var(--color-accent-purple)" strokeWidth="0.8" opacity="0.4"/>
    <line x1="45" y1="40" x2="60" y2="80" stroke="var(--color-accent-purple)" strokeWidth="0.8" opacity="0.3"/>
    <line x1="75" y1="40" x2="60" y2="80" stroke="var(--color-accent-purple)" strokeWidth="0.8" opacity="0.3"/>
    {/* Gradient fill */}
    <polygon points="60,18 82,40 60,76 38,40" fill="url(#gemGrad)" opacity="0.15"/>
    <defs>
      <linearGradient id="gemGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="var(--color-accent-purple)"/>
        <stop offset="100%" stopColor="var(--color-accent-pink)"/>
      </linearGradient>
    </defs>
    {/* Sparkles */}
    <path d="M95 20 l2-5 l2 5 l5-2 l-5 2 l2 5 l-2-5 l-5 2z" fill="var(--color-accent-cyan)" opacity="0.8">
      <animate attributeName="opacity" values="0.8;0.2;0.8" dur="2s" repeatCount="indefinite"/>
    </path>
    <path d="M20 25 l1.5-3 l1.5 3 l3-1.5 l-3 1.5 l1.5 3 l-1.5-3 l-3 1.5z" fill="var(--color-accent-purple)" opacity="0.6">
      <animate attributeName="opacity" values="0.6;0.1;0.6" dur="2.8s" repeatCount="indefinite"/>
    </path>
    <path d="M100 60 l1-2.5 l1 2.5 l2.5-1 l-2.5 1 l1 2.5 l-1-2.5 l-2.5 1z" fill="var(--color-accent-pink)" opacity="0.7">
      <animate attributeName="opacity" values="0.7;0.15;0.7" dur="1.8s" repeatCount="indefinite"/>
    </path>
    {/* Shopping bag handle */}
    <path d="M50 85 q10-8 20 0" fill="none" stroke="var(--color-accent-purple)" strokeWidth="1.2" opacity="0.5"/>
  </svg>
);

// R3sults — Analytics dashboard with graph
const R3sultsIllustration = (
  <svg viewBox="0 0 120 100" className="w-28 h-28 group-hover:scale-110 transition-transform duration-500">
    {/* Browser frame */}
    <rect x="15" y="15" width="90" height="65" rx="6" fill="none" stroke="var(--color-accent-pink)" strokeWidth="1.5" opacity="0.7"/>
    {/* Title bar */}
    <line x1="15" y1="28" x2="105" y2="28" stroke="var(--color-accent-pink)" strokeWidth="0.8" opacity="0.3"/>
    <circle cx="25" cy="22" r="2" fill="var(--color-accent-pink)" opacity="0.5"/>
    <circle cx="33" cy="22" r="2" fill="var(--color-accent-cyan)" opacity="0.5"/>
    <circle cx="41" cy="22" r="2" fill="var(--color-accent-purple)" opacity="0.5"/>
    {/* Bar chart */}
    <rect x="25" y="58" width="8" height="16" rx="1.5" fill="var(--color-accent-pink)" opacity="0.4"/>
    <rect x="37" y="48" width="8" height="26" rx="1.5" fill="var(--color-accent-pink)" opacity="0.5"/>
    <rect x="49" y="40" width="8" height="34" rx="1.5" fill="var(--color-accent-pink)" opacity="0.6"/>
    <rect x="61" y="45" width="8" height="29" rx="1.5" fill="var(--color-accent-cyan)" opacity="0.5"/>
    <rect x="73" y="35" width="8" height="39" rx="1.5" fill="var(--color-accent-cyan)" opacity="0.6"/>
    <rect x="85" y="38" width="8" height="36" rx="1.5" fill="var(--color-accent-cyan)" opacity="0.7"/>
    {/* Trend line */}
    <path d="M29 56 L41 46 L53 38 L65 43 L77 33 L89 36" fill="none" stroke="var(--color-accent-pink)" strokeWidth="1.5" opacity="0.8" strokeLinecap="round" strokeLinejoin="round"/>
    {/* SEO badge */}
    <rect x="75" y="85" width="30" height="12" rx="6" fill="var(--color-accent-pink)" opacity="0.15"/>
    <text x="90" y="93" fontSize="6" fill="var(--color-accent-pink)" textAnchor="middle" opacity="0.8" fontWeight="bold">SEO</text>
  </svg>
);

// Elvar — Globe with connection nodes
const ElvarIllustration = (
  <svg viewBox="0 0 120 100" className="w-28 h-28 group-hover:scale-110 transition-transform duration-500">
    {/* Globe */}
    <circle cx="60" cy="50" r="28" fill="none" stroke="var(--color-accent-cyan)" strokeWidth="1.5" opacity="0.6"/>
    {/* Latitude lines */}
    <ellipse cx="60" cy="50" rx="28" ry="10" fill="none" stroke="var(--color-accent-cyan)" strokeWidth="0.8" opacity="0.3"/>
    <ellipse cx="60" cy="50" rx="28" ry="20" fill="none" stroke="var(--color-accent-cyan)" strokeWidth="0.8" opacity="0.2"/>
    {/* Longitude */}
    <ellipse cx="60" cy="50" rx="10" ry="28" fill="none" stroke="var(--color-accent-cyan)" strokeWidth="0.8" opacity="0.3"/>
    {/* Rotating ring */}
    <circle cx="60" cy="50" r="34" fill="none" stroke="var(--color-accent-purple)" strokeWidth="0.8" strokeDasharray="6 4" opacity="0.3">
      <animateTransform attributeName="transform" type="rotate" from="0 60 50" to="360 60 50" dur="15s" repeatCount="indefinite"/>
    </circle>
    {/* Nodes on orbit */}
    <circle cx="60" cy="16" r="3" fill="var(--color-accent-cyan)" opacity="0.8">
      <animateTransform attributeName="transform" type="rotate" from="0 60 50" to="360 60 50" dur="15s" repeatCount="indefinite"/>
    </circle>
    <circle cx="94" cy="50" r="2.5" fill="var(--color-accent-purple)" opacity="0.7">
      <animateTransform attributeName="transform" type="rotate" from="120 60 50" to="480 60 50" dur="15s" repeatCount="indefinite"/>
    </circle>
    <circle cx="26" cy="50" r="2" fill="var(--color-accent-pink)" opacity="0.6">
      <animateTransform attributeName="transform" type="rotate" from="240 60 50" to="600 60 50" dur="15s" repeatCount="indefinite"/>
    </circle>
    {/* Center glow */}
    <circle cx="60" cy="50" r="4" fill="var(--color-accent-cyan)" opacity="0.3">
      <animate attributeName="r" values="4;6;4" dur="3s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.3;0.1;0.3" dur="3s" repeatCount="indefinite"/>
    </circle>
  </svg>
);

/* ── Project Data ────────────────────────────────────────── */

const projects: Project[] = [
  {
    title: "Engage HRMS",
    description:
      "A fully functional HRMS app built with React Native featuring geofencing, WebView integration, token handling, and Firebase push notifications. Available on both Play Store and App Store.",
    tech: ["React Native", "Firebase", "WebView", "Geofencing", "Push Notifications"],
    links: [
      { label: "Play Store", url: "https://play.google.com/store/apps/details?id=com.hrengage&hl=en_IN&pli=1", icon: LinkIcons.playStore },
      { label: "App Store", url: "https://apps.apple.com/us/app/engage-hrms/id6557050244", icon: LinkIcons.appStore },
      { label: "GitHub", url: "https://github.com/ayushconvicted1/EngageHRMS", icon: LinkIcons.github },
    ],
    accentColor: "var(--color-accent-cyan)",
    illustration: HRMSIllustration,
  },
  {
    title: "Animate Memories",
    description:
      "Web application to animate photos and restore old photos using AI-powered tools. A companion mobile application is currently in development.",
    tech: ["React", "Node.js", "AI/ML", "Image Processing", "Cloud Deploy"],
    links: [
      { label: "Live App", url: "https://animatememories.com/", icon: LinkIcons.globe },
      { label: "GitHub", url: "https://github.com/ayushconvicted1/AnimateMemories", icon: LinkIcons.github },
    ],
    accentColor: "var(--color-accent-purple)",
    illustration: AnimateIllustration,
  },
  {
    title: "Medibot – AI Medical Assistant",
    description:
      "AI-powered medical assistant that generates prescription-style PDFs with disclaimers and suggests doctors based on city/country input. Strictly informational only — not a substitute for professional medical advice.",
    tech: ["Python", "HuggingFace", "PDF Generation", "NLP", "Express.js"],
    links: [
      { label: "GitHub (Frontend)", url: "https://github.com/ayushconvicted1/MediBot", icon: LinkIcons.github },
      { label: "GitHub (Backend)", url: "https://github.com/ayushconvicted1/MediBotBackend", icon: LinkIcons.server },
      { label: "HuggingFace", url: "https://huggingface.co/ayushpfullstack", icon: LinkIcons.huggingface },
    ],
    accentColor: "var(--color-accent-pink)",
    illustration: MedibotIllustration,
  },
  {
    title: "Viby – Random Video Chat",
    description:
      "Random video chat app built using WebRTC and Express signaling server, focusing on frontend mobile experience with real-time peer-to-peer connections.",
    tech: ["React Native", "WebRTC", "Express.js", "Socket.io", "Node.js"],
    links: [
      { label: "GitHub", url: "https://github.com/ayushconvicted1", icon: LinkIcons.github },
    ],
    accentColor: "var(--color-accent-cyan)",
    illustration: VibyIllustration,
  },
  {
    title: "Sassy Shringaar – E-commerce",
    description:
      "A jewelry e-commerce website with product listings, shopping interface, and a full-stack architecture with separate frontend and backend.",
    tech: ["React", "Node.js", "MongoDB", "Express.js", "E-commerce"],
    links: [
      { label: "Live Site", url: "https://www.sassyshringaar.com/", icon: LinkIcons.globe },
      { label: "GitHub (Frontend)", url: "https://github.com/ayushconvicted1/SassyShringaarFE", icon: LinkIcons.github },
      { label: "GitHub (Backend)", url: "https://github.com/ayushconvicted1/SassyBackend", icon: LinkIcons.server },
    ],
    accentColor: "var(--color-accent-purple)",
    illustration: SassyIllustration,
  },
  {
    title: "R3sults – Landing Page",
    description:
      "Professional landing page with SEO optimization, responsive design, and cloud deployment. A case study in deployment and UX design best practices.",
    tech: ["Next.js", "SEO", "Vercel", "UI/UX Design", "Analytics"],
    links: [
      { label: "Live Site", url: "https://r3sults.com/", icon: LinkIcons.globe },
      { label: "GitHub (Frontend)", url: "https://github.com/ayushconvicted1/R3sultsLanding", icon: LinkIcons.github },
      { label: "GitHub (Backend)", url: "https://github.com/ayushconvicted1/R3sultsBackend", icon: LinkIcons.server },
    ],
    accentColor: "var(--color-accent-pink)",
    illustration: R3sultsIllustration,
  },
  {
    title: "Elvar – Landing Page",
    description:
      "Modern landing page showcasing deployment expertise and SEO/UX design. Built with focus on performance and visual appeal.",
    tech: ["React", "Tailwind CSS", "SEO", "Responsive Design", "Cloud Deploy"],
    links: [
      { label: "Live Site", url: "https://www.elvar.world/", icon: LinkIcons.globe },
      { label: "GitHub", url: "https://github.com/ayushconvicted1/ElvarFE", icon: LinkIcons.github },
    ],
    accentColor: "var(--color-accent-cyan)",
    illustration: ElvarIllustration,
  },
];

/* ── Component ───────────────────────────────────────────── */

export default function Projects() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" ref={ref} className="section-container">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-display)] mb-4">
          <span className="gradient-text">Featured Projects</span>
        </h2>
        <p className="text-[var(--color-text-secondary)] max-w-xl mx-auto">
          A collection of mobile apps, web applications, and AI-powered tools
          built for real users and businesses.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, i) => (
          <div
            key={project.title}
            className={`glass rounded-2xl overflow-hidden group hover:scale-[1.03] transition-all duration-500 ${
              visible ? "animate-fade-in-up" : "opacity-0"
            }`}
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            {/* Illustration area */}
            <div
              className="h-44 flex items-center justify-center relative overflow-hidden"
              style={{
                background: `linear-gradient(135deg, ${project.accentColor}10, ${project.accentColor}05)`,
              }}
            >
              {project.illustration}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle at center, ${project.accentColor}12, transparent 70%)`,
                }}
              />
            </div>

            <div className="p-6">
              <h3
                className="text-xl font-bold mb-2"
                style={{ color: project.accentColor }}
              >
                {project.title}
              </h3>
              <p className="text-sm text-[var(--color-text-secondary)] mb-4 leading-relaxed line-clamp-3">
                {project.description}
              </p>

              {/* Tech stack badges */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 text-xs rounded-full bg-[var(--color-bg-primary)] text-[var(--color-text-secondary)] border border-[var(--color-border)]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex flex-wrap gap-2">
                {project.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-full border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-accent-cyan)] hover:text-[var(--color-accent-cyan)] transition-all duration-200"
                  >
                    {link.icon}
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
