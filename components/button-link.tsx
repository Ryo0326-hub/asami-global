import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "navy" | "outline" | "accent" | "ghost";
type Size = "md" | "lg";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-ink text-cream hover:bg-[#262218] focus-visible:outline-navy-soft",
  navy: "bg-navy text-white hover:bg-navy-soft",
  outline:
    "border-[1.5px] border-ink bg-transparent text-ink hover:bg-ink hover:text-cream",
  accent: "bg-vermilion text-white hover:bg-vermilion-soft",
  ghost: "bg-transparent text-ink hover:text-vermilion",
};

const sizeClasses: Record<Size, string> = {
  md: "px-7 py-3 text-base",
  lg: "px-8 py-4 text-base sm:text-lg",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  icon = true,
  external = false,
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  icon?: boolean;
  external?: boolean;
  className?: string;
}) {
  const classes = cn(
    "group inline-flex items-center justify-center gap-2 rounded-md font-sans font-semibold tracking-tightest transition-colors duration-200 cursor-pointer",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );

  const Icon = external ? ArrowUpRight : ArrowRight;
  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <Icon
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
