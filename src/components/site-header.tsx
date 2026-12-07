import Link from "next/link";

import { Logo } from "@/components/logo";
import { Container } from "@/components/container";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-sm">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" aria-label="Event Gurus home">
          <Logo />
        </Link>
        <nav className="flex items-center gap-6 sm:gap-8">
          <a
            href="#about"
            className="text-sm font-medium text-ink-soft transition-colors hover:text-foreground"
          >
            About
          </a>
          <a
            href="#brands"
            className="text-sm font-medium text-ink-soft transition-colors hover:text-foreground"
          >
            Our Brands
          </a>
        </nav>
      </Container>
    </header>
  );
}
