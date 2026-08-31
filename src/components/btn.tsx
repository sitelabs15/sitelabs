import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { Magnetic } from "./interactive";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  as?: "a";
  href?: string;
  target?: string;
  rel?: string;
  magnetic?: boolean;
}

const base =
  "relative inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50 disabled:pointer-events-none cursor-pointer whitespace-nowrap";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-primary-foreground hover:bg-primary-hover hover:scale-[1.015] hover:shadow-[0_0_30px_-5px_rgba(255,122,0,0.55)] active:scale-[0.98]",
  secondary:
    "border border-border/80 bg-surface/70 text-foreground backdrop-blur-md hover:border-primary/50 hover:bg-surface hover:scale-[1.015] active:scale-[0.98] shadow-sm",
  ghost: "text-muted-foreground hover:text-foreground hover:bg-surface/50 active:scale-[0.98]",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-xs font-semibold",
  md: "h-11 px-6 text-sm",
  lg: "h-14 px-8 text-base",
};

export const Btn = forwardRef<HTMLButtonElement, Props>(function Btn(
  {
    className,
    variant = "primary",
    size = "md",
    as,
    href,
    target,
    rel,
    magnetic = true,
    children,
    ...props
  },
  ref,
) {
  const cls = cn(base, variants[variant], sizes[size], className);
  const inner =
    as === "a" ? (
      <a href={href} target={target} rel={rel} className={cls}>
        {children}
      </a>
    ) : (
      <button ref={ref} className={cls} {...props}>
        {children}
      </button>
    );

  return magnetic ? <Magnetic strength={0.2}>{inner}</Magnetic> : inner;
});
