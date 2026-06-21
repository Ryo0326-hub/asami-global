import type { Metadata } from "next";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { PageHero } from "@/components/page-hero";
import { Eyebrow } from "@/components/eyebrow";
import { StatBlock } from "@/components/stat-block";
import { CredentialCard } from "@/components/credential-card";
import { PlaceholderImage } from "@/components/placeholder-image";
import { CtaSection } from "@/components/cta-section";
import { credentials, networks, stats } from "@/lib/site";

export const metadata: Metadata = {
  title: "Credentials",
  description:
    "Primary-source recognitions and named media coverage: USOPC, Team USA, the Government of Japan Host Town map, USA Surfing, Bloomberg, Asahi, Shizuoka, and Yomiuri.",
  alternates: { canonical: "/credentials" },
};

export default function CredentialsPage() {
  const primary = credentials.filter((c) => c.legacy);
  const record = credentials.filter((c) => !c.legacy);

  return (
    <>
      <PageHero
        eyebrow="Credentials & press"
        title="Proof, on the record."
        intro="Every Asami Global proposal is backed by primary-source documents and named coverage from the highest levels of U.S. Olympic administration, the Government of Japan, and national media on both sides of the Pacific."
      />

      {/* Headline scope band */}
      <Section surface="sand" compact>
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatBlock
              key={stat.label}
              value={stat.value}
              label={stat.label}
              tone="navy"
            />
          ))}
        </div>
      </Section>

      {/* Primary-source recognitions */}
      <Section surface="cream">
        <SectionHeading
          eyebrow="Highest credentials"
          title="Primary-source recognitions."
          intro="Official documents on letterhead and seal, plus the Government of Japan's own Host Town registration map."
          eyebrowTone="brass"
          className="max-w-3xl"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {primary.map((credential) => (
            <CredentialCard key={credential.title} credential={credential} />
          ))}
        </div>

        {/* Host town scope feature */}
        <div className="mt-16 grid gap-10 rounded-lg border border-ink/10 bg-white p-8 lg:grid-cols-2 lg:items-center lg:p-12">
          <div className="flex flex-col gap-5">
            <Eyebrow tone="brass">National scope</Eyebrow>
            <h3 className="font-display text-2xl font-medium tracking-tightest text-ink sm:text-3xl">
              More than half the entire Team USA Host Town network.
            </h3>
            <p className="prose-measure text-[15px] leading-relaxed text-stone">
              Of 24 officially registered Team USA Host Towns across Japan, Jon
              Omori personally secured and managed 14 — spanning 15 prefectures
              and 29 municipalities from Hokkaido to Miyazaki, with Makinohara
              City as the primary Asami Global surf-exchange partner.
            </p>
            <div className="flex gap-8 pt-2">
              <StatBlock value="14 / 24" label="Host Towns" tone="navy" />
              <StatBlock value="15" label="Prefectures" tone="navy" />
            </div>
          </div>
          <div className="aspect-[4/3]">
            <PlaceholderImage
              label="Official Host Town map — annotated 'Jon Omori 14 Cities'"
              shape="card"
              tone="navy"
            />
          </div>
        </div>
      </Section>

      {/* Operational & media record */}
      <Section surface="sand">
        <SectionHeading
          eyebrow="Operational & media record"
          title="Documented by name."
          intro="A professional appointment reported by Bloomberg, an Olympic camp delivered with USA Surfing, and sustained coverage across Japan's national newspapers."
          className="max-w-3xl"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {record.map((credential) => (
            <CredentialCard key={credential.title} credential={credential} />
          ))}
        </div>
      </Section>

      {/* Networks */}
      <Section surface="navy" compact>
        <SectionHeading
          eyebrow="Networks & affiliations"
          title="Trusted across the trans-Pacific community."
          light
          className="max-w-3xl"
        />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-lg border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
          {networks.map((network) => (
            <li key={network.name} className="bg-navy-deep p-7">
              <p className="font-display text-lg font-medium tracking-tightest text-white">
                {network.name}
              </p>
              <p className="mt-2 text-sm text-white/65">{network.role}</p>
            </li>
          ))}
        </ul>
      </Section>

      <CtaSection
        eyebrow="Request documentation"
        title="Need the source documents?"
        body="We provide primary-source credentials — USOPC correspondence, the Host Town map, and media references — to support government and partnership proposals."
        primaryLabel="Request a credentials pack"
      />
    </>
  );
}
