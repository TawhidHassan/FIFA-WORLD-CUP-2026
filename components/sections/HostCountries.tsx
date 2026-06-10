"use client";

import { motion } from "framer-motion";
import { Building2, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { RevealGroup, revealItem } from "@/components/Reveal";
import { Counter } from "@/components/Counter";
import { HOST_COUNTRIES } from "@/lib/data";

export function HostCountries() {
  return (
    <section id="hosts" className="section-pad relative">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Three Nations, One Tournament"
          title="Host Countries"
          subtitle="For the first time in history, the FIFA World Cup is co-hosted by three nations across North America."
        />

        <RevealGroup
          stagger={0.12}
          className="mt-10 grid gap-4 sm:mt-14 sm:gap-6 md:grid-cols-3"
        >
          {HOST_COUNTRIES.map((h) => (
            <motion.div
              key={h.iso}
              variants={revealItem}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-3xl glass p-7 transition-colors hover:border-gold/40"
            >
              <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gold/10 blur-3xl transition-opacity duration-500 group-hover:bg-gold/20" />
              <div className="relative">
                <span className="text-6xl drop-shadow-lg">{h.flag}</span>
                <h3 className="mt-4 font-display text-3xl tracking-wide">
                  {h.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">
                  {h.blurb}
                </p>

                <div className="mt-6 flex items-center gap-6 border-t border-white/10 pt-5">
                  <div>
                    <div className="gold-text font-display text-3xl">
                      <Counter to={h.cities} />
                    </div>
                    <div className="flex items-center gap-1 text-[11px] uppercase tracking-wider text-white/40">
                      <MapPin className="h-3 w-3" /> Host Cities
                    </div>
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 truncate font-semibold text-white">
                      <Building2 className="h-4 w-4 shrink-0 text-electric" />
                      {h.venue}
                    </div>
                    <div className="text-[11px] uppercase tracking-wider text-white/40">
                      Marquee Venue
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
