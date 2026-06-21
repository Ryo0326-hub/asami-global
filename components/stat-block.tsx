import { cn } from "@/lib/cn";

export function StatBlock({
  value,
  label,
  tone = "ink",
  align = "left",
  className,
}: {
  value: string;
  label: string;
  tone?: "ink" | "navy" | "light";
  align?: "left" | "center";
  className?: string;
}) {
  const valueColor =
    tone === "navy" ? "text-navy" : tone === "light" ? "text-white" : "text-ink";
  const labelColor = tone === "light" ? "text-white/65" : "text-stone";

  return (
    <div
      className={cn(
        "flex flex-col gap-2",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <span
        className={cn(
          "tnum font-display text-4xl font-medium leading-none tracking-tightest sm:text-5xl",
          valueColor,
        )}
      >
        {value}
      </span>
      <span className={cn("text-sm leading-snug", labelColor)}>{label}</span>
    </div>
  );
}
