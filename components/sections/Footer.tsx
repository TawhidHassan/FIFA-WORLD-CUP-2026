"use client";

import { motion } from "framer-motion";
import { Facebook, Instagram, Trophy, Twitter, Youtube } from "lucide-react";
import { STATS, TOURNAMENT } from "@/lib/data";

const SOCIALS = [
  { Icon: Twitter, label: "Twitter", href: "#" },
  { Icon: Instagram, label: "Instagram", href: "#" },
  { Icon: Facebook, label: "Facebook", href: "#" },
  { Icon: Youtube, label: "YouTube", href: "#" },
];

const NAV = [
  { label: "Countdown", to: "#countdown" },
  { label: "Groups", to: "#groups" },
  { label: "Fixtures", to: "#timeline" },
  { label: "Calendar", to: "#calendar" },
  { label: "Teams", to: "#teams" },
  { label: "Predict", to: "#predict" },
  { label: "Hosts", to: "#hosts" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 pt-16 sm:pt-24">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_120%,rgba(245,197,66,0.18),transparent_60%)]" />

      {/* Giant brand wordmark */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="px-5 text-center"
      >
        <div className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-full bg-gradient-to-b from-gold-400 to-gold-600 text-navy-950 shadow-xl shadow-gold/30">
          <Trophy className="h-8 w-8" />
        </div>
        <h2 className="gold-text font-display text-[clamp(2.5rem,11vw,9rem)] font-extrabold leading-none">
          WORLD CUP 2026
        </h2>
        <p className="mt-4 text-white/55">{TOURNAMENT.hosts}</p>
      </motion.div>

      <div className="mx-auto mt-10 max-w-6xl px-5 sm:mt-16">
        <div className="flex flex-col items-center gap-8 border-y border-white/10 py-8 md:flex-row md:justify-between">
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {NAV.map((n) => (
              <a
                key={n.to}
                href={n.to}
                data-scroll-to={n.to}
                className="text-sm text-white/55 transition-colors hover:text-gold"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <div className="flex gap-3">
            {SOCIALS.map(({ Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full glass text-white/70 transition-all hover:-translate-y-1 hover:border-gold/40 hover:text-gold"
              >
                <Icon className="h-4.5 w-4.5" />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 py-8 text-center text-xs text-white/40 sm:flex-row sm:text-left">
          <p>
            {STATS.teams} teams · {STATS.groups} groups · {STATS.matches}{" "}
            group-stage matches
          </p>
          <p>
            © 2026 World Cup 2026 — a fan-made experience. Not affiliated with
            FIFA.
          </p>
        </div>
      </div>
    </footer>
  );
}
