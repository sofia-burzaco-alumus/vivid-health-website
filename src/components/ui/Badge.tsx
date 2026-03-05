type BadgeVariant = "default" | "magenta" | "teal";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: "bg-teal-100 text-teal-700",
  magenta: "bg-magenta-100 text-magenta-600",
  teal: "bg-teal-100 text-teal-700",
};

export default function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-block px-4 py-1.5 rounded-full text-sm font-body font-medium uppercase tracking-wider ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
