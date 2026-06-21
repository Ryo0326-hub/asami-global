import { Section } from "@/components/section";
import { Eyebrow } from "@/components/eyebrow";
import { ButtonLink } from "@/components/button-link";

export function CtaSection({
  eyebrow = "Partner with Asami Global",
  title = "Let's build the next Olympic legacy together.",
  titleJa = "次のレガシーを、ともに。",
  body = "We partner with municipal and national governments, Olympic bodies, sponsors, and foundations across the trans-Pacific corridor — from first conversation to a funded, repeatable program.",
  primaryLabel = "Start a partnership",
  primaryHref = "/contact",
  secondaryLabel = "Explore the platform",
  secondaryHref = "/platform",
}: {
  eyebrow?: string;
  title?: string;
  titleJa?: string;
  body?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <Section surface="navy">
      <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <Eyebrow light>{eyebrow}</Eyebrow>
          <h2 className="mt-4 font-display text-3xl font-medium tracking-tightest text-white sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          {titleJa && (
            <p
              lang="ja"
              className="mt-2 font-display text-lg text-white/55"
            >
              {titleJa}
            </p>
          )}
          <p className="prose-measure mt-5 text-lg leading-relaxed text-white/75">
            {body}
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={primaryHref} variant="accent" size="lg">
            {primaryLabel}
          </ButtonLink>
          <ButtonLink
            href={secondaryHref}
            variant="outline"
            size="lg"
            icon={false}
            className="border-white/40 text-white hover:bg-white hover:text-navy-deep"
          >
            {secondaryLabel}
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
