import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/container";
import { Section } from "@/components/section";
import { Eyebrow } from "@/components/eyebrow";
import { SectionHeading } from "@/components/section-heading";
import { ButtonLink } from "@/components/button-link";
import { StatBlock } from "@/components/stat-block";
import { PillarCard } from "@/components/pillar-card";
import { CredentialCard } from "@/components/credential-card";
import { AthleteCard } from "@/components/athlete-card";
import { CorridorMap } from "@/components/corridor-map";
import { PlaceholderImage } from "@/components/placeholder-image";
import { PullQuote } from "@/components/pull-quote";
import { BulletList } from "@/components/bullet-list";
import { CtaSection } from "@/components/cta-section";
import { athletes, credentials, pillars, stats } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const previewCredentials = credentials.filter((c) => c.legacy).slice(0, 3);

  return (
    <>
      {/* 1. Hero */}
      <section className="bg-cream pt-36 sm:pt-44">
        <Container>
          <div className="flex max-w-4xl flex-col gap-6">
            <Eyebrow>Olympic Legacy in Action</Eyebrow>
            <h1 className="font-display text-5xl font-medium leading-[1.04] tracking-tightest text-ink sm:text-6xl lg:text-7xl">
              Trans-Pacific diplomacy,{" "}
              <span className="italic text-navy">built to last.</span>
            </h1>
            <p className="prose-measure text-lg leading-relaxed text-stone sm:text-xl">
              Asami Global converts real Olympic, sporting, and cultural
              exchange between Japan and the United States into scalable,
              government-aligned systems — across sports, culture, education,
              and commerce.
            </p>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/platform" variant="primary" size="lg">
                Explore the platform
              </ButtonLink>
              <ButtonLink
                href="/contact"
                variant="navy"
                size="lg"
                icon={false}
              >
                Partner with us
              </ButtonLink>
            </div>
          </div>
        </Container>

        <Container className="mt-14 sm:mt-20">
          <div className="relative">
            <div className="aspect-[16/10] w-full sm:aspect-[16/7]">
              <PlaceholderImage
                label="Hero film — Shizunami Beach, Team USA surf camp, golden hour"
                shape="stadium"
                tone="navy"
              />
            </div>
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center gap-x-8 gap-y-3 rounded-lg bg-white/90 px-6 py-4 backdrop-blur sm:bottom-6 sm:left-6 sm:right-auto sm:gap-x-10">
              <StatBlock value="14 / 24" label="Team USA Host Towns" />
              <span className="hidden h-10 w-px bg-ink/10 sm:block" />
              <StatBlock value="LA 2028" label="Corridor destination" tone="navy" />
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Trust / stat bar */}
      <Section surface="sand" compact>
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-3 border-b border-ink/10 pb-8">
            <Eyebrow>Recognized where it counts</Eyebrow>
            <p className="max-w-3xl font-display text-xl font-medium tracking-tightest text-ink sm:text-2xl">
              Documented by the U.S. Olympic &amp; Paralympic Committee, the
              Government of Japan, and national media on both sides of the
              Pacific.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((stat) => (
              <StatBlock key={stat.label} value={stat.value} label={stat.label} />
            ))}
          </div>
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-semibold text-stone">
            {[
              "USOPC",
              "U.S.-Japan Council",
              "USA Surfing",
              "Makinohara City",
              "Shizuoka Prefecture",
            ].map((name) => (
              <li
                key={name}
                className="rounded-pill border border-ink/10 bg-white px-4 py-1.5"
              >
                {name}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 3. Mission statement */}
      <Section surface="cream">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <SectionHeading
            eyebrow="The mandate"
            title="A platform that turns goodwill into durable, government-aligned systems."
          />
          <div className="flex flex-col gap-6">
            <p className="text-lg leading-relaxed text-charcoal">
              Asami Global is the architect of a Trans-Pacific Diplomacy &amp;
              Commercialization Platform. Its mandate is to convert real-world
              exchange activities — Olympic camps, athlete visits, cultural
              programs — into scalable, repeatable international systems that
              qualify for public-sector support and generate revenue.
            </p>
            <p className="text-lg leading-relaxed text-charcoal">
              Four diplomacy pillars operate as one. Sport is the visibility
              engine; culture, education, and commerce convert that visibility
              into lasting institutional and economic value.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2 font-display text-lg italic text-navy">
              {["Sport", "Culture", "Education", "Commerce"].map(
                (step, index) => (
                  <span key={step} className="inline-flex items-center gap-3">
                    {step}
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
          </div>
        </div>
      </Section>

      {/* 4. Four-pillar framework */}
      <Section surface="sand">
        <SectionHeading
          eyebrow="Four-Pillar Diplomacy"
          title="One integrated framework, activated by sport."
          intro="No pillar operates in isolation. The activation sequence runs Sport → Culture → Education → Commerce."
          className="max-w-3xl"
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar) => (
            <PillarCard key={pillar.id} pillar={pillar} />
          ))}
        </div>
      </Section>

      {/* 5. Flagship Surf Exchange */}
      <Section surface="cream">
        <div className="flex flex-col gap-4">
          <Eyebrow>Flagship initiative</Eyebrow>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-2xl font-display text-3xl font-medium tracking-tightest text-ink sm:text-4xl">
              The Hawaii–Japan Surf Exchange System
            </h2>
            <p className="max-w-md text-stone">
              Elite athletes as cultural ambassadors across the Makinohara ⇄
              Hawaii ⇄ San Clemente corridor — the proven, athlete-led entry
              point into every other pillar.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-3">
          {athletes.map((athlete) => (
            <AthleteCard key={athlete.name} athlete={athlete} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <ButtonLink href="/surf-exchange" variant="outline">
            See the full initiative
          </ButtonLink>
        </div>
      </Section>

      {/* 6. Founder credibility */}
      <Section surface="navy">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
          <div className="mx-auto w-full max-w-sm lg:mx-0">
            <div className="aspect-[4/5]">
              <PlaceholderImage
                label="Jon Omori portrait — Team USA jacket, Shizunami Beach"
                shape="card"
                tone="navy"
                className="border-white/20"
              />
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <Eyebrow light tone="brass">
              The founder
            </Eyebrow>
            <h2 className="font-display text-3xl font-medium tracking-tightest text-white sm:text-4xl">
              Jon Omori — from the Olympic floor to the diplomatic table.
            </h2>
            <p className="prose-measure text-lg leading-relaxed text-white/75">
              An 8-year USA Gymnastics National Team member (1984 &amp; 1988
              Olympic Trials), then 28 years in global investment banking at
              Barclays and Citigroup, then the USOPC&apos;s Japan Special
              Advisor for Tokyo 2020 — Jon Omori founded Asami Global in 2018
              and now bases its legacy operations on the coast at Makinohara.
            </p>
            <PullQuote
              tone="light"
              cite="On Jon&rsquo;s approach — Asahi Shimbun, April 2022"
            >
              &ldquo;Because he has experienced setbacks, he believes the best
              support produces the best performance.&rdquo;
            </PullQuote>
            <div>
              <ButtonLink
                href="/founder"
                variant="outline"
                className="border-white/40 text-white hover:bg-white hover:text-navy-deep"
              >
                Read the full story
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      {/* 7. Credentials / press dossier preview */}
      <Section surface="cream">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Credentials & press"
            title="Proof, on the record."
            intro="Primary-source documents and named coverage that underpin every partnership proposal."
            eyebrowTone="brass"
            className="max-w-2xl"
          />
          <Link
            href="/credentials"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-navy-soft"
          >
            View all credentials
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {previewCredentials.map((credential) => (
            <CredentialCard key={credential.title} credential={credential} />
          ))}
        </div>
      </Section>

      {/* 8. Trans-Pacific corridor */}
      <Section surface="sand">
        <SectionHeading
          eyebrow="The corridor"
          title="Japan ↔ Hawaii ↔ California, pointed at LA 2028."
          intro="One geographic axis anchors every program — a repeatable route for athletes, students, culture, and commerce."
          align="center"
          className="mx-auto max-w-3xl"
        />
        <div className="mt-16">
          <CorridorMap />
        </div>
      </Section>

      {/* 9. Cultural commerce teaser — Makinohara green tea */}
      <Section surface="cream">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="order-2 lg:order-1">
            <div className="aspect-[5/4]">
              <PlaceholderImage
                label="Makinohara green tea fields above the coast"
                shape="card"
                tone="sencha"
              />
            </div>
          </div>
          <div className="order-1 flex flex-col gap-6 lg:order-2">
            <Eyebrow tone="brass">Cultural commerce</Eyebrow>
            <h2 className="font-display text-3xl font-medium tracking-tightest text-ink sm:text-4xl">
              Makinohara green tea, carried along the corridor.
            </h2>
            <p className="prose-measure text-lg leading-relaxed text-charcoal">
              The flagship export embedded across every exchange — pairing
              athlete-led visibility and cultural programming with a tangible,
              revenue-generating product and tourism activation for the region.
            </p>
            <BulletList
              dot="sencha"
              items={[
                "Flagship export product embedded in programs",
                "Sport- and culture-led regional tourism",
                "Government-aligned, revenue-generating systems",
              ]}
            />
            <div>
              <ButtonLink href="/four-pillars#commerce" variant="outline">
                Explore cultural commerce
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      {/* 10. Final CTA */}
      <CtaSection />
    </>
  );
}
