import Link from "next/link";
import { Linkedin, Youtube, MapPin } from "lucide-react";
import { Container } from "@/components/container";
import { navLinks, networks, site } from "@/lib/site";

const exploreLinks = navLinks;

const programLinks = [
  { label: "Sports Diplomacy", href: "/four-pillars#sports" },
  { label: "Cultural Diplomacy", href: "/four-pillars#cultural" },
  { label: "Education Diplomacy", href: "/four-pillars#education" },
  { label: "Cultural Commerce", href: "/four-pillars#commerce" },
];

function ColumnHeader({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-xs font-bold uppercase tracking-eyebrow text-white/55">
      {children}
    </h3>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-navy-deep text-white">
      <Container className="py-16 sm:py-20">
        <div className="flex flex-col gap-4 border-b border-white/12 pb-12">
          <h2 className="max-w-2xl font-display text-3xl font-medium tracking-tightest sm:text-4xl">
            Let&apos;s build the next Olympic legacy together.
          </h2>
          <p lang="ja" className="font-display text-lg text-white/55">
            次のレガシーを、ともに。
          </p>
        </div>

        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-3">
            <ColumnHeader>Explore</ColumnHeader>
            <ul className="flex flex-col gap-2.5">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/75 transition-colors duration-200 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <ColumnHeader>Programs</ColumnHeader>
            <ul className="flex flex-col gap-2.5">
              {programLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/75 transition-colors duration-200 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <ColumnHeader>Networks</ColumnHeader>
            <ul className="flex flex-col gap-2.5">
              {networks.map((network) => (
                <li key={network.name} className="text-sm text-white/75">
                  <span className="block text-white">{network.name}</span>
                  <span className="text-xs text-white/55">{network.role}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <ColumnHeader>Bases</ColumnHeader>
            <ul className="flex flex-col gap-4">
              {site.bases.map((base) => (
                <li key={base.city} className="flex gap-2 text-sm">
                  <MapPin
                    className="mt-0.5 h-4 w-4 flex-none text-white/55"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-white">
                      {base.city}, {base.region}
                    </span>
                    <span className="text-xs text-white/55">{base.note}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/12 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/55">
            © {new Date().getFullYear()} {site.legalName} ·{" "}
            <span lang="ja">{site.nameJa}</span>
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className="text-xs text-white/55 transition-colors duration-200 hover:text-white"
            >
              Privacy
            </Link>
            <a
              href="https://www.linkedin.com/in/jon-omori/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-white/70 transition-colors duration-200 hover:text-white"
            >
              <Linkedin className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href="#"
              aria-label="YouTube"
              className="text-white/70 transition-colors duration-200 hover:text-white"
            >
              <Youtube className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
