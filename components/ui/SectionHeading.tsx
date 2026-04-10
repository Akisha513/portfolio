import { type ReactNode } from "react";

interface SectionHeadingProps {
  label: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  children?: ReactNode;
}

export default function SectionHeading({
  label,
  title,
  subtitle,
  centered = false,
  children,
}: SectionHeadingProps) {
  return (
    <div className={`mb-16 ${centered ? "text-center" : ""}`}>
      <span
        className="inline-block mb-3 text-xs font-semibold tracking-[0.2em] uppercase"
        style={{ color: "var(--accent)" }}
      >
        {label}
      </span>
      <h2
        className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4"
        style={{ color: "var(--text-primary)" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="text-lg md:text-xl max-w-2xl leading-relaxed"
          style={{
            color: "var(--text-secondary)",
            marginLeft: centered ? "auto" : undefined,
            marginRight: centered ? "auto" : undefined,
          }}
        >
          {subtitle}
        </p>
      )}
      {children}
    </div>
  );
}
