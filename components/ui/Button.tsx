import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "outline-dark" | "outline-light";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[#C6A15B] text-[#151515] hover:bg-[#A8843F] border border-[#C6A15B] hover:border-[#A8843F]",
  "outline-dark":
    "bg-transparent text-[#EDE6D6] border border-[#C6A15B] hover:bg-[#C6A15B] hover:text-[#151515]",
  "outline-light":
    "bg-transparent text-[#1A1A1A] border border-[#1A1A1A]/30 hover:border-[#1A1A1A] hover:bg-[#F7F5F0]",
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-sm px-5 py-3 text-sm font-semibold tracking-wide transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed";

interface LinkButtonProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
}

export function LinkButton({
  href,
  children,
  variant = "primary",
  className = "",
}: LinkButtonProps) {
  return (
    <Link
      href={href}
      className={`${baseClasses} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}

interface ActionButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export function ActionButton({
  variant = "primary",
  className = "",
  children,
  ...props
}: ActionButtonProps) {
  return (
    <button
      className={`${baseClasses} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
