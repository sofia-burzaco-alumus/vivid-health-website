import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "inverted";

interface ButtonBaseProps {
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
  icon?: boolean;
}

interface ButtonAsButton extends ButtonBaseProps {
  href?: never;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  ariaLabel?: string;
}

interface ButtonAsLink extends ButtonBaseProps {
  href: string;
  onClick?: never;
  type?: never;
  disabled?: never;
  ariaLabel?: string;
}

type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-teal-700 text-white hover:bg-teal-500 active:bg-teal-700",
  secondary:
    "bg-white text-teal-700 border-2 border-teal-700 hover:bg-teal-50 active:bg-teal-100",
  ghost:
    "bg-transparent text-teal-700 hover:text-teal-500 p-0 min-h-0",
  inverted:
    "bg-white text-teal-700 hover:bg-teal-50 active:bg-white",
};

export default function Button({
  variant = "primary",
  children,
  className = "",
  icon = false,
  href,
  ariaLabel,
  ...rest
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 font-heading font-medium rounded-lg transition-all duration-200 min-h-[48px] px-6 text-[15px] cursor-pointer focus-visible:outline-3 focus-visible:outline-teal-500 focus-visible:outline-offset-2";
  const classes = `${baseStyles} ${variantStyles[variant]} ${className}`;

  const content = (
    <>
      {children}
      {(icon || variant === "ghost") && <ArrowRight className="w-4 h-4" />}
    </>
  );

  if (href) {
    const isExternal = href.startsWith("http");

    if (isExternal) {
      return (
        <a
          href={href}
          className={classes}
          aria-label={ariaLabel}
          target="_blank"
          rel="noopener noreferrer"
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  return (
    <button
      className={classes}
      aria-label={ariaLabel}
      {...(rest as ButtonAsButton)}
    >
      {content}
    </button>
  );
}
