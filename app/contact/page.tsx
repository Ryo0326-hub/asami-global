import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { Section } from "@/components/section";
import { PageHero } from "@/components/page-hero";
import { Eyebrow } from "@/components/eyebrow";
import { ContactForm } from "@/components/contact-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Partner with Asami Global on government and municipal partnerships, Olympic legacy programs, surf exchange, cultural commerce, or media inquiries.",
  alternates: { canonical: "/contact" },
};

const tracks = [
  {
    title: "Government & municipal partnerships",
    body: "Host Town programs, prefectural and city collaboration, public-sector aligned legacy initiatives.",
  },
  {
    title: "Olympic legacy programs",
    body: "Program design connecting Tokyo 2020 outcomes through to LA 2028 and beyond.",
  },
  {
    title: "Surf exchange / athlete programs",
    body: "Athlete-led exchange, youth pipelines, and coaching clinics across the corridor.",
  },
  {
    title: "Cultural commerce / Makinohara green tea",
    body: "Export activation, tourism programming, and regional product partnerships.",
  },
  {
    title: "Media inquiries",
    body: "Interviews, press references, and coverage across Japanese and U.S. markets.",
  },
  {
    title: "General",
    body: "Anything else — introductions, speaking, and community collaboration.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Partner with us"
        title="Start a partnership."
        intro="We work with municipal and national governments, Olympic bodies, sponsors, foundations, and media across the trans-Pacific corridor. Tell us what you'd like to build."
      />

      <Section surface="cream">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Tracks + bases */}
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-5">
              <Eyebrow>Partnership tracks</Eyebrow>
              <ul className="flex flex-col gap-3">
                {tracks.map((track) => (
                  <li
                    key={track.title}
                    className="rounded-md border border-ink/10 bg-sand p-5"
                  >
                    <p className="font-display text-lg font-medium tracking-tightest text-ink">
                      {track.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-stone">
                      {track.body}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-4 rounded-lg border border-ink/10 bg-navy-deep p-7 text-white">
              <Eyebrow light tone="brass">
                Our bases
              </Eyebrow>
              <ul className="flex flex-col gap-4">
                {site.bases.map((base) => (
                  <li key={base.city} className="flex gap-3">
                    <MapPin
                      className="mt-0.5 h-5 w-5 flex-none text-white/55"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="block font-display text-lg font-medium tracking-tightest">
                        {base.city}, {base.region}
                      </span>
                      <span className="text-sm text-white/65">{base.note}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-2 border-t border-white/15 pt-4 text-sm text-white/65">
                {site.legalName} · <span lang="ja">{site.nameJa}</span>
              </p>
            </div>
          </div>

          {/* Form */}
          <div>
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  );
}
