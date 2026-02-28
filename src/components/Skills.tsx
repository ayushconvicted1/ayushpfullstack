"use client";

import { useEffect, useRef, useState } from "react";

const skillGroups = [
  {
    title: "Frontend & Mobile",
    icon: "📱",
    color: "var(--color-accent-cyan)",
    skills: ["React Native", "React", "Next.js", "TypeScript", "JavaScript"],
  },
  {
    title: "Backend & Databases",
    icon: "⚙️",
    color: "var(--color-accent-purple)",
    skills: ["Node.js", "Express.js", "MongoDB", "SQL", "Python"],
  },
  {
    title: "Cloud & DevOps",
    icon: "☁️",
    color: "var(--color-accent-pink)",
    skills: [
      "Firebase",
      "AWS",
      "Azure",
      "Vercel",
      "Render",
      "Heroku",
      "NGINX",
    ],
  },
  {
    title: "Specializations",
    icon: "🧠",
    color: "var(--color-accent-cyan)",
    skills: [
      "WebRTC",
      "AI/ML Integrations",
      "HuggingFace",
      "SEO",
      "PDF Generation",
    ],
  },
];

export default function Skills() {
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
    <section id="skills" ref={ref} className="section-container">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-display)] mb-4">
          <span className="gradient-text">Skills & Technologies</span>
        </h2>
        <p className="text-[var(--color-text-secondary)] max-w-xl mx-auto">
          A versatile tech stack spanning frontend, backend, cloud, and AI/ML —
          built for shipping products end-to-end.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillGroups.map((group, i) => (
          <div
            key={group.title}
            className={`glass rounded-2xl p-6 hover:border-[${group.color}]/30 transition-all duration-500 hover:scale-[1.02] ${
              visible ? "animate-fade-in-up" : "opacity-0"
            }`}
            style={{
              animationDelay: `${i * 0.15}s`,
            }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl">{group.icon}</span>
              <h3
                className="text-lg font-semibold"
                style={{ color: group.color }}
              >
                {group.title}
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 text-sm rounded-full bg-[var(--color-bg-primary)] text-[var(--color-text-secondary)] border border-[var(--color-border)] hover:border-[var(--color-accent-cyan)] hover:text-[var(--color-accent-cyan)] transition-all duration-200 cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
