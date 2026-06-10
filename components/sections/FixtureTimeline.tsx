"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Filter, X } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { TeamFlag } from "@/components/TeamFlag";
import {
  FIXTURES,
  GROUP_IDS,
  TEAMS,
  getTeam,
} from "@/lib/data";
import { parseDate, to12h, cn } from "@/lib/utils";
import type { Fixture, GroupId } from "@/lib/types";

type TeamCode = string | "all";
type GroupSel = GroupId | "all";

function TimelineCard({ f, index }: { f: Fixture; index: number }) {
  const home = getTeam(f.homeCode);
  const away = getTeam(f.awayCode);
  const left = index % 2 === 0;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "relative flex w-full md:w-1/2",
        left ? "md:pr-10 md:self-start" : "md:ml-auto md:pl-10 md:self-end",
      )}
    >
      {/* node */}
      <span className="absolute left-[-29px] top-6 hidden h-3.5 w-3.5 rounded-full bg-gold ring-4 ring-navy-950 md:block"
        style={left ? { left: "auto", right: "-37px" } : undefined}
      />
      <div className="relative w-full overflow-hidden rounded-2xl glass p-4 transition-colors hover:border-gold/30 sm:p-5">
        <div className="absolute right-4 top-4 rounded-md bg-gold/10 px-2 py-0.5 text-[10px] font-bold text-gold">
          GRP {f.group}
        </div>
        <div className="flex items-center gap-2 text-xs text-white/50">
          <CalendarDays className="h-3.5 w-3.5" />
          {parseDate(f.date).full} · {to12h(f.time)} · {f.venue}
        </div>
        <div className="mt-3 flex items-center justify-between gap-3">
          <div className="flex flex-1 items-center gap-2">
            <TeamFlag flag={home.flag} size="md" />
            <span className="font-semibold">{home.name}</span>
          </div>
          <span className="font-display text-lg text-white/30">VS</span>
          <div className="flex flex-1 items-center justify-end gap-2 text-right">
            <span className="font-semibold">{away.name}</span>
            <TeamFlag flag={away.flag} size="md" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

const INITIAL_COUNT = 12;

export function FixtureTimeline() {
  const [group, setGroup] = useState<GroupSel>("all");
  const [team, setTeam] = useState<TeamCode>("all");
  const [showAll, setShowAll] = useState(false);

  const teamsForSelect = useMemo(
    () =>
      [...TEAMS]
        .filter((t) => group === "all" || t.group === group)
        .sort((a, b) => a.name.localeCompare(b.name)),
    [group],
  );

  const filtered = useMemo(() => {
    return FIXTURES.filter((f) => {
      if (group !== "all" && f.group !== group) return false;
      if (team !== "all" && f.homeCode !== team && f.awayCode !== team)
        return false;
      return true;
    }).sort((a, b) =>
      a.date === b.date
        ? a.time.localeCompare(b.time)
        : a.date.localeCompare(b.date),
    );
  }, [group, team]);

  const active = group !== "all" || team !== "all";
  // Cap the list by default so the page isn't an endless scroll on mobile.
  const collapsed = !showAll && !active && filtered.length > INITIAL_COUNT;
  const visible = collapsed ? filtered.slice(0, INITIAL_COUNT) : filtered;
  const hiddenCount = filtered.length - visible.length;

  return (
    <section id="timeline" className="section-pad relative">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(245,197,66,0.08),transparent_55%)]" />
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Match Schedule"
          title="Fixture Timeline"
          subtitle="Every group-stage match in chronological order. Filter by group or team to follow your nation."
        />

        {/* Filters */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:mt-12 sm:gap-3">
          <span className="flex items-center gap-2 text-sm text-white/50">
            <Filter className="h-4 w-4" /> Filter
          </span>
          <Select
            value={group}
            onChange={(v) => {
              setGroup(v as GroupSel);
              setTeam("all");
            }}
            options={[
              { value: "all", label: "All Groups" },
              ...GROUP_IDS.map((g) => ({ value: g, label: `Group ${g}` })),
            ]}
          />
          <Select
            value={team}
            onChange={(v) => setTeam(v)}
            options={[
              { value: "all", label: "All Teams" },
              ...teamsForSelect.map((t) => ({
                value: t.code,
                label: t.name,
              })),
            ]}
          />
          {active && (
            <button
              onClick={() => {
                setGroup("all");
                setTeam("all");
                setShowAll(false);
              }}
              className="flex items-center gap-1 rounded-full bg-white/5 px-3 py-2 text-xs text-white/60 hover:bg-white/10"
            >
              <X className="h-3.5 w-3.5" /> Clear
            </button>
          )}
          <span className="rounded-full bg-electric/10 px-3 py-1.5 text-xs font-semibold text-electric-400">
            {filtered.length} matches
          </span>
        </div>

        {/* Timeline */}
        <div className="relative mt-10 sm:mt-14">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-gold/60 via-white/15 to-transparent md:left-1/2 md:-translate-x-1/2" />
          <motion.div layout className="flex flex-col gap-4 pl-12 sm:gap-6 md:pl-0">
            <AnimatePresence mode="popLayout">
              {visible.map((f, i) => (
                <TimelineCard key={f.id} f={f} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>
          {filtered.length === 0 && (
            <p className="py-10 text-center text-white/50">
              No matches for this filter.
            </p>
          )}
        </div>

        {collapsed && (
          <div className="mt-8 flex justify-center">
            <button
              onClick={() => setShowAll(true)}
              className="rounded-full bg-gradient-to-b from-gold-400 to-gold-600 px-6 py-3 text-sm font-semibold text-navy-950 shadow-lg shadow-gold/30 transition-transform hover:-translate-y-0.5"
            >
              Show all {filtered.length} matches
              <span className="ml-1 opacity-70">(+{hiddenCount})</span>
            </button>
          </div>
        )}
        {showAll && !active && (
          <div className="mt-8 flex justify-center">
            <button
              onClick={() => setShowAll(false)}
              className="rounded-full glass px-6 py-3 text-sm font-medium text-white/70 hover:text-white"
            >
              Show less
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/* lightweight native select styled as glass */
function Select({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="cursor-pointer appearance-none rounded-full glass px-4 py-2 pr-9 text-sm font-medium text-white outline-none transition-colors hover:border-white/25 focus:ring-2 focus:ring-gold/40"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value} className="bg-navy-800 text-white">
            {o.label}
          </option>
        ))}
      </select>
      <svg
        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  );
}
