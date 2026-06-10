"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { RevealGroup, revealItem } from "@/components/Reveal";
import { TeamFlag } from "@/components/TeamFlag";
import { FixtureRow } from "@/components/FixtureRow";
import { GROUPS, fixturesByGroup, getTeam } from "@/lib/data";
import type { GroupId } from "@/lib/types";
import { cn } from "@/lib/utils";

const ACCENTS: Record<string, string> = {
  A: "from-rose-500/25", B: "from-blue-500/25", C: "from-emerald-500/25",
  D: "from-violet-500/25", E: "from-amber-500/25", F: "from-teal-500/25",
  G: "from-pink-500/25", H: "from-orange-500/25", I: "from-cyan-500/25",
  J: "from-indigo-500/25", K: "from-lime-500/25", L: "from-fuchsia-500/25",
};

function GroupCard({ id }: { id: GroupId }) {
  const [open, setOpen] = useState(false);
  const group = GROUPS.find((g) => g.id === id)!;
  const fixtures = fixturesByGroup(id);

  return (
    <motion.div
      variants={revealItem}
      className={cn(
        // self-start stops the card from stretching to its rowmates' height,
        // so expanding one group never inflates the others.
        "group relative self-start overflow-hidden rounded-3xl glass transition-shadow duration-300",
        open
          ? "ring-1 ring-gold/50 shadow-[0_18px_50px_-12px_rgba(245,197,66,0.35)]"
          : "ring-1 ring-white/5 hover:ring-white/20",
      )}
    >
      <div
        className={cn(
          "pointer-events-none absolute inset-0 bg-gradient-to-br to-transparent transition-opacity duration-500",
          ACCENTS[id],
          open ? "opacity-100" : "opacity-0 group-hover:opacity-100",
        )}
      />

      {/* mowed-pitch stripe texture */}
      <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.025)_0px,rgba(255,255,255,0.025)_22px,transparent_22px,transparent_44px)]" />

      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="relative flex w-full items-center justify-between gap-3 p-5 text-left"
      >
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-b from-gold-400 to-gold-600 font-display text-2xl font-extrabold text-navy-950 shadow-lg shadow-gold/20">
            {id}
          </span>
          <div>
            <div className="font-display text-xl tracking-wide">Group {id}</div>
            <div className="text-xs text-white/45">
              4 teams · {fixtures.length} matches
            </div>
          </div>
        </div>
        <span
          className={cn(
            "grid h-9 w-9 place-items-center rounded-full transition-colors",
            open ? "bg-gold/15 text-gold" : "bg-white/5 text-white/50",
          )}
        >
          <ChevronDown
            className={cn(
              "h-5 w-5 transition-transform duration-300",
              open && "rotate-180",
            )}
          />
        </span>
      </button>

      {/* team chips */}
      <div className="relative flex flex-wrap gap-2 px-5 pb-5">
        {group.teams.map((code) => {
          const t = getTeam(code);
          return (
            <span
              key={code}
              className="flex items-center gap-1.5 rounded-full bg-white/5 py-1 pl-1 pr-2.5 text-xs font-medium ring-1 ring-white/10 transition-colors hover:bg-white/10"
            >
              <TeamFlag flag={t.flag} size="sm" className="h-6 w-6 text-sm" />
              {t.code}
            </span>
          );
        })}
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.section
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              height: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.25 },
            }}
            className="relative overflow-hidden"
          >
            <div className="space-y-2 border-t border-white/10 p-4">
              <p className="px-1 pb-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold/80">
                Group {id} · Fixtures
              </p>
              {fixtures.map((f) => (
                <FixtureRow key={f.id} fixture={f} />
              ))}
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function GroupExplorer() {
  return (
    <section id="groups" className="section-pad relative">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="The Draw"
          title="Interactive Group Explorer"
          subtitle="Twelve groups, forty-eight nations. Tap any group to reveal its full fixture list."
        />
        <RevealGroup
          stagger={0.05}
          className="mt-10 grid items-start gap-3 sm:mt-14 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3"
        >
          {GROUPS.map((g) => (
            <GroupCard key={g.id} id={g.id} />
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
