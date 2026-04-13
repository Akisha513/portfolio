"use client";

import { useEffect, useRef, useState } from "react";
import { Bot, Sparkles, Award, ExternalLink } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { certifications } from "@/data/resume";
import type { ElementType } from "react";

const iconMap: Record<string, ElementType> = {
  bot: Bot,
  sparkles: Sparkles,
  award: Award,
};

export default function Certifications() {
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
      id="certifications"
      className="section-base"
      style={{ backgroundColor: "var(--bg-primary)" }}
      ref={ref}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Certifications"
          title="Credentials & Learning"
          subtitle="Industry certifications and professional development highlights."
          centered
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {certifications.map(
            ({ title, issuer, year, description, icon, credentialUrl }, idx) => {
              const Icon = iconMap[icon] ?? Award;
              return (
                <div
                  key={title}
                  className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col gap-5 group"
                  style={{
                    opacity: visible ? 1 : 0,
                    transform: visible ? "translateY(0)" : "translateY(28px)",
                    transition: `opacity 0.55s ease ${idx * 0.15}s, transform 0.55s ease ${idx * 0.15}s`,
                  }}
                  id={`cert-${idx}`}
                >
                  {/* Icon + issuer row */}
                  <div className="flex items-center justify-between">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center transition-colors group-hover:bg-[var(--accent)] group-hover:text-white"
                      style={{
                        backgroundColor: "var(--bg-secondary)",
                        color: "var(--accent)",
                      }}
                    >
                      <Icon size={22} />
                    </div>

                    <span
                      className="text-xs font-bold px-3 py-1 rounded-full"
                      style={{
                        backgroundColor: "var(--bg-secondary)",
                        color: "var(--accent)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      {issuer} · {year}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex flex-col gap-2 flex-1">
                    <h3
                      className="text-base font-bold leading-snug"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {description}
                    </p>
                  </div>

                  {/* Credential link */}
                  {credentialUrl && (
                    <a
                      href={credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold transition-opacity hover:opacity-70 w-fit"
                      style={{ color: "var(--accent)" }}
                      aria-label={`View ${title} credential`}
                    >
                      View Credential
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              );
            }
          )}
        </div>
      </div>
    </section>
  );
}
