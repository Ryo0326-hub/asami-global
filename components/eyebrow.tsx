import { cn } from "@/lib/cn";

export function Eyebrow({
  children,
  tone = "vermilion",
  light = false,
  className,
}: {
  children: React.ReactNode;
  tone?: "vermilion" | "brass";
  light?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "eyebrow",
        tone === "brass" && "eyebrow--brass",
        light && "eyebrow--light",
        className,
      )}
    >
      {children}
    </span>
  );
}
