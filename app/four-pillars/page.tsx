import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { PageHero } from "@/components/page-hero";
import { Eyebrow } from "@/components/eyebrow";
import { ButtonLink } from "@/components/button-link";
import { PlaceholderImage } from "@/components/placeholder-image";
import { BulletList } from "@/components/bullet-list";
import { CtaSection } from "@/components/cta-section";
import { cn } from "@/lib/cn";
import { pillars } from "@/lib/site";

export const metadata: Metadata = {
  title: "Four Pillars",
  description:
    "Sports, Cultural, Education, and Cultural Commerce diplomacy operate as one integrated framework — activated by sport in the sequence Sport → Culture → Education → Commerce.",
  alternates: { canonical: "/four-pillars" },
};

const sequence = ["Sport", "Culture", "Education", "Commerce"];

export default function FourPillarsPage() {
  const sports = pillars.find((p) => p.id === "sports")!;
  const supporting = pillars.filter((p) => p.id !== "sports");

  return (
    <>
      <PageHero
        eyebrow="Four-Pillar Diplomacy"
        title="One framework. Four pillars. Activated by sport."
        intro="Sports diplomacy is the primary visibility engine that drives public engagement and government funding — then activates culture, education, and commerce in sequence."
      />

      {/* Activation sequence */}
      <Section surface="cream" compact>
        <div className="flex flex-col gap-8 rounded-lg border border-ink/10 bg-sand p-8 sm:p-10">
          <Eyebrow>The activation sequence</Eyebrow>
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-2">
            {sequence.map((step, index) => (
              <div
                key={step}
                className="flex items-center gap-3 sm:gap-2"
              >
                <span
                  className={cn(
                    "rounded-pill px-5 py-2 font-display text-lg font-medium tracking-tightest",
                    index === 0
                      ? "bg-vermilion text-white"
                      : "bg-white text-ink",
                  )}
                >
                  {step}
                </span>
                {index < sequence.length - 1 && (
                  <ArrowRight
                    className="h-5 w-5 text-vermilion"
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </div>
          <p className="prose-measure text-charcoal">
            No pillar operates in isolation. Every sports initiative is required
            to connect to cultural diplomacy, feed education programs, and
            support commercial outcomes.
          </p>
        </div>
      </Section>

      {/* Pillar A — Sports (primary, feature) */}
      <Section surface="sand" id={sports.id}>
        <span
          aria-hidden="true"
          className="mb-8 block h-[3px] w-16 bg-vermilion"
        />
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
          <div className="flex flex-col gap-6">
            <Eyebrow>Pillar A · {sports.role}</Eyebrow>
            <h2 className="font-display text-4xl font-medium tracking-tightest text-ink sm:text-5xl">
              {sports.name}
            </h2>
            <p className="prose-measure text-lg leading-relaxed text-charcoal">
              {sports.summary} It is the public-facing front door of the entire
              platform — the flagship Hawaii–Japan Surf Exchange System turns
              elite athletes into ambassadors, mentors, and media-facing
              representatives of bilateral exchange.
            </p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {[
                ...sports.points,
                "School & community engagement",
                "Leadership & mentorship clinics",
                "Olympic Legacy media narrative",
              ].map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 rounded-md border border-ink/10 bg-white p-4 text-sm text-charcoal"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-vermilion"
                  />
                  {point}
                </li>
              ))}
            </ul>
            <div>
              <ButtonLink href="/surf-exchange" variant="primary">
                See the flagship initiative
              </ButtonLink>
            </div>
          </div>
          <div className="aspect-[4/5]">
            <PlaceholderImage
              label="Team USA surfers training at Shizunami Surf Stadium"
              shape="card"
              tone="navy"
            />
          </div>
        </div>
      </Section>

      {/* Supporting pillars B, C, D */}
      <Section surface="cream">
        <SectionHeading
          eyebrow="Activated in sequence"
          title="Culture, education, and commerce."
          intro="Sport opens the door; these three pillars convert visibility into lasting institutional and economic value."
          className="max-w-3xl"
        />
        <div className="mt-14 flex flex-col gap-6">
          {supporting.map((pillar) => (
            <article
              key={pillar.id}
              id={pillar.id}
              className="grid scroll-mt-28 gap-8 rounded-lg border border-ink/10 bg-white p-8 lg:grid-cols-[auto_1fr_1fr] lg:items-start lg:gap-12 lg:p-10"
            >
              <span
                aria-hidden="true"
                className="font-display text-5xl font-medium text-whisper"
              >
                {pillar.letter}
              </span>
              <div className="flex flex-col gap-4">
                <Eyebrow tone="brass">{pillar.role}</Eyebrow>
                <h3 className="font-display text-2xl font-medium tracking-tightest text-ink sm:text-3xl">
                  {pillar.name}
                </h3>
                <p className="text-[15px] leading-relaxed text-stone">
                  {pillar.summary}
                </p>
              </div>
              <BulletList
                dot="navy"
                items={pillar.points}
                className="lg:border-l lg:border-ink/10 lg:pl-12"
              />
            </article>
          ))}
        </div>
      </Section>

      {/* Integration directive */}
      <Section surface="navy" compact>
        <div className="flex flex-col gap-6 text-center">
          <Eyebrow light className="mx-auto">
            Integration directive
          </Eyebrow>
          <p className="mx-auto max-w-3xl font-display text-2xl font-medium leading-snug tracking-tightest text-white sm:text-3xl">
            Sport → Culture → Education → Commerce. Every program must connect
            all four — that is what makes it fundable, repeatable, and lasting.
          </p>
        </div>
      </Section>

      <CtaSection
        eyebrow="Design a pillar program"
        title="Which pillar do you want to activate?"
        body="We scope programs that start with sport and connect through to culture, education, and commerce — structured for government partnership from day one."
      />
    </>
  );
}
