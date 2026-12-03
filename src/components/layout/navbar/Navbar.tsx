import { admissionCta } from "@/data/navigation";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/shared/Container";
import { Logo } from "@/components/shared/Logo";
import { DesktopNav } from "@/components/layout/navbar/DesktopNav";
import { MobileNav } from "@/components/layout/navbar/MobileNav";
import { TopBar } from "@/components/layout/navbar/TopBar";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40">
      <TopBar />
      <div className="border-b border-mint/80 bg-white/95 backdrop-blur">
        <Container className="flex h-16 items-center gap-3 lg:h-[4.5rem]">
          <Logo className="mr-auto" />
          <DesktopNav />
          <Button href={admissionCta.href} className="hidden px-4 sm:inline-flex xl:ml-10 xl:px-6">
            <span className="xl:hidden">Enquire</span>
            <span className="hidden xl:inline">{admissionCta.label}</span>
          </Button>
          <MobileNav />
        </Container>
      </div>
    </header>
  );
}
