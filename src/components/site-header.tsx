import { Logo } from "@/components/logo";
import { Container } from "@/components/container";

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-background">
      <Container className="flex h-20 items-center justify-center">
        <Logo />
      </Container>
    </header>
  );
}
