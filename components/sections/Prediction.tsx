"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Award, Crown, Medal, RotateCcw, Target } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { TEAMS, getTeam } from "@/lib/data";

const STORAGE_KEY = "wc26-predictions";

const SORTED_TEAMS = [...TEAMS].sort((a, b) => a.name.localeCompare(b.name));

const STAR_PLAYERS = [
  { name: "Lionel Messi", team: "ARG" },
  { name: "Kylian Mbappé", team: "FRA" },
  { name: "Erling Haaland", team: "NOR" },
  { name: "Vinícius Júnior", team: "BRA" },
  { name: "Harry Kane", team: "ENG" },
  { name: "Lautaro Martínez", team: "ARG" },
  { name: "Cristiano Ronaldo", team: "POR" },
  { name: "Lamine Yamal", team: "ESP" },
  { name: "Jamal Musiala", team: "GER" },
  { name: "Cody Gakpo", team: "NED" },
  { name: "Christian Pulisic", team: "USA" },
  { name: "Mohamed Salah", team: "EGY" },
];

interface Predictions {
  champion: string;
  runnerUp: string;
  topScorer: string;
}

const EMPTY: Predictions = { champion: "", runnerUp: "", topScorer: "" };

export function Prediction() {
  const [p, setP] = useState<Predictions>(EMPTY);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setP({ ...EMPTY, ...JSON.parse(raw) });
    } catch {}
  }, []);

  useEffect(() => {
    if (p === EMPTY) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
    } catch {}
  }, [p]);

  const set = (k: keyof Predictions, v: string) => {
    setP((prev) => ({ ...prev, [k]: v }));
    setSaved(true);
    setTimeout(() => setSaved(false), 1400);
  };

  const reset = () => {
    setP(EMPTY);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
  };

  const champ = p.champion ? getTeam(p.champion) : null;
  const complete = p.champion && p.runnerUp && p.topScorer;

  return (
    <section id="predict" className="section-pad relative">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(245,197,66,0.1),transparent_55%)]" />
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Your Call"
          title="Make Your Prediction"
          subtitle="Pick your champion, runner-up and Golden Boot winner. Your picks are saved to this device."
        />

        <div className="mt-10 grid gap-4 sm:mt-14 sm:gap-6 lg:grid-cols-[1.3fr_1fr]">
          <Reveal className="space-y-4">
            <PickRow
              icon={<Crown className="h-5 w-5" />}
              label="Champion"
              accent="text-gold"
              value={p.champion}
              onChange={(v) => set("champion", v)}
              options={SORTED_TEAMS.map((t) => ({
                value: t.code,
                label: `${t.flag}  ${t.name}`,
              }))}
            />
            <PickRow
              icon={<Medal className="h-5 w-5" />}
              label="Runner-Up"
              accent="text-white/80"
              value={p.runnerUp}
              onChange={(v) => set("runnerUp", v)}
              options={SORTED_TEAMS.filter((t) => t.code !== p.champion).map(
                (t) => ({ value: t.code, label: `${t.flag}  ${t.name}` }),
              )}
            />
            <PickRow
              icon={<Target className="h-5 w-5" />}
              label="Top Scorer"
              accent="text-electric-400"
              value={p.topScorer}
              onChange={(v) => set("topScorer", v)}
              options={STAR_PLAYERS.map((s) => ({
                value: s.name,
                label: `${getTeam(s.team).flag}  ${s.name}`,
              }))}
            />

            <div className="flex items-center gap-3 pt-2">
              <Button variant="ghost" size="sm" onClick={reset}>
                <RotateCcw className="h-4 w-4" /> Reset
              </Button>
              <motion.span
                animate={{ opacity: saved ? 1 : 0 }}
                className="text-sm text-gold"
              >
                Saved ✓
              </motion.span>
            </div>
          </Reveal>

          {/* Trophy preview card */}
          <Reveal delay={0.1}>
            <div className="relative h-full overflow-hidden rounded-3xl glass-strong p-6">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold/20 blur-3xl" />
              <div className="relative flex h-full flex-col items-center justify-center text-center">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="text-7xl drop-shadow-[0_15px_30px_rgba(245,197,66,0.5)]"
                >
                  🏆
                </motion.div>
                {complete ? (
                  <div className="mt-5 space-y-3">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-white/40">
                        Your Champion
                      </p>
                      <p className="gold-text font-display text-3xl">
                        {champ?.flag} {champ?.name}
                      </p>
                    </div>
                    <div className="flex items-center justify-center gap-2 text-sm text-white/60">
                      <Award className="h-4 w-4 text-electric" />
                      Golden Boot: {p.topScorer}
                    </div>
                  </div>
                ) : (
                  <p className="mt-5 max-w-xs text-sm text-white/50">
                    Complete all three picks to lift the trophy. Who&apos;s your
                    World Cup 2026 winner?
                  </p>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function PickRow({
  icon,
  label,
  accent,
  value,
  onChange,
  options,
}: {
  icon: React.ReactNode;
  label: string;
  accent: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="flex items-center gap-4 rounded-2xl glass p-4">
      <span className={`grid h-11 w-11 place-items-center rounded-xl bg-white/5 ${accent}`}>
        {icon}
      </span>
      <div className="flex-1">
        <label className="text-xs font-semibold uppercase tracking-wider text-white/40">
          {label}
        </label>
        <div className="relative mt-1">
          <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full cursor-pointer appearance-none rounded-lg bg-navy-800/60 px-3 py-2 pr-9 text-base font-semibold text-white outline-none ring-1 ring-white/10 focus:ring-2 focus:ring-gold/40"
          >
            <option value="" className="bg-navy-800 text-white/50">
              Select…
            </option>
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
      </div>
    </div>
  );
}
