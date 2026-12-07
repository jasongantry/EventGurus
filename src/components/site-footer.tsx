import { Logo } from "@/components/logo";
import { Container } from "@/components/container";
import { brands } from "@/lib/brands";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-white text-foreground">
      <Container className="flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-sm text-ink-soft">
            Pioneering the party planning and events management industry in
            Australia.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-wider text-brand uppercase">
            Our brands
          </p>
          <ul className="mt-3 space-y-2">
            {brands.map((brand) => (
              <li key={brand.name}>
                <a
                  href={brand.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-ink-soft transition-colors hover:text-foreground"
                >
                  {brand.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <div className="border-t border-border">
        <Container className="flex flex-col gap-2 py-6 text-xs text-ink-soft sm:flex-row sm:justify-between">
          <p>
            Ph.{" "}
            <a href="tel:1300438566" className="hover:text-foreground">
              1300 438 566
            </a>
            <span className="mx-2">|</span>
            Suite 12, 2-14 Bayswater Road, Potts Point NSW 2011
          </p>
          <p>
            &copy; Event Gurus Australia&trade;
            <span className="mx-2">|</span>
            ABN 51 626 435 818
          </p>
        </Container>
      </div>
    </footer>
  );
}
