"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { TeamFlag } from "@/components/TeamFlag";
import { FixtureRow } from "@/components/FixtureRow";
import { TEAMS, fixturesByTeam } from "@/lib/data";
import type { Team } from "@/lib/types";

const SUGGESTIONS = ["Brazil", "Argentina", "France", "Spain", "USA", "Germany"];

export function FixtureSearch() {
  const [q, setQ] = useState("");

  const matches: Team[] = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return [];
    return TEAMS.filter(
      (t) =>
        t.name.toLowerCase().includes(s) ||
        t.code.toLowerCase().includes(s) ||
        ("united states".includes(s) && t.code === "USA"),
    ).slice(0, 4);
  }, [q]);

  return (
    <section id="search" className="section-pad relative">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Find your nation"
          title="Fixture Search"
          subtitle="Search any of the 48 nations to instantly see their group and full match schedule."
        />

        <Reveal delay={0.1} className="mt-8 sm:mt-12">
          <div className="relative">
            <Search className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-white/40" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Try “Brazil”, “FRA”, “Japan”…"
              className="w-full rounded-2xl glass-strong py-4 pl-14 pr-5 text-lg outline-none transition-all placeholder:text-white/35 focus:border-gold/40 focus:ring-2 focus:ring-gold/30"
            />
          </div>

          {!q && (
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => setQ(s)}
                  className="rounded-full bg-white/5 px-3.5 py-1.5 text-sm text-white/60 ring-1 ring-white/10 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </Reveal>

        <div className="mt-8 space-y-6">
          <AnimatePresence mode="popLayout">
            {matches.map((t) => {
              const fx = fixturesByTeam(t.code).sort((a, b) =>
                a.date.localeCompare(b.date),
              );
              return (
                <motion.div
                  key={t.code}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.4 }}
                  className="overflow-hidden rounded-3xl glass"
                >
                  <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] p-5">
                    <div className="flex items-center gap-3">
                      <TeamFlag flag={t.flag} size="lg" />
                      <div>
                        <div className="font-display text-2xl">{t.name}</div>
                        <div className="text-xs text-white/45">{t.code}</div>
                      </div>
                    </div>
                    <span className="rounded-full bg-gradient-to-b from-gold-400 to-gold-600 px-4 py-1.5 text-sm font-bold text-navy-950">
                      Group {t.group}
                    </span>
                  </div>
                  <div className="space-y-2 p-4">
                    {fx.map((f) => (
                      <FixtureRow key={f.id} fixture={f} />
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {q && matches.length === 0 && (
            <p className="py-8 text-center text-white/50">
              No nation matches “{q}”. Try another country.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
