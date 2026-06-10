"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Trophy, X } from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { label: "Today", to: "#today" },
  { label: "Countdown", to: "#countdown" },
  { label: "Groups", to: "#groups" },
  { label: "Fixtures", to: "#timeline" },
  { label: "Calendar", to: "#calendar" },
  { label: "Teams", to: "#teams" },
  { label: "Predict", to: "#predict" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "py-2" : "py-4",
      )}
    >
      <nav
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 sm:px-5",
          scrolled
            ? "glass-strong mx-3 shadow-2xl shadow-black/40 sm:mx-6"
            : "mx-3 border border-transparent bg-transparent sm:mx-6",
        )}
      >
        <a
          href="#hero"
          data-scroll-to="#hero"
          className="flex items-center gap-2.5 font-display text-base font-extrabold tracking-tight"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-b from-gold-400 to-gold-600 text-navy-950 shadow-lg shadow-gold/30">
            <Trophy className="h-5 w-5" />
          </span>
          <span>
            WC<span className="gold-text">26</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.to}
              href={l.to}
              data-scroll-to={l.to}
              className="rounded-full px-4 py-2 text-sm font-medium text-white/70 transition-colors hover:bg-white/5 hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </div>

        <a
          href="#timeline"
          data-scroll-to="#timeline"
          className="hidden rounded-full bg-gradient-to-b from-gold-400 to-gold-600 px-5 py-2.5 text-sm font-semibold text-navy-950 shadow-lg shadow-gold/30 transition-transform hover:-translate-y-0.5 md:inline-flex"
        >
          View Fixtures
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-full glass md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass-strong mx-3 mt-2 overflow-hidden rounded-3xl p-3 md:hidden"
          >
            {LINKS.map((l) => (
              <a
                key={l.to}
                href={l.to}
                data-scroll-to={l.to}
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-4 py-3 text-sm font-medium text-white/80 transition-colors hover:bg-white/5"
              >
                {l.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
