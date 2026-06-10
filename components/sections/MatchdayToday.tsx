"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, Radio } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { TeamFlag } from "@/components/TeamFlag";
import { FIXTURES, getTeam } from "@/lib/data";
import { fixtureKickoff, parseDate, to12h, cn } from "@/lib/utils";
import type { Fixture } from "@/lib/types";

/** A match is considered "live" for this long after kickoff (~90min + breaks). */
const LIVE_WINDOW_MS = 120 * 60 * 1000;
type Status = "live" | "finished" | "upcoming";

/** Calendar date (YYYY-MM-DD) of an instant in Bangladesh time — the poster's zone. */
function bstDate(ms: number): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(ms);
}

function statusOf(f: Fixture, nowMs: number): Status {
  const k = fixtureKickoff(f).getTime();
  if (nowMs < k) return "upcoming";
  if (nowMs < k + LIVE_WINDOW_MS) return "live";
  return "finished";
}

function StatusPill({ status, time }: { status: Status; time: string }) {
  if (status === "live") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/15 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-red-400 ring-1 ring-red-500/40">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
        </span>
        Live
      </span>
    );
  }
  if (status === "finished") {
    return (
      <span className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white/45 ring-1 ring-white/10">
        Full&nbsp;Time
      </span>
    );
  }
  return (
    <span className="rounded-full bg-electric/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-electric-400 ring-1 ring-electric/30">
      {to12h(time)}
    </span>
  );
}

function MatchCard({
  f,
  status,
  index,
}: {
  f: Fixture;
  status: Status;
  index: number;
}) {
  const home = getTeam(f.homeCode);
  const away = getTeam(f.awayCode);
  const live = status === "live";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "relative overflow-hidden rounded-2xl p-4 sm:p-5",
        live
          ? "glass-strong ring-1 ring-red-500/40"
          : "glass ring-1 ring-white/10",
      )}
    >
      {live && (
        <div className="absolute inset-0 -z-10 animate-pulse bg-[radial-gradient(ellipse_at_50%_0%,rgba(239,68,68,0.16),transparent_70%)]" />
      )}

      <div className="mb-3 flex items-center justify-between">
        <span className="rounded-md bg-gold/10 px-2 py-0.5 text-[10px] font-bold text-gold">
          GRP {f.group}
        </span>
        <StatusPill status={status} time={f.time} />
      </div>

      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-1 items-center gap-2.5">
          <TeamFlag flag={home.flag} size="md" />
          <span className="truncate font-semibold sm:text-lg">{home.name}</span>
        </div>
        <span className="shrink-0 font-display text-sm text-white/30">VS</span>
        <div className="flex flex-1 items-center justify-end gap-2.5 text-right">
          <span className="truncate font-semibold sm:text-lg">{away.name}</span>
          <TeamFlag flag={away.flag} size="md" />
        </div>
      </div>
    </motion.div>
  );
}

export function MatchdayToday() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  // Match the schedule's calendar day (BST) against "now" in BST.
  const today = now == null ? null : bstDate(now);
  const todays =
    now == null || today == null
      ? []
      : FIXTURES.filter((f) => bstDate(fixtureKickoff(f).getTime()) === today).sort(
          (a, b) => fixtureKickoff(a).getTime() - fixtureKickoff(b).getTime(),
        );

  const liveCount =
    now == null ? 0 : todays.filter((f) => statusOf(f, now) === "live").length;

  // When nothing is scheduled today, fall back to the next upcoming fixture.
  const nextUp =
    now != null && todays.length === 0
      ? [...FIXTURES]
          .sort((a, b) => fixtureKickoff(a).getTime() - fixtureKickoff(b).getTime())
          .find((f) => fixtureKickoff(f).getTime() > now) ?? null
      : null;

  const heading = parseDate(today ?? "2026-06-10");

  return (
    <section id="today" className="section-pad relative">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(245,197,66,0.07),transparent_55%)]" />
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow={
            liveCount > 0
              ? `${liveCount} Live Now`
              : todays.length > 0
                ? "Matchday"
                : "Up Next"
          }
          title={liveCount > 0 ? "Live right now" : "Today's matches"}
          subtitle={
            now == null
              ? "Checking the schedule…"
              : todays.length > 0
                ? `${todays.length} ${todays.length === 1 ? "match" : "matches"} on ${heading.full} (Bangladesh time).`
                : "No matches scheduled today — here's what's coming up next."
          }
        />

        <Reveal delay={0.1} className="mt-10 sm:mt-12">
          {now == null ? (
            <div className="grid gap-3 sm:gap-4">
              {[0, 1].map((i) => (
                <div
                  key={i}
                  className="h-[104px] animate-pulse rounded-2xl glass"
                />
              ))}
            </div>
          ) : todays.length > 0 ? (
            <div className="grid gap-3 sm:gap-4">
              {todays.map((f, i) => (
                <MatchCard key={f.id} f={f} status={statusOf(f, now)} index={i} />
              ))}
            </div>
          ) : nextUp ? (
            <div className="grid gap-3">
              <p className="flex items-center justify-center gap-2 text-sm text-white/50">
                <CalendarDays className="h-4 w-4 text-gold" />
                {parseDate(nextUp.date).full} · {to12h(nextUp.time)} BST
              </p>
              <MatchCard f={nextUp} status="upcoming" index={0} />
            </div>
          ) : (
            <div className="grid place-items-center rounded-2xl glass py-12 text-center">
              <Radio className="mb-3 h-6 w-6 text-gold" />
              <p className="text-white/60">
                The group stage is complete — on to the knockouts!
              </p>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
