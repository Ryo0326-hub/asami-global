import { Quote } from "lucide-react";
import { cn } from "@/lib/cn";

export function PullQuote({
  children,
  cite,
  tone = "dark",
  className,
}: {
  children: React.ReactNode;
  cite?: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  const light = tone === "light";
  return (
    <figure className={cn("border-l-2 border-vermilion pl-5", className)}>
      <Quote className="mb-2 h-6 w-6 text-vermilion" aria-hidden="true" />
      <blockquote
        className={cn(
          "font-display text-xl italic leading-relaxed",
          light ? "text-white" : "text-ink",
        )}
      >
        {children}
      </blockquote>
      {cite && (
        <figcaption
          className={cn("mt-3 text-sm", light ? "text-white/55" : "text-stone")}
        >
          {cite}
        </figcaption>
      )}
    </figure>
  );
}
