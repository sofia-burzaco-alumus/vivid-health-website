import type { ReactNode } from "react";

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
  background?: "white" | "light" | "dark" | "primary";
  ariaLabel?: string;
}

const bgStyles = {
  white: "bg-white",
  light: "bg-teal-50",
  dark: "bg-gray-900 text-white",
  primary: "bg-teal-700 text-white",
};

export default function SectionWrapper({
  children,
  className = "",
  id,
  background = "white",
  ariaLabel,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`py-16 md:py-20 lg:py-24 ${bgStyles[background]} ${className}`}
      aria-label={ariaLabel}
    >
      <div className="mx-auto max-w-[1200px] px-6">{children}</div>
    </section>
  );
}
