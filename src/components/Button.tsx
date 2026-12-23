import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "secondary" | "ghost";
  children: ReactNode;
  className?: string;
  external?: boolean;
}

export function Button({
  href,
  onClick,
  type = "button",
  variant = "primary",
  children,
  className = "",
  external = false,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue cursor-pointer";

  const variants = {
    primary:
      "bg-gold text-void hover:brightness-105 active:scale-[0.98] shadow-[0_0_20px_-4px_rgba(255,201,40,0.4)]",
    secondary:
      "border border-line bg-deck/80 text-ink hover:border-blue hover:shadow-[0_0_20px_-4px_rgba(47,107,255,0.3)]",
    ghost: "text-ink hover:text-blue px-3 py-2",
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
