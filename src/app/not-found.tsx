import Link from "next/link";
import { Container } from "@/components/shared/Container";

export default function NotFound() {
  return (
    <Container className="py-20 text-center">
      <p className="text-sm font-bold tracking-[0.14em] text-primary uppercase">404</p>
      <h1 className="mt-3 font-heading text-4xl font-semibold text-navy">This page is not on the map</h1>
      <p className="mx-auto mt-3 max-w-md text-lg">The link may be mistyped, or the page has not been added yet.</p>
      <Link href="/" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-sun px-6 font-heading font-semibold text-navy">
        Back to homepage
      </Link>
    </Container>
  );
}
