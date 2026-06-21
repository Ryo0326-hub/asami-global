import { cn } from "@/lib/cn";
import { Container } from "@/components/container";

type Surface = "cream" | "sand" | "mist" | "navy";

const surfaceClasses: Record<Surface, string> = {
  cream: "bg-cream text-ink",
  sand: "bg-sand text-ink",
  mist: "bg-mist text-ink",
  navy: "bg-navy-deep text-white",
};

export function Section({
  children,
  className,
  innerClassName,
  surface = "cream",
  id,
  wide = false,
  compact = false,
}: {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  surface?: Surface;
  id?: string;
  wide?: boolean;
  compact?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn(
        surfaceClasses[surface],
        compact ? "py-14 sm:py-20" : "py-20 sm:py-28 lg:py-32",
        className,
      )}
    >
      <Container wide={wide} className={innerClassName}>
        {children}
      </Container>
    </section>
  );
}
