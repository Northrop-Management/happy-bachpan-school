import Image from "next/image";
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
        <Container className="grid gap-3 py-4 text-sm text-white/70 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
          <p>
            © {footerContent.copyrightYear} {school.name}. {footerContent.rights}
          </p>
          <p className="text-center">
            Design and developed by{" "}
            <a href="https://northropindia.com/" target="_blank" rel="noreferrer" className="font-semibold text-white hover:text-sun">
              Northrop
            </a>
          </p>
          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <div className="flex items-center gap-2">
              <a
                href="https://www.instagram.com/reel/DfueNtSh7EN/?cnvx=MTNsZmk0NmU3MGVvbw=="
                target="_blank"
                rel="noreferrer"
                aria-label="View Happy Bachpan School on Instagram"
                className="inline-flex size-9 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 hover:text-sun"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="size-5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/reel/DfueNtSh7EN/?cnvx=MTNsZmk0NmU3MGVvbw=="
                target="_blank"
                rel="noreferrer"
                aria-label="Open Happy Bachpan School Instagram reel"
                className="inline-flex size-9 items-center justify-center overflow-hidden rounded-full bg-white"
              >
                <Image
                  src="/images/branding/happy-bachpan-instagram-logo.png"
                  alt=""
                  width={36}
                  height={36}
                  className="size-9 object-contain"
                />
              </a>
            </div>
            <Link href={footerContent.privacy.href} className="hover:text-sun">
              {footerContent.privacy.label}
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
