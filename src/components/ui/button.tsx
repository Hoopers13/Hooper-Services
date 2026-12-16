import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowRight, Phone } from "lucide-react";

type Variant = "primary" | "secondary" | "blue" | "ghost" | "outline";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-all duration-300 focus-visible:ring-2 focus-visible:ring-brand will-change-transform active:scale-[0.98] hover:-translate-y-0.5";

const sizes = {
  sm: "h-10 px-5 text-sm",
  md: "h-12 px-6 text-[15px]",
  lg: "h-14 px-8 text-base",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-brand text-ink shadow-[0_10px_40px_-10px_rgba(255,199,0,0.55)] hover:bg-brand-300 hover:shadow-[0_22px_70px_-12px_rgba(255,199,0,0.85)]",
  blue:
    "bg-blue text-white shadow-[0_10px_40px_-10px_rgba(36,83,255,0.55)] hover:bg-blue-300 hover:shadow-[0_22px_70px_-12px_rgba(36,83,255,0.85)]",
  secondary:
    "bg-white text-ink hover:bg-paper",
  outline:
    "border border-line-strong text-foreground hover:border-brand hover:text-brand bg-transparent",
  ghost:
    "text-foreground hover:text-brand bg-transparent",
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
