import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/container";
import { brands } from "@/lib/brands";

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-bold text-white">
        <Image
          src="/brand/header-photo.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_45%]"
        />
        <video
          poster="/brand/header-photo.jpg"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden
          className="absolute inset-0 size-full object-cover motion-reduce:hidden"
        >
          <source
            src="/brand/header-video-mobile.mp4"
            type="video/mp4"
            media="(max-width: 767px)"
          />
          <source src="/brand/header-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/35" aria-hidden />
        <Container className="relative py-28 md:py-40">
          <h1 className="mx-auto max-w-3xl text-center text-4xl font-bold tracking-tight [text-shadow:0_2px_12px_rgb(0_0_0/0.7)] sm:text-6xl">
            Pioneering party planning &amp; events management in Australia
          </h1>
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
              planning a party simple. Our portfolio keeps growing as we invest
              in new opportunities.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-paper py-20">
        <Container>
          <h2 className="text-center text-3xl font-bold tracking-tight">
            The Event Gurus family
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {brands.map((brand) => (
              <a
                key={brand.name}
                href={brand.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center rounded-2xl border border-border bg-white p-7 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex h-16 w-full items-center justify-center">
                  <Image
                    src={brand.logo.src}
                    alt={`${brand.name} logo`}
                    width={brand.logo.width}
                    height={brand.logo.height}
                    className="h-auto max-h-14 w-full max-w-60 object-contain"
                  />
                </div>
                <p className="mt-6 flex-1 text-sm text-ink-soft">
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
