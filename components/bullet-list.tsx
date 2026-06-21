import { cn } from "@/lib/cn";

type Dot = "navy" | "vermilion" | "sencha";

const dotClasses: Record<Dot, string> = {
  navy: "bg-navy-soft",
  vermilion: "bg-vermilion",
  sencha: "bg-sencha",
};

export function BulletList({
  items,
  dot = "navy",
  light = false,
  className,
}: {
  items: string[];
  dot?: Dot;
  light?: boolean;
  className?: string;
}) {
  return (
    <ul className={cn("flex flex-col gap-3", className)}>
      {items.map((item) => (
        <li
          key={item}
          className={cn(
            "flex items-start gap-3 text-[15px] leading-relaxed",
            light ? "text-white/80" : "text-charcoal",
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "mt-2 h-1.5 w-1.5 flex-none rounded-full",
              dotClasses[dot],
            )}
          />
          {item}
        </li>
      ))}
    </ul>
  );
}
