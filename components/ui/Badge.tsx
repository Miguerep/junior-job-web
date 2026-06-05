interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "primary" | "teal" | "red";
  className?: string;
}

export default function Badge({ children, variant = "default", className = "" }: BadgeProps) {
  const styles: Record<string, React.CSSProperties> = {
    default: {
      backgroundColor: "var(--color-surface-container-high)",
      color: "var(--color-primary)",
      border: "1px solid var(--color-outline-variant)",
    },
    primary: {
      backgroundColor: "transparent",
      color: "var(--color-primary)",
      border: "1px solid rgba(118,221,117,0.5)",
    },
    teal: {
      backgroundColor: "transparent",
      color: "var(--color-secondary-container)",
      border: "1px solid var(--color-secondary-container)",
    },
    red: {
      backgroundColor: "transparent",
      color: "var(--color-tertiary-container)",
      border: "1px solid var(--color-tertiary-container)",
    },
  };

  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-bold uppercase tracking-widest font-headline ${className}`}
      style={{ borderRadius: "var(--radius)", ...styles[variant] }}
    >
      {children}
    </span>
  );
}
