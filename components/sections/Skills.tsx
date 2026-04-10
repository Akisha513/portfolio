"use client";

import { useEffect, useRef, useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { skills } from "@/data/resume";

interface SkillBarProps {
  name: string;
  level: number;
  animate: boolean;
}

function SkillBar({ name, level, animate }: SkillBarProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
          {name}
        </span>
        <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
          {level}%
        </span>
      </div>
      <div
        className="h-1.5 rounded-full overflow-hidden"
        style={{ backgroundColor: "var(--bg-secondary)" }}
      >
        <div
          className="skill-bar-fill"
          style={{ width: animate ? `${level}%` : "0%" }}
          role="progressbar"
          aria-valuenow={level}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${name} proficiency: ${level}%`}
        />
      </div>
    </div>
  );
}

const categories = [
  {
    id: "frontend",
    label: "Frontend",
    emoji: "⚡",
    description: "UI, state, performance",
    data: skills.frontend,
    accent: "#6366f1",
  },
  {
    id: "backend",
    label: "Backend & Data",
    emoji: "🛠",
    description: "APIs, databases, ORMs",
    data: skills.backend,
    accent: "#06b6d4",
  },
  {
    id: "tools",
    label: "Tools & DevOps",
    emoji: "🧰",
    description: "CI/CD, testing, AI tools",
    data: skills.tools,
    accent: "#8b5cf6",
  },
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState("frontend");
  const [animate, setAnimate] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setAnimate(true);
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setAnimate(false);
    const t = setTimeout(() => setAnimate(true), 50);
    return () => clearTimeout(t);
  }, [activeTab]);

  const active = categories.find((c) => c.id === activeTab)!;

  return (
    <section
      id="skills"
      className="section-base"
      style={{ backgroundColor: "var(--bg-primary)" }}
      ref={ref}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Skills"
          title="My Technical Toolbox"
          subtitle="8+ years of hands-on work across the full stack — with deep roots in the React ecosystem."
          centered
        />

        {/* Tab switcher */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(({ id, label, emoji }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all border"
              style={{
                backgroundColor: activeTab === id ? "var(--accent)" : "var(--bg-card)",
                borderColor: activeTab === id ? "var(--accent)" : "var(--border)",
                color: activeTab === id ? "#fff" : "var(--text-secondary)",
              }}
              id={`skill-tab-${id}`}
              aria-selected={activeTab === id}
              role="tab"
            >
              <span>{emoji}</span>
              {label}
            </button>
          ))}
        </div>

        {/* Skills panel */}
        <div
          className="glass-card rounded-3xl p-8 md:p-10 max-w-3xl mx-auto"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3
                className="text-xl font-bold"
                style={{ color: "var(--text-primary)" }}
              >
                {active.emoji} {active.label}
              </h3>
              <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
                {active.description}
              </p>
            </div>
            <div
              className="text-5xl font-black opacity-10"
              style={{ color: active.accent }}
            >
              {active.data.length}
            </div>
          </div>

          <div className="space-y-5">
            {active.data.map((skill) => (
              <SkillBar
                key={skill.name}
                name={skill.name}
                level={skill.level}
                animate={animate}
              />
            ))}
          </div>
        </div>

        {/* Tech pill cloud */}
        <div className="mt-16 text-center">
          <p className="text-sm mb-6" style={{ color: "var(--text-muted)" }}>
            Also worked with
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              "HTML5", "CSS3", "ES6+", "PostgreSQL", "MongoDB", "SQL Server",
              "Docker", "Git", "GitHub Actions", "Google Maps API", "ChatGPT", "Figma",
              "Bootstrap", "SignalR", "PWA", "Service Workers",
            ].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full text-xs font-medium border transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-default"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--text-muted)",
                  backgroundColor: "var(--bg-secondary)",
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
