import Link from "next/link";
import { school } from "@/data/school";
import { programs } from "@/data/programs";
import { footerContent } from "@/data/footer";
import { Container } from "@/components/shared/Container";
import { Logo } from "@/components/shared/Logo";
import { FooterLinks } from "@/components/layout/footer/FooterLinks";
import { FooterContact } from "@/components/layout/footer/FooterContact";

export function Footer() {
  return (
    <footer className="bg-deep text-white">
      <Container className="grid grid-cols-2 gap-x-5 gap-y-8 py-10 md:gap-10 md:py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="col-span-2 md:col-span-1">
          <div className="px-3 py-2">
            <Logo />
          </div>
          <p className="mt-4 max-w-xs text-sm leading-6 text-white/80">{footerContent.summary}</p>
          <p className="mt-3 font-heading text-sun">{school.tagline}</p>
        </div>
        <FooterLinks />
        <div>
          <h2 className="font-heading text-lg font-semibold">{footerContent.columns.programs}</h2>
          <ul className="mt-4 space-y-2">
            {programs.map((program) => (
              <li key={program.slug}>
                <Link href={`/programs/${program.slug}`} className="text-sm text-white/80 hover:text-sun">
                  {program.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="col-span-2 md:col-span-1">
          <FooterContact />
        </div>
      </Container>
      <div className="border-t border-white/15">
        <Container className="flex flex-col items-center gap-1 py-4 text-center text-sm text-white/70">
          <p>
            © {footerContent.copyrightYear} {school.name} {footerContent.organizationSuffix}. {footerContent.rights}
          </p>
          <p>
            Design and developed by{" "}
            <a href="https://northropindia.com/" target="_blank" rel="noreferrer" className="font-semibold text-sun hover:text-white">
              Northrop
            </a>
          </p>
        </Container>
      </div>
    </footer>
  );
}
