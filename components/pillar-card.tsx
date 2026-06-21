import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { Eyebrow } from "@/components/eyebrow";
import type { Pillar } from "@/lib/site";

export function PillarCard({
  pillar,
  href = "/four-pillars",
  className,
}: {
  pillar: Pillar;
  href?: string;
  className?: string;
}) {
  return (
    <Link
      href={`${href}#${pillar.id}`}
      className={cn(
        "group relative flex h-full flex-col gap-5 overflow-hidden rounded-lg border border-ink/10 bg-white p-8 transition-colors duration-200 hover:border-ink/20 hover:bg-sand focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-navy-soft",
        className,
      )}
    >
      {pillar.primary && (
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[3px] bg-vermilion"
        />
      )}
      <div className="flex items-center justify-between">
        <Eyebrow tone={pillar.primary ? "vermilion" : "brass"}>
          {pillar.role}
        </Eyebrow>
        <span
          aria-hidden="true"
          className="font-display text-2xl font-medium text-whisper"
        >
          {pillar.letter}
        </span>
      </div>
      <h3 className="font-display text-2xl font-medium tracking-tightest text-ink">
        {pillar.name}
      </h3>
      <p className="text-[15px] leading-relaxed text-stone">{pillar.summary}</p>
      <ul className="mt-auto flex flex-col gap-2 border-t border-ink/10 pt-5">
        {pillar.points.map((point) => (
          <li
            key={point}
            className="flex items-start gap-2 text-sm text-charcoal"
          >
            <span
              aria-hidden="true"
              className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-navy-soft"
            />
            {point}
          </li>
        ))}
      </ul>
      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy">
        Explore pillar
        <ArrowRight
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}
