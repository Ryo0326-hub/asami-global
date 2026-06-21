import type { Metadata } from "next";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { PageHero } from "@/components/page-hero";
import { Eyebrow } from "@/components/eyebrow";
import { ButtonLink } from "@/components/button-link";
import { AthleteCard } from "@/components/athlete-card";
import { CorridorMap } from "@/components/corridor-map";
import { PlaceholderImage } from "@/components/placeholder-image";
import { BulletList } from "@/components/bullet-list";
import { CtaSection } from "@/components/cta-section";
import { athletes } from "@/lib/site";

export const metadata: Metadata = {
  title: "Surf Exchange",
  description:
    "The Hawaii–Japan Surf Exchange System — athlete-led diplomacy across Makinohara, Hawaii, and San Clemente, building youth pipelines and cultural programming toward LA 2028.",
  alternates: { canonical: "/surf-exchange" },
};

const hubs = [
  {
    name: "Makinohara · Shizunami",
    region: "Shizuoka, Japan",
    body: "Team USA Host Town for Tokyo 2020 and home of Shizunami Surf Stadium (PerfectSwell) plus ocean sessions at Shizunami Beach. Asami Global's coastal base.",
  },
  {
    name: "Hawaii",
    region: "United States",
    body: "Anchored by Carissa Moore and the Moore Aloha Foundation — the cultural and athletic heart of the exchange, hosting Makinohara youth delegations.",
  },
  {
    name: "San Clemente",
    region: "California, United States",
    body: "One of the world's premier high-performance surf ecosystems — a source of elite athletes, coaching methodology, and cultural export.",
  },
];

const operations = [
  {
    title: "Athlete-led diplomacy",
    body: "Elite surfers deployed as cultural ambassadors, youth mentors, and media-facing representatives of bilateral exchange.",
  },
  {
    title: "Institutional integration",
    body: "Built on Shizuoka Prefecture and Makinohara municipal frameworks, with Hawaii and California coastal-city partners.",
  },
  {
    title: "Youth development pipeline",
    body: "Japan → Hawaii / San Clemente immersion, and USA → Japan coaching clinics, building next-generation athlete and leadership pipelines.",
  },
  {
    title: "Media & narrative layer",
    body: "Coverage engineered across Japanese regional and national media and U.S. / Hawaii markets — Olympic Legacy in Action.",
  },
];

export default function SurfExchangePage() {
  return (
    <>
      <PageHero
        eyebrow="Flagship initiative"
        title="The Hawaii–Japan Surf Exchange System."
        intro="The athlete-led front door to the entire platform — a proven Shizuoka–Makinohara–Hawaii model, formalized into a repeatable exchange across the trans-Pacific surf corridor."
      >
        <ButtonLink href="/contact" variant="navy">
          Bring this to your community
        </ButtonLink>
      </PageHero>

      {/* Three hubs */}
      <Section surface="cream">
        <SectionHeading
          eyebrow="Three coastal hubs"
          title="One corridor, three home breaks."
          className="max-w-3xl"
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {hubs.map((hub) => (
            <article
              key={hub.name}
              className="flex flex-col gap-4 rounded-lg border border-ink/10 bg-white p-7"
            >
              <div className="aspect-[4/3]">
                <PlaceholderImage
                  label={`${hub.name} — coastal venue`}
                  shape="card"
                  tone="navy"
                />
              </div>
              <Eyebrow>{hub.region}</Eyebrow>
              <h3 className="font-display text-xl font-medium tracking-tightest text-ink">
                {hub.name}
              </h3>
              <p className="text-[15px] leading-relaxed text-stone">
                {hub.body}
              </p>
            </article>
          ))}
        </div>
      </Section>

      {/* Athletes & ecosystem partners */}
      <Section surface="sand">
        <SectionHeading
          eyebrow="Athletes & ecosystem partners"
          title="Diplomacy carried by the people who surf."
          intro="Documented ecosystem partners who anchor the exchange's visibility and credibility."
          className="max-w-3xl"
        />
        <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-3">
          {athletes.map((athlete) => (
            <AthleteCard key={athlete.name} athlete={athlete} />
          ))}
        </div>
      </Section>

      {/* Operational structure */}
      <Section surface="cream">
        <SectionHeading
          eyebrow="Operational structure"
          title="Four working layers."
          className="max-w-3xl"
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {operations.map((op, index) => (
            <article
              key={op.title}
              className="flex gap-5 rounded-lg border border-ink/10 bg-white p-7"
            >
              <span className="tnum font-display text-3xl font-medium text-navy">
                0{index + 1}
              </span>
              <div>
                <h3 className="font-display text-xl font-medium tracking-tightest text-ink">
                  {op.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-stone">
                  {op.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Cultural programming */}
      <Section surface="navy">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="flex flex-col gap-6">
            <Eyebrow light tone="brass">
              Cultural programming
            </Eyebrow>
            <h2 className="font-display text-3xl font-medium tracking-tightest text-white sm:text-4xl">
              Surf, then sit for tea.
            </h2>
            <p className="prose-measure text-lg leading-relaxed text-white/75">
              Exchange visits pair training with cultural immersion — hula and
              lei-making in Hawaii, tea ceremony and regional identity in
              Shizuoka, beach clean-ups on both shores. Sport opens the door;
              culture makes the bond last.
            </p>
            <BulletList
              dot="vermilion"
              light
              items={[
                "Youth delegations hosted across both shores",
                "Tea ceremony as a cultural bridge asset",
                "Beach stewardship and community engagement",
              ]}
            />
          </div>
          <div className="aspect-[4/3]">
            <PlaceholderImage
              label="Makinohara youth delegation in Hawaii — cultural exchange"
              shape="card"
              tone="navy"
              className="border-white/20"
            />
          </div>
        </div>
      </Section>

      {/* Corridor → LA 2028 */}
      <Section surface="sand">
        <SectionHeading
          eyebrow="Direction of travel"
          title="Every session points toward LA 2028."
          intro="The corridor is built to deliver athletes, students, and stories into the next Olympic cycle on home U.S. soil."
          align="center"
          className="mx-auto max-w-3xl"
        />
        <div className="mt-16">
          <CorridorMap />
        </div>
      </Section>

      <CtaSection
        eyebrow="Host an exchange"
        title="Put your coast on the corridor."
        body="Municipalities, surf federations, schools, and foundations: we design exchanges that travel both ways and build toward LA 2028."
        primaryLabel="Start the conversation"
      />
    </>
  );
}
