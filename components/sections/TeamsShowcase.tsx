"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { RevealGroup, revealItem } from "@/components/Reveal";
import { GROUP_IDS, TEAMS } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { GroupId } from "@/lib/types";

function TeamCard({
  flag,
  name,
  code,
  group,
}: {
  flag: string;
  name: string;
  code: string;
  group: GroupId;
}) {
  return (
    <motion.div
      variants={revealItem}
      layout
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-2xl glass p-3 text-center transition-colors hover:border-gold/40 sm:p-5"
    >
      <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-b from-gold/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
      <span className="absolute right-1.5 top-1.5 rounded-md bg-white/5 px-1.5 py-0.5 text-[9px] font-bold text-white/40 transition-colors group-hover:bg-gold/15 group-hover:text-gold sm:right-2.5 sm:top-2.5 sm:text-[10px]">
        {group}
      </span>
      <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-white/5 text-2xl ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-110 group-hover:ring-gold/40 sm:h-16 sm:w-16 sm:rounded-2xl sm:text-4xl">
        {flag}
      </div>
      <div className="mt-2 truncate text-sm font-semibold sm:mt-3 sm:text-base">
        {name}
      </div>
      <div className="text-[11px] tracking-widest text-white/40 sm:text-xs">
        {code}
      </div>
    </motion.div>
  );
}

export function TeamsShowcase() {
  const [filter, setFilter] = useState<GroupId | "all">("all");

  const teams = useMemo(
    () =>
      filter === "all" ? TEAMS : TEAMS.filter((t) => t.group === filter),
    [filter],
  );

  return (
    <section id="teams" className="section-pad relative">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="48 Nations"
          title="Teams Showcase"
          subtitle="The largest World Cup ever — every nation that will chase glory across North America."
        />

        <div className="mt-8 flex flex-wrap justify-center gap-2 sm:mt-10">
          <Chip active={filter === "all"} onClick={() => setFilter("all")}>
            All
          </Chip>
          {GROUP_IDS.map((g) => (
            <Chip key={g} active={filter === g} onClick={() => setFilter(g)}>
              {g}
            </Chip>
          ))}
        </div>

        <RevealGroup
          stagger={0.03}
          className="mt-8 grid grid-cols-3 gap-2.5 sm:mt-10 sm:grid-cols-3 sm:gap-3 md:grid-cols-4 lg:grid-cols-6"
        >
          <AnimatePresence mode="popLayout">
            {teams.map((t) => (
              <TeamCard
                key={t.code}
                flag={t.flag}
                name={t.name}
                code={t.code}
                group={t.group}
              />
            ))}
          </AnimatePresence>
        </RevealGroup>
      </div>
    </section>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "min-w-9 rounded-full px-3.5 py-1.5 text-sm font-semibold transition-all",
        active
          ? "bg-gradient-to-b from-gold-400 to-gold-600 text-navy-950 shadow-lg shadow-gold/25"
          : "glass text-white/60 hover:text-white",
      )}
    >
      {children}
    </button>
  );
}
