import { cn } from "@/lib/cn";
import { Eyebrow } from "@/components/eyebrow";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  as: As = "h2",
  light = false,
  eyebrowTone = "vermilion",
  className,
  titleClassName,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  light?: boolean;
  eyebrowTone?: "vermilion" | "brass";
  className?: string;
  titleClassName?: string;
}) {
  const titleSize =
    As === "h1"
      ? "text-4xl sm:text-5xl lg:text-6xl"
      : "text-3xl sm:text-4xl";

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow && (
        <Eyebrow tone={eyebrowTone} light={light}>
          {eyebrow}
        </Eyebrow>
      )}
      <As
        className={cn(
          "font-display font-medium tracking-tightest",
          titleSize,
          light ? "text-white" : "text-ink",
          titleClassName,
        )}
      >
        {title}
      </As>
      {intro && (
        <p
          className={cn(
            "prose-measure text-lg leading-relaxed",
            align === "center" && "mx-auto",
            light ? "text-white/75" : "text-stone",
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
