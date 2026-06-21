import { Container } from "@/components/container";
import { Eyebrow } from "@/components/eyebrow";

export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="bg-cream pt-36 sm:pt-44">
      <Container>
        <div className="flex max-w-3xl flex-col gap-5">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="font-display text-4xl font-medium tracking-tightest text-ink sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {intro && (
            <p className="prose-measure text-lg leading-relaxed text-stone sm:text-xl">
              {intro}
            </p>
          )}
          {children && <div className="mt-3 flex flex-wrap gap-3">{children}</div>}
        </div>
      </Container>
    </section>
  );
}
