import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { Magnetic } from "./interactive";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  as?: "a";
  href?: string;
  magnetic?: boolean;
}

const base =
  "relative inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-primary-foreground hover:bg-primary-hover hover:shadow-[0_0_40px_-8px_rgba(255,122,0,0.6)]",
  secondary:
    "border border-border bg-surface/60 text-foreground backdrop-blur hover:border-primary/40 hover:bg-surface",
  ghost: "text-muted-foreground hover:text-foreground",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-6 text-sm",
  lg: "h-14 px-8 text-base",
};

export const Btn = forwardRef<HTMLButtonElement, Props>(function Btn(
  { className, variant = "primary", size = "md", as, href, magnetic = true, children, ...props },
  ref,
) {
  const cls = cn(base, variants[variant], sizes[size], className);
  const inner =
    as === "a" ? (
      <a href={href} className={cls} data-cursor-hover>
        {children}
      </a>
    ) : (
      <button ref={ref} className={cls} data-cursor-hover {...props}>
        {children}
      </button>
    );

  return magnetic ? <Magnetic strength={0.25}>{inner}</Magnetic> : inner;
});
