import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowRight, Phone } from "lucide-react";

type Variant = "primary" | "secondary" | "blue" | "dark" | "ghost" | "outline" | "onDark";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-lg font-semibold tracking-tight transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue active:scale-[0.98]";

const sizes = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-6 text-[15px]",
  lg: "h-14 px-7 text-base",
};

const variants: Record<Variant, string> = {
  // Yellow fill + ink text: the one "do it" action per view
  primary: "bg-brand text-white hover:bg-brand-600 shadow-[0_1px_0_rgba(20,22,26,0.15)]",
  // "blue" is kept as a name for older markup; it now renders the dark ink button
  blue: "bg-ink text-white hover:bg-ink-2",
  dark: "bg-ink text-white hover:bg-ink-2",
  secondary: "bg-white text-ink border border-line-strong hover:border-ink",
  outline: "border border-line-strong text-foreground hover:border-ink bg-white",
  ghost: "text-foreground hover:text-blue bg-transparent",
  // For use on dark bands
  onDark: "border border-white/25 text-white hover:border-brand-300 hover:text-brand-300 bg-white/5",
};

type Props = {
  children: React.ReactNode;
  href?: string;
  variant?: Variant;
  size?: keyof typeof sizes;
  className?: string;
  withArrow?: boolean;
  withPhone?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
};

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  withArrow,
  withPhone,
  type,
  disabled,
  onClick,
}: Props) {
  const content = (
    <>
      {withPhone && <Phone className="h-4 w-4" aria-hidden />}
      {children}
      {withArrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden
        />
      )}
    </>
  );

  const cls = cn(base, sizes[size], variants[variant], disabled && "opacity-50 pointer-events-none", className);

  if (href) {
    const external = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
    if (external) {
      return (
        <a href={href} className={cls}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={cls}>
        {content}
      </Link>
    );
  }
  return (
    <button type={type ?? "button"} onClick={onClick} disabled={disabled} className={cls}>
      {content}
    </button>
  );
}
