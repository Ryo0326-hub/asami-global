import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { PageHero } from "@/components/page-hero";
import { Eyebrow } from "@/components/eyebrow";
import { ButtonLink } from "@/components/button-link";
import { StatBlock } from "@/components/stat-block";
import { PlaceholderImage } from "@/components/placeholder-image";
import { CtaSection } from "@/components/cta-section";
import { stats } from "@/lib/site";

export const metadata: Metadata = {
  title: "Platform",
  description:
    "Asami Global is a Trans-Pacific Diplomacy & Commercialization Platform that converts real-world exchange into scalable, government-aligned, revenue-generating international systems.",
  alternates: { canonical: "/platform" },
};

const stages = [
  {
    step: "01",
    title: "Real-world exchange",
    body: "Olympic camps, athlete visits, host-town hospitality, and cultural programs create authentic, documented goodwill between communities.",
  },
  {
    step: "02",
    title: "Systematization",
    body: "We codify what worked into repeatable program structures — roles, partners, logistics, and media — so it can run again, at scale.",
  },
  {
    step: "03",
    title: "Government alignment",
    body: "Each system is designed to qualify for and justify public-sector support in both Japan and the United States.",
  },
  {
    step: "04",
    title: "Revenue activation",
    body: "Tourism, export products such as Makinohara green tea, and sponsorship convert visibility into durable, shared economic value.",
  },
];

const capabilities = [
  {
    title: "Government & municipal coordination",
    body: "Operational bridge between national governing bodies and Japanese municipalities — the role behind 14 of 24 Team USA Host Towns.",
  },
  {
    title: "Athlete-led program design",
    body: "Elite athletes deployed as ambassadors, mentors, and media-facing representatives across the trans-Pacific corridor.",
  },
  {
    title: "Bilateral media strategy",
    body: "Programs engineered to generate coverage in Japanese regional and national outlets and U.S. / Hawaii markets.",
  },
  {
    title: "Cultural commerce activation",
    body: "Export and tourism systems embedded into every program, anchored by regional products and identity.",
  },
];

export default function PlatformPage() {
  return (
    <>
      <PageHero
        eyebrow="The platform"
        title="A Trans-Pacific Diplomacy & Commercialization Platform."
        intro="Asami Global converts real exchange activities into scalable, government-aligned, revenue-generating international systems — turning one successful program into a repeatable institutional asset."
      >
        <ButtonLink href="/contact" variant="navy">
          Discuss a program
        </ButtonLink>
        <ButtonLink href="/four-pillars" variant="outline" icon={false}>
          See the four pillars
        </ButtonLink>
      </PageHero>

      {/* The operating model */}
      <Section surface="cream">
        <SectionHeading
          eyebrow="The operating model"
          title="From a single exchange to a repeatable system."
          intro="Four stages move goodwill into governed, revenue-generating infrastructure."
          className="max-w-3xl"
        />
        <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stages.map((stage) => (
            <li
              key={stage.step}
              className="flex flex-col gap-4 rounded-lg border border-ink/10 bg-white p-7"
            >
              <span className="tnum font-display text-3xl font-medium text-navy">
                {stage.step}
              </span>
              <h3 className="font-display text-xl font-medium tracking-tightest text-ink">
                {stage.title}
              </h3>
              <p className="text-[15px] leading-relaxed text-stone">
                {stage.body}
              </p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap items-center gap-3 font-display text-lg italic text-navy">
          {["Exchange", "System", "Government", "Revenue"].map(
            (label, index) => (
              <span key={label} className="inline-flex items-center gap-3">
                {label}
                {index < 3 && (
                  <ArrowRight
                    className="h-4 w-4 text-vermilion"
                    aria-hidden="true"
                  />
                )}
              </span>
            ),
          )}
        </div>
      </Section>

      {/* What the platform does */}
      <Section surface="sand">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            eyebrow="Capabilities"
            title="What the platform does."
          />
          <div className="grid gap-px overflow-hidden rounded-lg border border-ink/10 bg-ink/10 sm:grid-cols-2">
            {capabilities.map((capability) => (
              <div key={capability.title} className="bg-sand p-7">
                <h3 className="font-display text-lg font-medium tracking-tightest text-ink">
                  {capability.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-stone">
                  {capability.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Proof / scale band */}
      <Section surface="navy">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
          <div className="flex flex-col gap-6">
            <Eyebrow light tone="brass">
              Proven at national scale
            </Eyebrow>
            <h2 className="font-display text-3xl font-medium tracking-tightest text-white sm:text-4xl">
              Not a concept — an operating record.
            </h2>
            <p className="prose-measure text-lg leading-relaxed text-white/75">
              The platform is built on a documented track record: managing more
              than half of Team USA&apos;s Host Town network across Japan, and
              delivering Team USA&apos;s pre-Olympic surf camp at Makinohara.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-2">
              {stats.map((stat) => (
                <StatBlock
                  key={stat.label}
                  value={stat.value}
                  label={stat.label}
                  tone="light"
                />
              ))}
            </div>
          </div>
          <div className="aspect-[4/3]">
            <PlaceholderImage
              label="Host Town coverage map — 15 prefectures, Hokkaido to Miyazaki"
              shape="card"
              tone="navy"
              className="border-white/20"
            />
          </div>
        </div>
      </Section>

      <CtaSection
        eyebrow="Build on the platform"
        title="Turn your exchange into a system."
        body="Whether you are a municipality, an Olympic body, a sponsor, or a foundation, we structure programs to be repeatable, fundable, and revenue-generating."
      />
    </>
  );
}
