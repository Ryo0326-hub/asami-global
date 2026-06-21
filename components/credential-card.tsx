import { cn } from "@/lib/cn";
import { Eyebrow } from "@/components/eyebrow";
import type { Credential } from "@/lib/site";

export function CredentialCard({
  credential,
  className,
}: {
  credential: Credential;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "relative flex h-full flex-col gap-3 overflow-hidden rounded-sm border border-ink/10 bg-white p-7 shadow-none transition-shadow duration-200 hover:shadow-lift",
        className,
      )}
    >
      {credential.legacy && (
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] bg-brass"
        />
      )}
      <Eyebrow tone={credential.legacy ? "brass" : "vermilion"}>
        {credential.issuer} · {credential.year}
      </Eyebrow>
      <h3 className="font-display text-xl font-medium leading-snug tracking-tightest text-ink">
        {credential.title}
      </h3>
      <p className="text-[15px] leading-relaxed text-stone">
        {credential.description}
      </p>
      {credential.source && (
        <p className="mt-auto pt-3 text-xs uppercase tracking-eyebrow text-stone/80">
          {credential.source}
        </p>
      )}
    </article>
  );
}
