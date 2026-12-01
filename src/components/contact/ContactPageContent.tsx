"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronRight,
  Clock,
  Mail,
  MapPin,
  Phone,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { school } from "@/data/school";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/shared/Container";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { revealTransition, viewportOnce } from "@/lib/animations";

type ContactCard = {
  id: string;
  title: string;
  description: string;
  value: string;
  icon: LucideIcon;
  href?: string;
  actionLabel?: string;
  external?: boolean;
};

const formattedPhone = `+91 ${school.phoneDisplay.slice(0, 5)} ${school.phoneDisplay.slice(5)}`;
const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  `${school.name}, ${school.address.line}`,
)}&output=embed`;

function ContactHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative isolate flex min-h-[240px] items-center justify-center overflow-hidden bg-deep py-10 text-center sm:min-h-[300px] lg:min-h-[340px]"
      aria-labelledby="contact-hero-heading"
    >
      <motion.div
        className="absolute inset-0 -z-10"
        initial={reduceMotion ? false : { scale: 1.03 }}
        animate={{ scale: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.75, ease: "easeOut" }}
      >
        <Image
          src="/images/hero/Playful Classroom Learning With Colorful Toys (1).png"
          alt="Children learning and playing together in a preschool classroom."
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-deep/75" aria-hidden="true" />

      <Container className="relative">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center justify-center gap-2 text-sm font-semibold text-white/85">
            <li>
              <Link
                href="/"
                className="rounded-sm hover:text-sun focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sun"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-4" />
            </li>
            <li aria-current="page" className="text-white">
              Contact Us
            </li>
          </ol>
        </nav>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.55, ease: "easeOut" }}
        >
          <p className="mt-4 text-xs font-bold tracking-[0.16em] text-sun sm:text-sm">
            WE&apos;D LOVE TO HEAR FROM YOU
          </p>
          <h1
            id="contact-hero-heading"
            className="mt-2 font-heading text-4xl leading-tight font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Contact Us
          </h1>
          <motion.span
            className="mx-auto mt-3 block h-1 rounded-full bg-sun"
            initial={reduceMotion ? false : { width: 0 }}
            animate={{ width: "3.5rem" }}
            transition={{ duration: reduceMotion ? 0 : 0.55, delay: 0.22 }}
            aria-hidden="true"
          />
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-white/90 sm:text-lg">
            Let&apos;s connect and begin your child&apos;s happy learning journey.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}

function ContactInformation() {
  const reduceMotion = useReducedMotion();
  const email = school.email?.trim();
  const hours = school.hours?.trim() || "Please contact the school for current timings.";

  const cards: ContactCard[] = [
    {
      id: "visit-us",
      title: "Visit Us",
      description: "We'd be happy to welcome your family.",
      value: school.address.line,
      icon: MapPin,
      href: school.mapsUrl,
      actionLabel: "Get Directions",
      external: true,
    },
    {
      id: "call-us",
      title: "Call Us",
      description: "Have a question? Our team is happy to help.",
      value: formattedPhone,
      icon: Phone,
      href: `tel:${school.phoneTel}`,
    },
    {
      id: "school-timings",
      title: "School Timings",
      description: "Connect with our team to plan your school visit.",
      value: hours,
      icon: Clock,
    },
  ];

  if (email) {
    cards.splice(2, 0, {
      id: "email-us",
      title: "Email Us",
      description: "For admission enquiries and general information.",
      value: email,
      icon: Mail,
      href: `mailto:${email}`,
    });
  }

  const columnClass =
    cards.length === 4 ? "xl:grid-cols-4" : "xl:grid-cols-3";

  return (
    <section
      className="bg-white py-12 sm:py-16 lg:py-[88px]"
      aria-labelledby="contact-information-heading"
    >
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="contact-information-heading"
            className="font-heading text-3xl leading-tight font-semibold text-navy sm:text-4xl"
          >
            We&apos;re Here to Help
          </h2>
          <p className="mt-3 text-base leading-7 text-body sm:text-lg">
            Have questions about our programs, admissions or school visits?
            Connect with us through any of the following channels.
          </p>
        </div>

        <div
          className={`mt-8 grid grid-cols-1 gap-4 min-[560px]:grid-cols-2 ${columnClass}`}
        >
          {cards.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.article
                key={card.id}
                className={`group h-full rounded-3xl border border-deep/5 p-5 transition-colors duration-250 hover:border-primary/30 sm:p-6 ${
                  index % 2 === 0 ? "bg-mint" : "bg-butter"
                }`}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                viewport={viewportOnce}
                transition={{
                  ...revealTransition,
                  delay: index * 0.08,
                  duration: reduceMotion ? 0 : 0.25,
                }}
              >
                <motion.span
                  className="flex size-12 items-center justify-center rounded-2xl bg-white text-primary"
                  whileHover={reduceMotion ? undefined : { scale: 1.05 }}
                  transition={{ duration: reduceMotion ? 0 : 0.25 }}
                  aria-hidden="true"
                >
                  <Icon className="size-6" strokeWidth={1.8} />
                </motion.span>
                <h3 className="mt-4 font-heading text-xl font-semibold text-navy">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-body">
                  {card.description}
                </p>
                {card.href && !card.actionLabel ? (
                  <a
                    className="mt-3 inline-flex break-all font-semibold text-deep underline-offset-4 hover:text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    href={card.href}
                  >
                    {card.value}
                  </a>
                ) : (
                  <p className="mt-3 break-words text-sm leading-6 font-semibold text-deep">
                    {card.value}
                  </p>
                )}
                {card.href && card.actionLabel ? (
                  <a
                    className="mt-3 inline-flex items-center gap-1 font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    href={card.href}
                    target={card.external ? "_blank" : undefined}
                    rel={card.external ? "noopener noreferrer" : undefined}
                  >
                    {card.actionLabel}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                ) : null}
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function ContactEnquiry() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="get-in-touch"
      className="scroll-mt-24 bg-cream py-12 sm:py-16 lg:py-[88px]"
      aria-labelledby="get-in-touch-heading"
    >
      <Container className="grid items-center gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={revealTransition}
        >
          <div className="group relative aspect-[4/3] overflow-hidden rounded-[1.75rem]">
            <Image
              src="/images/hero/Small Steps, Big Dreams.png"
              alt="A teacher helping a child with an early writing activity."
              fill
              sizes="(min-width: 1024px) 520px, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </div>
          <p className="mt-6 text-sm font-bold tracking-[0.14em] text-primary">
            A HAPPY BEGINNING STARTS WITH A CONVERSATION
          </p>
          <h2
            id="get-in-touch-heading"
            className="mt-2 font-heading text-3xl leading-tight font-semibold text-deep sm:text-4xl"
          >
            Get in Touch
          </h2>
          <p className="mt-3 text-base leading-7 text-body">
            Tell us what you&apos;re looking for, and our team can help you learn
            more about the school and its programs.
          </p>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ ...revealTransition, delay: 0.08 }}
        >
          <h3 className="font-heading text-2xl font-semibold text-navy sm:text-3xl">
            Send an Enquiry
          </h3>
          <p className="mt-2 text-sm leading-6 text-body">
            Share a few details so we can understand how to help.
          </p>
          <p className="mt-4 rounded-2xl border border-primary/10 bg-white px-4 py-3 text-sm leading-6 text-body">
            This form checks your details but does not send them to the school
            yet. To make sure we receive your enquiry, please call{" "}
            <a
              className="font-semibold text-primary underline-offset-4 hover:underline"
              href={`tel:${school.phoneTel}`}
            >
              {formattedPhone}
            </a>
            .
          </p>
          <div className="mt-5">
            <EnquiryForm />
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

function SchoolVisit() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="visit-our-school"
      className="bg-white py-12 sm:py-16 lg:py-[88px]"
      aria-labelledby="visit-our-school-heading"
    >
      <Container className="grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={revealTransition}
        >
          <p className="text-sm font-bold tracking-[0.14em] text-primary">
            COME SAY HELLO
          </p>
          <h2
            id="visit-our-school-heading"
            className="mt-2 font-heading text-3xl leading-tight font-semibold text-deep sm:text-4xl"
          >
            Visit Our School
          </h2>
          <p className="mt-3 text-base leading-7 text-body">
            We&apos;d be delighted to welcome your family. Find us near Palam
            Metro Station and plan your visit.
          </p>
          <div className="mt-5 flex items-start gap-3 rounded-2xl bg-mint p-4">
            <MapPin
              className="mt-0.5 size-5 shrink-0 text-primary"
              aria-hidden="true"
            />
            <p className="text-sm leading-6 font-semibold text-deep">
              {school.address.line}
            </p>
          </div>
          <Button
            href={school.mapsUrl}
            variant="primary"
            className="mt-5"
            showArrow
          >
            Get Directions
          </Button>
        </motion.div>

        <motion.div
          className="relative h-[280px] overflow-hidden rounded-[1.75rem] border border-deep/10 bg-mint sm:h-[360px] lg:h-[420px]"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ ...revealTransition, delay: 0.08 }}
        >
          <iframe
            className="size-full border-0"
            src={mapEmbedUrl}
            title="Map showing Happy Bachpan School in Raj Nagar, Palam"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </motion.div>
      </Container>
    </section>
  );
}

function QuickConnect() {
  return (
    <section className="bg-deep py-12 sm:py-16 lg:py-[72px]">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold tracking-[0.14em] text-sun">
            QUICK CONNECT
          </p>
          <h2 className="mt-2 font-heading text-3xl leading-tight font-semibold text-white sm:text-4xl">
            We&apos;re just a call away
          </h2>
          <p className="mt-3 text-base leading-7 text-white/85">
            Have a question or ready to plan a visit? We&apos;d love to hear from
            you.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href={`tel:${school.phoneTel}`} variant="primary">
              Call {formattedPhone}
            </Button>
            <Button href="#get-in-touch" variant="light">
              Make an Enquiry
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function ContactPageContent() {
  return (
    <>
      <ContactHero />
      <ContactInformation />
      <ContactEnquiry />
      <SchoolVisit />
      <QuickConnect />
    </>
  );
}
