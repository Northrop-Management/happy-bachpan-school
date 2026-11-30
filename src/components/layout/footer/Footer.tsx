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
      <Container className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="rounded-2xl bg-white px-3 py-2">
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
        <FooterContact />
      </Container>
      <div className="border-t border-white/15">
        <Container className="flex flex-col gap-2 py-4 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {footerContent.copyrightYear} {school.name}. {footerContent.rights}
          </p>
          <Link href={footerContent.privacy.href} className="hover:text-sun">
            {footerContent.privacy.label}
          </Link>
        </Container>
      </div>
    </footer>
  );
}
