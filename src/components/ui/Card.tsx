import type { ReactNode } from "react";
import Link from "next/link";

interface CardProps {
  children: ReactNode;
  className?: string;
  href?: string;
  accentColor?: "magenta" | "teal" | "primary" | "none";
  hover?: boolean;
}

const accentStyles = {
  magenta: "border-l-4 border-l-magenta-600",
  teal: "border-l-4 border-l-teal-700",
  primary: "border-l-4 border-l-teal-700",
  none: "border border-gray-100",
};

export default function Card({
  children,
  className = "",
  href,
  accentColor = "none",
  hover = true,
}: CardProps) {
  const baseStyles = `bg-white rounded-2xl p-6 shadow-sm ${accentStyles[accentColor]} ${
    hover
      ? "transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
      : ""
  } ${className}`;

  if (href) {
    return (
      <Link href={href} className={`block cursor-pointer ${baseStyles}`}>
        {children}
      </Link>
    );
  }

  return <div className={baseStyles}>{children}</div>;
}
