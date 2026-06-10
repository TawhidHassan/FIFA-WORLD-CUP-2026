"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Trophy } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { FORMAT_PHASES } from "@/lib/data";

export function TournamentFormat() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="format" className="section-pad relative">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Road to the Final"
          title="Tournament Format"
          subtitle="A brand-new 48-team format. From 12 groups to a single champion in New York / New Jersey."
        />

        <div ref={ref} className="relative mt-10 pl-2 sm:mt-16">
          {/* track */}
          <div className="absolute left-[27px] top-4 h-[calc(100%-2rem)] w-1 -translate-x-1/2 rounded-full bg-white/10" />
          <motion.div
            style={{ height }}
            className="absolute left-[27px] top-4 w-1 -translate-x-1/2 rounded-full bg-gradient-to-b from-gold-400 to-electric-500 shadow-[0_0_20px_rgba(245,197,66,0.5)]"
          />

          <div className="space-y-6">
            {FORMAT_PHASES.map((p, i) => {
              const isFinal = p.phase === "Final";
              return (
                <motion.div
                  key={p.phase}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative flex items-center gap-5 pl-16"
                >
                  {/* node */}
                  <span
                    className={
                      "absolute left-[27px] grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full ring-4 ring-navy-950 " +
                      (isFinal
                        ? "bg-gradient-to-b from-gold-400 to-gold-600 text-navy-950"
                        : "bg-electric text-white")
                    }
                  >
                    {isFinal ? (
                      <Trophy className="h-4 w-4" />
                    ) : (
                      <span className="text-xs font-bold">{i + 1}</span>
                    )}
                  </span>

                  <div
                    className={
                      "flex-1 overflow-hidden rounded-2xl p-5 transition-transform hover:scale-[1.01] " +
                      (isFinal
                        ? "glass-strong ring-1 ring-gold/40 glow-gold"
                        : "glass")
                    }
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3
                        className={
                          "font-display text-2xl " +
                          (isFinal ? "gold-text" : "text-white")
                        }
                      >
                        {p.phase}
                      </h3>
                      <span className="shrink-0 rounded-full bg-white/5 px-3 py-1 text-xs font-bold text-white/60">
                        {p.teams} {p.teams === 2 ? "finalists" : "teams"}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-white/50">{p.note}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
