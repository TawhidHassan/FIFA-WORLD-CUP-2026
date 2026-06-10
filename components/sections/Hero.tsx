"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, MapPin, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Counter } from "@/components/Counter";
import { StadiumBackground } from "@/components/StadiumBackground";
import { STATS, TOURNAMENT } from "@/lib/data";

interface Dot {
  left: number;
  top: number;
  size: number;
  delay: number;
  dur: number;
  gold: boolean;
}

function Particles() {
  // Generated only on the client after mount so SSR and client markup match
  // (Math.random would otherwise differ between server and client → hydration error).
  const [dots, setDots] = useState<Dot[]>([]);

  useEffect(() => {
    setDots(
      Array.from({ length: 26 }).map(() => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 1 + Math.random() * 3,
        delay: Math.random() * 6,
        dur: 6 + Math.random() * 8,
        gold: Math.random() > 0.55,
      })),
    );
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((d, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${d.left}%`,
            top: `${d.top}%`,
            width: d.size,
            height: d.size,
            background: d.gold ? "#f5c542" : "#4f9dff",
            boxShadow: d.gold
              ? "0 0 12px 2px rgba(245,197,66,0.7)"
              : "0 0 12px 2px rgba(79,157,255,0.7)",
          }}
          animate={{ y: [0, -40, 0], opacity: [0, 1, 0] }}
          transition={{
            duration: d.dur,
            delay: d.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yTitle = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // pointer parallax
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      el.style.setProperty("--px", x.toFixed(3));
      el.style.setProperty("--py", y.toFixed(3));
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden"
      style={{ ["--px" as string]: 0, ["--py" as string]: 0 }}
    >
      {/* Stadium + pitch backdrop */}
      <StadiumBackground />
      <Particles />

      {/* Content */}
      <motion.div
        style={{ y: yTitle, opacity }}
        className="relative z-10 mx-auto max-w-5xl px-5 text-center"
      >
        <motion.span
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-white/80"
        >
          <Sparkles className="h-3.5 w-3.5 text-gold" />
          The 23rd FIFA World Cup
        </motion.span>

        <h1 className="font-display text-[clamp(3rem,13vw,9.5rem)] font-extrabold leading-[0.85] tracking-tight">
          <motion.span
            initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="block text-white"
          >
            FIFA WORLD CUP
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.55, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="gold-text block animate-shimmer bg-[length:200%_auto]"
          >
            2026
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="mx-auto mt-6 flex items-center justify-center gap-2 text-base font-medium text-white/70 sm:text-lg"
        >
          <MapPin className="h-4 w-4 text-electric" />
          {TOURNAMENT.hosts}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95, duration: 0.7 }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Button
            size="lg"
            data-scroll-to="#timeline"
            className="w-full sm:w-auto"
          >
            Explore Fixtures
          </Button>
          <Button
            size="lg"
            variant="ghost"
            data-scroll-to="#groups"
            className="w-full sm:w-auto"
          >
            View Groups
          </Button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7 }}
          className="mx-auto mt-10 grid max-w-2xl grid-cols-3 gap-3 sm:mt-14 sm:gap-5"
        >
          {[
            { n: STATS.teams, l: "Teams" },
            { n: STATS.groups, l: "Groups" },
            { n: STATS.matches, l: "Matches" },
          ].map((s) => (
            <div
              key={s.l}
              className="glass rounded-2xl px-3 py-5 sm:px-6"
            >
              <div className="gold-text font-display text-4xl font-extrabold sm:text-5xl">
                <Counter to={s.n} />
              </div>
              <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50 sm:text-xs">
                {s.l}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#countdown"
        data-scroll-to="#countdown"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-white/50"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.a>

      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-navy-950 to-transparent" />
    </section>
  );
}
