"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { FixtureRow } from "@/components/FixtureRow";
import { FIXTURES, GROUP_IDS, TEAMS } from "@/lib/data";
import { WEEKDAYS, cn } from "@/lib/utils";
import type { GroupId } from "@/lib/types";

const YEAR = 2026;
const MONTH = 5; // June (0-indexed)
const DAYS_IN_MONTH = 30;
const FIRST_WEEKDAY = new Date(YEAR, MONTH, 1).getDay(); // 1 = Monday

export function FixtureCalendar() {
  const [group, setGroup] = useState<GroupId | "all">("all");
  const [team, setTeam] = useState<string | "all">("all");
  const [selected, setSelected] = useState<number | null>(null);

  const teamsSorted = useMemo(
    () => [...TEAMS].sort((a, b) => a.name.localeCompare(b.name)),
    [],
  );

  const filtered = useMemo(
    () =>
      FIXTURES.filter((f) => {
        if (group !== "all" && f.group !== group) return false;
        if (team !== "all" && f.homeCode !== team && f.awayCode !== team)
          return false;
        return true;
      }),
    [group, team],
  );

  const countByDay = useMemo(() => {
    const m = new Map<number, number>();
    filtered.forEach((f) => {
      const day = Number(f.date.slice(-2));
      m.set(day, (m.get(day) ?? 0) + 1);
    });
    return m;
  }, [filtered]);

  const dayFixtures = useMemo(
    () =>
      selected == null
        ? []
        : filtered
            .filter((f) => Number(f.date.slice(-2)) === selected)
            .sort((a, b) => a.time.localeCompare(b.time)),
    [filtered, selected],
  );

  const cells: (number | null)[] = [
    ...Array(FIRST_WEEKDAY).fill(null),
    ...Array.from({ length: DAYS_IN_MONTH }, (_, i) => i + 1),
  ];

  return (
    <section id="calendar" className="section-pad relative">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_20%,rgba(46,139,255,0.1),transparent_55%)]" />
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="June 2026"
          title="Fixture Calendar"
          subtitle="The group stage, day by day. Filter by group or country, then tap a date to see its matches."
        />

        <Reveal delay={0.1} className="mt-8 flex flex-wrap justify-center gap-2 sm:mt-12 sm:gap-3">
          <FilterSelect
            value={group}
            onChange={(v) => setGroup(v as GroupId | "all")}
            options={[
              { value: "all", label: "All Groups" },
              ...GROUP_IDS.map((g) => ({ value: g, label: `Group ${g}` })),
            ]}
          />
          <FilterSelect
            value={team}
            onChange={(v) => setTeam(v)}
            options={[
              { value: "all", label: "All Countries" },
              ...teamsSorted.map((t) => ({ value: t.code, label: t.name })),
            ]}
          />
        </Reveal>

        <Reveal delay={0.15} className="mt-10">
          <div className="rounded-3xl glass-strong p-2.5 sm:p-6">
            <div className="mb-2 grid grid-cols-7 gap-1 text-center text-[9px] font-semibold uppercase tracking-wider text-white/40 sm:mb-3 sm:gap-2 sm:text-[11px]">
              {WEEKDAYS.map((d) => (
                <div key={d}>
                  <span className="sm:hidden">{d.charAt(0)}</span>
                  <span className="hidden sm:inline">{d}</span>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1 sm:gap-2">
              {cells.map((day, i) => {
                if (day == null) return <div key={`e${i}`} />;
                const count = countByDay.get(day) ?? 0;
                const has = count > 0;
                const isSel = selected === day;
                return (
                  <button
                    key={day}
                    disabled={!has}
                    onClick={() => setSelected(isSel ? null : day)}
                    className={cn(
                      "relative aspect-square rounded-lg p-1 text-left text-sm transition-all sm:rounded-xl sm:p-2",
                      isSel
                        ? "bg-gradient-to-b from-gold-400 to-gold-600 text-navy-950 shadow-lg shadow-gold/30"
                        : has
                          ? "bg-white/[0.06] ring-1 ring-white/10 hover:bg-white/10 hover:ring-gold/40"
                          : "bg-transparent text-white/25",
                    )}
                  >
                    <span className="font-display text-sm leading-none sm:text-lg">
                      {day}
                    </span>
                    {has && (
                      <span
                        className={cn(
                          "absolute bottom-0.5 right-0.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-full px-1 text-[8px] font-bold sm:bottom-2 sm:right-2 sm:h-4 sm:min-w-4 sm:text-[9px]",
                          isSel
                            ? "bg-navy-950 text-gold"
                            : "bg-electric/20 text-electric-400",
                        )}
                      >
                        {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          {selected != null && dayFixtures.length > 0 && (
            <motion.div
              key={selected}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className="mt-6 space-y-2 rounded-3xl glass p-4"
            >
              <h3 className="px-1 pb-2 font-display text-xl">
                {dayFixtures.length} match
                {dayFixtures.length > 1 ? "es" : ""} on {selected} June
              </h3>
              {dayFixtures.map((f) => (
                <FixtureRow key={f.id} fixture={f} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function FilterSelect({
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
        className="cursor-pointer appearance-none rounded-full glass px-4 py-2 pr-9 text-sm font-medium text-white outline-none hover:border-white/25 focus:ring-2 focus:ring-gold/40"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value} className="bg-navy-800">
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
