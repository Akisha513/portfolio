interface BadgeProps {
  children: string;
  variant?: "default" | "accent" | "subtle";
}

export default function Badge({ children, variant = "default" }: BadgeProps) {
  const styles: Record<string, string> = {
    default:
      "bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border)]",
    accent:
      "bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/30",
    subtle:
      "bg-[var(--bg-secondary)] text-[var(--text-muted)] border border-[var(--border)]",
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium font-mono transition-colors ${styles[variant]}`}
    >
      {children}
    </span>
  );
}
