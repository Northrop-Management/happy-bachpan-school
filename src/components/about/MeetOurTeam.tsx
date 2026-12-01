"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Minus, Plus, UserRound } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/shared/Container";
import { meetOurTeamContent, type TeamMemberProfile } from "@/data/about/meet-our-team";
import { revealTransition, viewportOnce } from "@/lib/animations";

function TeamMember({
  member,
  active,
  reduce,
  onActivate,
  onDismiss,
  onToggle,
}: {
  member: TeamMemberProfile;
  active: boolean;
  reduce: boolean | null;
  onActivate: (id: string) => void;
  onDismiss: (id: string) => void;
  onToggle: (id: string) => void;
}) {
  const pointerType = useRef<string | null>(null);
  const ToggleIcon = active ? Minus : Plus;

  return (
    <motion.li
      className="min-w-0"
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={revealTransition}
    >
      <button
        type="button"
        className="group relative block aspect-[3/4] w-full overflow-hidden rounded-xl bg-mint text-left outline-none focus-visible:ring-4 focus-visible:ring-sun focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
        aria-label={`${active ? "Hide" : "View"} ${member.name}, ${member.designation} profile`}
        aria-expanded={active}
        aria-controls={`team-profile-${member.id}`}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") onActivate(member.id);
        }}
        onPointerLeave={(event) => {
          if (
            event.pointerType === "mouse" &&
            !event.currentTarget.matches(":focus-visible")
          ) {
            onDismiss(member.id);
          }
        }}
        onPointerDown={(event) => {
          pointerType.current = event.pointerType;
        }}
        onFocus={() => {
          if (pointerType.current !== "touch") onActivate(member.id);
        }}
        onBlur={() => onDismiss(member.id)}
        onClick={() => {
          if (pointerType.current === "touch") {
            onToggle(member.id);
          } else {
            onActivate(member.id);
          }
          pointerType.current = null;
        }}
      >
        {member.image ? (
          <Image
            src={member.image}
            alt={member.imageAlt}
            fill
            sizes="(min-width: 1280px) 25vw, (min-width: 768px) 25vw, 50vw"
            className="object-cover transition-transform duration-400 ease-out motion-safe:group-hover:scale-[1.04]"
          />
        ) : (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center bg-mint px-3 text-center"
            role="img"
            aria-label={member.imageAlt}
          >
            <span className="flex size-16 items-center justify-center rounded-full bg-white text-primary sm:size-20">
              <UserRound className="size-9 sm:size-11" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <span className="mt-3 font-heading text-sm font-medium text-deep sm:text-base">
              Teacher portrait
            </span>
            <span className="mt-1 text-xs text-body">To be added</span>
          </div>
        )}

        <motion.div
          id={`team-profile-${member.id}`}
          className="absolute inset-x-0 bottom-0 flex h-[45%] flex-col justify-end bg-deep p-3 text-white sm:p-4 lg:p-5"
          initial={false}
          animate={{
            y: active ? 0 : "100%",
            opacity: active ? 1 : 0,
          }}
          transition={{
            duration: reduce ? 0 : 0.38,
            ease: "easeOut",
          }}
          aria-hidden={!active}
        >
          <motion.div
            initial={false}
            animate={{
              opacity: active ? 1 : 0,
              y: active ? 0 : 8,
            }}
            transition={{
              duration: reduce ? 0 : 0.25,
              ease: "easeOut",
              delay: active && !reduce ? 0.08 : 0,
            }}
          >
            <h3 className="font-heading text-lg leading-tight font-medium sm:text-xl lg:text-2xl">
              {member.name}
            </h3>
            <p className="mt-1 text-xs leading-snug font-semibold text-sun sm:text-sm">
              {member.designation}
            </p>
            <span className="mt-2 block h-0.5 w-8 rounded-full bg-sun" aria-hidden="true" />
            <p className="mt-2 line-clamp-3 text-xs leading-5 sm:text-sm">
              {member.introduction}
            </p>
          </motion.div>
        </motion.div>

        <span className="absolute right-2.5 bottom-2.5 z-10 flex size-8 items-center justify-center rounded-full bg-sun text-deep transition-transform duration-300 motion-safe:group-hover:scale-105 sm:right-3 sm:bottom-3">
          <ToggleIcon className="size-4" strokeWidth={2} aria-hidden="true" />
        </span>
      </button>
    </motion.li>
  );
}

export function MeetOurTeam() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const reduce = useReducedMotion();

  const handleToggle = (id: string) => {
    setActiveId((current) => (current === id ? null : id));
  };

  return (
    <section
      className="bg-cream py-11 sm:py-14 lg:py-[88px]"
      aria-labelledby="meet-our-team-heading"
    >
      <Container>
        <motion.header
          className="mx-auto max-w-[720px] text-center"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={revealTransition}
        >
          <p className="text-xs font-semibold tracking-[0.12em] text-primary uppercase sm:text-sm">
            {meetOurTeamContent.eyebrow}
          </p>
          <h2
            id="meet-our-team-heading"
            className="mt-3 font-heading text-[30px] leading-[1.18] font-semibold sm:text-4xl lg:text-[44px]"
          >
            <span className="block text-deep">{meetOurTeamContent.titleLead}</span>
            <span className="mt-1 block text-primary">{meetOurTeamContent.titleEmphasis}</span>
          </h2>
          <p className="mt-3 text-[15px] leading-7 text-body sm:text-[17px]">
            {meetOurTeamContent.description}
          </p>
        </motion.header>

        <ul className="mt-8 grid grid-cols-2 gap-2 sm:mt-10 sm:gap-2.5 md:grid-cols-4 lg:mt-12">
          {meetOurTeamContent.members.map((member) => (
            <TeamMember
              key={member.id}
              member={member}
              active={activeId === member.id}
              reduce={reduce}
              onActivate={setActiveId}
              onDismiss={(id) => {
                setActiveId((current) => (current === id ? null : current));
              }}
              onToggle={handleToggle}
            />
          ))}
        </ul>
      </Container>
    </section>
  );
}
