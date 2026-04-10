"use client";

import { useEffect, useRef, useState } from "react";
import {
  Calendar, Users, Zap, Layers, Shield, Award,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { achievements } from "@/data/resume";

const iconMap: Record<string, React.ElementType> = {
  calendar: Calendar,
  users: Users,
  zap: Zap,
  layers: Layers,
  shield: Shield,
  award: Award,
};

export default function Achievements() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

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
    <section
      id="achievements"
      className="section-base"
      style={{ backgroundColor: "var(--bg-secondary)" }}
      ref={ref}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Achievements"
          title="Numbers That Matter"
          subtitle="Milestones and impact metrics built over 8+ years of shipping production software."
          centered
        />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {achievements.map(({ metric, label, description, icon }, idx) => {
            const Icon = iconMap[icon] ?? Award;
            return (
              <div
                key={label}
                className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col gap-4 group cursor-default transition-all"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(24px)",
                  transition: `opacity 0.5s ease ${idx * 0.1}s, transform 0.5s ease ${idx * 0.1}s`,
                }}
                id={`achievement-${idx}`}
                aria-label={`${metric} ${label}`}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors group-hover:bg-[var(--accent)] group-hover:text-white"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    color: "var(--accent)",
                  }}
                >
                  <Icon size={18} />
                </div>

                <div>
                  <div
                    className="text-3xl sm:text-4xl font-black gradient-text leading-none mb-1"
                  >
                    {metric}
                  </div>
                  <div
                    className="text-sm font-semibold mb-2"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {label}
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
                    {description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
