import { ArrowRight, MapPin } from "lucide-react";
import { cn } from "@/lib/cn";
import { PlaceholderImage } from "@/components/placeholder-image";
import type { Athlete } from "@/lib/site";

export function AthleteCard({
  athlete,
  className,
}: {
  athlete: Athlete;
  className?: string;
}) {
  return (
    <article className={cn("flex flex-col items-center text-center", className)}>
      <div className="relative w-full max-w-[260px]">
        <PlaceholderImage
          label={`${athlete.name} portrait`}
          shape="circle"
          tone="navy"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3 flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink shadow-lift"
        >
          <ArrowRight className="h-5 w-5" />
        </span>
      </div>
      <h3 className="mt-6 font-display text-2xl font-medium tracking-tightest text-ink">
        {athlete.name}
      </h3>
      <p className="mt-1 text-sm font-semibold text-vermilion">{athlete.role}</p>
      <p className="mt-1 inline-flex items-center gap-1 text-xs uppercase tracking-eyebrow text-stone">
        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
        {athlete.location}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-stone">{athlete.bio}</p>
    </article>
  );
}
