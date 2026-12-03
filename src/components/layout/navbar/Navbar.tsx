import { admissionCta } from "@/data/navigation";
import { AdmissionEnquiryButton } from "@/components/contact/AdmissionEnquiryButton";
import { Container } from "@/components/shared/Container";
import { Logo } from "@/components/shared/Logo";
import { DesktopNav } from "@/components/layout/navbar/DesktopNav";
import { MobileNav } from "@/components/layout/navbar/MobileNav";
import { TopBar } from "@/components/layout/navbar/TopBar";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40">
      <div className="hidden md:block">
        <TopBar />
      </div>
      <div className="border-b border-mint/80 bg-cream/90 backdrop-blur md:bg-white/95">
        <Container className="flex h-[3.75rem] items-center gap-3 md:h-16 lg:h-[4.5rem]">
          <Logo className="mr-auto" mobileBranding />
          <DesktopNav />
          <div className="hidden md:block">
            <AdmissionEnquiryButton className="px-4 xl:ml-14 xl:px-6">
              <span className="xl:hidden">Enquire</span>
              <span className="hidden xl:inline">{admissionCta.label}</span>
            </AdmissionEnquiryButton>
          </div>
          <MobileNav />
        </Container>
      </div>
    </header>
  );
}
