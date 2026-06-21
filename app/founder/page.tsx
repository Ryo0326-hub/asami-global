import type { Metadata } from "next";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { PageHero } from "@/components/page-hero";
import { Eyebrow } from "@/components/eyebrow";
import { ButtonLink } from "@/components/button-link";
import { PlaceholderImage } from "@/components/placeholder-image";
import { PullQuote } from "@/components/pull-quote";
import { CtaSection } from "@/components/cta-section";
import { networks } from "@/lib/site";

export const metadata: Metadata = {
  title: "Founder — Jon Omori",
  description:
    "Jon Omori (ジョン大森): USA Gymnastics National Team member, 28-year global investment banker, USOPC Japan Special Advisor, and founder of Asami Global.",
  alternates: { canonical: "/founder" },
};

const timeline = [
  {
    period: "1983–1988",
    title: "USA Gymnastics National Team",
    body: "An 8-year elite career; 1983 National Junior Champion. Trained from age 16 in Tucson, Arizona under coach Yoichi Tomita. Specialty: horizontal bar.",
  },
  {
    period: "1984 & 1988",
    title: "U.S. Olympic Trials",
    body: "Qualified for the 1984 (Los Angeles) and 1988 (Seoul) Olympic Trials, and the 1987 World Championships team in Rotterdam. Career ended by injury before Seoul.",
  },
  {
    period: "1990",
    title: "UC Berkeley — BA, Economics",
    body: "Completed his degree and served as assistant gymnastics coach (1988–1990) after returning from full-time Olympic training.",
  },
  {
    period: "1990–2018",
    title: "28 years in global investment banking",
    body: "International interest rates & credit trader, then international equities sales trader, across New York and Tokyo.",
  },
  {
    period: "2011",
    title: "Tohoku earthquake recovery",
    body: "Experienced the Great East Japan Earthquake while at a Tokyo securities firm and volunteered in Tohoku disaster recovery support.",
  },
  {
    period: "2016",
    title: "Barclays → Citigroup Securities Japan",
    body: "After a senior Japan equity-execution role at Barclays, appointed Head of Equity Execution Services at Citigroup — reported by Bloomberg Japan.",
  },
  {
    period: "2018",
    title: "Founded Asami Global Co., Ltd.",
    body: "Resigned Citigroup in January 2018 and founded Asami Global in Tokyo, named after his younger daughter, Asami.",
  },
  {
    period: "2018–2022",
    title: "USOPC Japan Special Advisor",
    body: "Served roughly four years as the USOPC's Japan Representative / Tokyo Special Advisor, coordinating national governing bodies and Japanese municipalities.",
  },
  {
    period: "2021",
    title: "Host Towns & the Makinohara camp",
    body: "Personally secured and managed 14 of 24 Team USA Host Towns nationwide, and organized Team USA's pre-Olympic surf camp at Makinohara.",
  },
  {
    period: "2022–present",
    title: "Makinohara legacy operations",
    body: "Established a coastal office on Shizunami Beach, coaches the local high-school surf club, and runs ongoing legacy programming toward LA 2028.",
  },
];

export default function FounderPage() {
  return (
    <>
      <PageHero
        eyebrow="The founder"
        title="Jon Omori"
        intro="Third-generation Japanese American (Sansei), born 1964 in Los Angeles. Olympic-level gymnast, 28-year Wall Street banker, and the USOPC's on-the-ground bridge to Japan — now the architect of Asami Global."
      >
        <ButtonLink href="/credentials" variant="navy">
          See the credentials
        </ButtonLink>
      </PageHero>

      {/* Portrait + summary */}
      <Section surface="cream">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
          <div className="mx-auto w-full max-w-sm lg:mx-0">
            <div className="aspect-[4/5]">
              <PlaceholderImage
                label="Jon Omori — official headshot, Team USA jacket"
                shape="card"
                tone="navy"
              />
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <Eyebrow tone="brass">代表取締役社長 · President & Representative Director</Eyebrow>
            <h2 className="font-display text-3xl font-medium tracking-tightest text-ink sm:text-4xl">
              One rare arc: the Olympic floor, the trading floor, and the
              diplomatic table.
            </h2>
            <p className="prose-measure text-lg leading-relaxed text-charcoal">
              Few people have competed at the highest level of Olympic sport,
              led equity execution at a global bank, and then served as a
              national Olympic committee&apos;s representative abroad. That
              combination — athlete, operator, diplomat — is the foundation of
              how Asami Global builds programs that governments trust.
            </p>
            <PullQuote cite="Jon Omori — Tokyo American Club, InTouch Magazine">
              &ldquo;You do miss the limelight. On the other hand, the internal
              confidence and motivation never leaves you.&rdquo;
            </PullQuote>
          </div>
        </div>
      </Section>

      {/* Timeline */}
      <Section surface="sand">
        <SectionHeading
          eyebrow="The arc"
          title="From Tucson to the trans-Pacific corridor."
          className="max-w-3xl"
        />
        <ol className="mt-14 flex flex-col">
          {timeline.map((item) => (
            <li
              key={item.title}
              className="grid gap-2 border-t border-ink/10 py-7 sm:grid-cols-[160px_1fr] sm:gap-8"
            >
              <span className="tnum font-display text-lg font-medium text-navy">
                {item.period}
              </span>
              <div>
                <h3 className="font-display text-xl font-medium tracking-tightest text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-stone">
                  {item.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* Beyond the résumé */}
      <Section surface="cream" compact>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            eyebrow="Beyond the résumé"
            title="Civic roles & community."
            intro="Jon is also a certified yoga instructor for athletes and an active member of the international community in Japan."
          />
          <ul className="grid gap-4 sm:grid-cols-2">
            {networks.map((network) => (
              <li
                key={network.name}
                className="rounded-md border border-ink/10 bg-white p-5"
              >
                <p className="font-display text-lg font-medium tracking-tightest text-ink">
                  {network.name}
                </p>
                <p className="mt-1 text-sm text-stone">{network.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CtaSection
        eyebrow="Work with the founder"
        title="Bring this experience to your program."
        body="Asami Global pairs athletic credibility, financial discipline, and Olympic-administration experience to build partnerships that last."
      />
    </>
  );
}
