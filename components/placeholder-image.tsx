import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/cn";

type Shape = "stadium" | "card" | "circle" | "square";
type Tone = "navy" | "cream" | "sand" | "sencha";

const shapeClasses: Record<Shape, string> = {
  stadium: "rounded-xl",
  card: "rounded-lg",
  circle: "rounded-full aspect-square",
  square: "rounded-sm aspect-square",
};

const toneClasses: Record<Tone, string> = {
  navy: "bg-navy-deep text-white/70 border-white/15",
  cream: "bg-sand text-stone border-ink/10",
  sand: "bg-mist text-stone border-ink/10",
  sencha: "bg-sencha/12 text-sencha border-sencha/25",
};

export function PlaceholderImage({
  label,
  shape = "card",
  tone = "navy",
  className,
}: {
  label: string;
  shape?: Shape;
  tone?: Tone;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${label}`}
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden border border-dashed",
        shapeClasses[shape],
        toneClasses[tone],
        className,
      )}
    >
      <div className="flex flex-col items-center gap-2 px-6 text-center">
        <ImageIcon className="h-6 w-6 opacity-60" aria-hidden="true" />
        <span className="font-sans text-xs font-medium uppercase tracking-eyebrow opacity-80">
          {label}
        </span>
      </div>
    </div>
  );
}
