import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/container";
import { brands } from "@/lib/brands";

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-bold text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
          aria-hidden
        />
        <Container className="relative py-24 md:py-32">
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
            Pioneering party planning &amp; events management in Australia
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/80">
            We&apos;re a small team with big ideas, building the brands
            Australians use to plan, book and celebrate their best events.
          </p>
        </Container>
      </section>

      <section className="py-20">
        <Container className="grid gap-10 md:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">
              Big ideas, built for celebrating
            </h2>
          </div>
          <div className="space-y-4 text-ink-soft">
            <p>
              Event Gurus are pioneering the party planning and events
              management industry in Australia. Since 2014 we&apos;ve built a
              large network of venues, charter boats, entertainers and activity
              suppliers, and we&apos;ve grown a family of brands that make
              planning a party simple.
            </p>
            <p>
              Our portfolio keeps growing as we invest in new opportunities.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-paper py-20">
        <Container>
          <h2 className="text-3xl font-bold tracking-tight">
            The Event Gurus family
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {brands.map((brand) => (
              <a
                key={brand.name}
                href={brand.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-2xl border border-border bg-white p-7 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex h-16 items-center">
                  <Image
                    src={brand.logo.src}
                    alt={`${brand.name} logo`}
                    width={brand.logo.width}
                    height={brand.logo.height}
                    className="h-auto max-h-14 w-full max-w-60 object-contain object-left"
                  />
                </div>
                <p className="mt-6 text-xs font-semibold tracking-wider text-ink-soft uppercase">
                  {brand.tagline}
                </p>
                <p className="mt-3 flex-1 text-sm text-ink-soft">
                  {brand.description}
                </p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-bold group-hover:underline">
                  Visit {brand.displayUrl}
                  <ArrowUpRight className="size-4" />
                </span>
              </a>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
