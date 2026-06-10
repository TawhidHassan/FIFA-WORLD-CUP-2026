"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { FIXTURES, TOURNAMENT, getTeam } from "@/lib/data";
import { fixtureKickoff, parseDate, to12h } from "@/lib/utils";
import type { Fixture } from "@/lib/types";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function diff(targetMs: number, nowMs: number): TimeLeft {
  const ms = Math.max(0, targetMs - nowMs);
  return {
    days: Math.floor(ms / 86_400_000),
    hours: Math.floor((ms / 3_600_000) % 24),
    minutes: Math.floor((ms / 60_000) % 60),
    seconds: Math.floor((ms / 1000) % 60),
  };
}

/** Every fixture sorted by its real kickoff instant, earliest first. */
const SCHEDULE: Fixture[] = [...FIXTURES].sort(
  (a, b) => fixtureKickoff(a).getTime() - fixtureKickoff(b).getTime(),
);

/** The next fixture that has not kicked off yet, or null once they all have. */
function nextFixture(nowMs: number): Fixture | null {
  return SCHEDULE.find((f) => fixtureKickoff(f).getTime() > nowMs) ?? null;
}

function FlipUnit({ value, label }: { value: number; label: string }) {
  const text = String(value).padStart(2, "0");
  return (
    <div className="flex flex-col items-center gap-2 sm:gap-3">
      <div className="flip-card relative h-[4.25rem] w-[3.1rem] overflow-hidden rounded-xl glass-strong xs:w-14 sm:h-28 sm:w-24 sm:rounded-2xl md:h-32 md:w-28">
        <div className="absolute inset-x-0 top-1/2 z-20 h-px bg-black/40" />
        <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={text}
            initial={{ rotateX: -90, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            exit={{ rotateX: 90, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 grid place-items-center font-display text-3xl font-extrabold tabular-nums text-white sm:text-6xl md:text-7xl [transform-style:preserve-3d]"
          >
            {text}
          </motion.span>
        </AnimatePresence>
        <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/[0.07] to-transparent" />
      </div>
      <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/45 sm:text-xs">
        {label}
      </span>
    </div>
  );
}

export function Countdown() {
  // null until mounted so server and first client render match (no hydration gap).
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  // Before mount, fall back to the very first match on the schedule.
  const upcoming = now == null ? SCHEDULE[0] : nextFixture(now);
  const allDone = now != null && upcoming == null;

  const left =
    upcoming != null
      ? diff(fixtureKickoff(upcoming).getTime(), now ?? 0)
      : null;

  const units = [
    { value: left?.days ?? 0, label: "Days" },
    { value: left?.hours ?? 0, label: "Hours" },
    { value: left?.minutes ?? 0, label: "Minutes" },
    { value: left?.seconds ?? 0, label: "Seconds" },
  ];

  const home = upcoming ? getTeam(upcoming.homeCode) : null;
  const away = upcoming ? getTeam(upcoming.awayCode) : null;
  const when = upcoming ? parseDate(upcoming.date) : null;

  const subtitle =
    home && away && when && upcoming
      ? `Time remaining until the next match — ${home.name} vs ${away.name} on ${when.full} at ${to12h(upcoming.time)} (BST).`
      : "Every group-stage match of the FIFA World Cup 2026 has kicked off.";

  return (
    <section id="countdown" className="section-pad relative">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_50%,rgba(46,139,255,0.1),transparent_60%)]" />
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow={allDone ? "Underway" : "Kickoff"}
          title={allDone ? "The tournament is live" : "The countdown is on"}
          subtitle={subtitle}
        />

        <Reveal delay={0.1} className="mt-10 sm:mt-14">
          {allDone ? (
            <div className="grid place-items-center rounded-3xl glass-strong py-16">
              <span className="animate-pulse-glow gold-text font-display text-5xl font-extrabold sm:text-7xl">
                IT&apos;S LIVE
              </span>
              <p className="mt-3 text-white/60">
                Every group-stage match is underway — knockouts next!
              </p>
            </div>
          ) : (
            <div className="flex items-end justify-center gap-1 sm:gap-5">
              {units.map((u, i) => (
                <div key={u.label} className="flex items-end gap-1 sm:gap-5">
                  <FlipUnit value={u.value} label={u.label} />
                  {i < units.length - 1 && (
                    <span className="mb-8 font-display text-2xl text-gold/40 sm:mb-12 sm:text-5xl">
                      :
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </Reveal>

        <Reveal delay={0.2} className="mt-10 text-center">
          <span className="inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 text-sm text-white/70">
            <span className="h-2 w-2 animate-pulse rounded-full bg-gold" />
            10 June 2026 · Group Stage begins · Final on {TOURNAMENT.finalLabel}
          </span>
        </Reveal>
      </div>
    </section>
  );
}
