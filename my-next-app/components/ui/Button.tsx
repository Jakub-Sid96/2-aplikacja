import Link from "next/link";
import { ArrowRight } from "lucide-react";

type ButtonVariant = "primary" | "secondary" | "text";

interface ButtonBaseProps {
  variant?: ButtonVariant;
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
  icon?: React.ReactNode;
}

interface ButtonAsButton extends ButtonBaseProps {
  href?: undefined;
  onClick?: () => void;
  type?: "button" | "submit";
}

interface ButtonAsLink extends ButtonBaseProps {
  href: string;
  onClick?: undefined;
  type?: undefined;
}

type ButtonProps = ButtonAsButton | ButtonAsLink;

const base =
  "inline-flex items-center justify-center gap-2 font-body text-sm font-semibold uppercase tracking-[0.1em] transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber";

const variants: Record<ButtonVariant, (dark: boolean) => string> = {
  primary: () =>
    `${base} rounded-full bg-amber px-8 py-3.5 text-white hover:bg-amber-hover active:bg-amber-active motion-safe:hover:scale-[1.02] shadow-lg shadow-amber/0 hover:shadow-amber/25`,
  secondary: (dark) =>
    dark
      ? `${base} rounded-full border border-on-dark-border px-8 py-3.5 text-on-dark hover:border-on-dark-border-hover hover:bg-white/5 hover:shadow-sm`
      : `${base} rounded-full border border-ivory-dark px-8 py-3.5 text-charcoal hover:border-stone-400 hover:bg-charcoal/5 hover:shadow-sm`,
  text: () =>
    `inline-flex items-center gap-1.5 font-body text-sm font-semibold uppercase tracking-[0.1em] text-amber hover:text-amber-hover transition-colors duration-300 group`,
};

export default function Button({
  variant = "primary",
  children,
  className = "",
  dark = true,
  href,
  onClick,
  type = "button",
  icon,
}: ButtonProps) {
  const classes = `${variants[variant](dark)} ${className}`;

  const content =
    variant === "text" ? (
      <>
        {children}
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </>
    ) : (
      <>
        {icon && <span className="transition-transform duration-300">{icon}</span>}
        {children}
      </>
    );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {content}
    </button>
  );
}
