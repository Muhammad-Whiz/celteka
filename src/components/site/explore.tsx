"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EXPLORE_PLACES } from "@/lib/site/content";
import { Reveal } from "./motion";

export function Explore() {
  return (
    <section
      id="explore"
      className="relative bg-gradient-to-b from-secondary/40 to-background py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Reveal>
              <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-moss">
                <span className="h-px w-8 bg-moss" />
                03 · Discover Latvia
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="display max-w-2xl text-4xl text-foreground sm:text-5xl lg:text-6xl">
                The Latvia a local
                <span className="text-gradient-forest"> points you to.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-base leading-relaxed text-foreground/70">
              Not the postcards — the real ones. The lake no sign mentions, the
              potter who opens his door on Thursdays, the farm that ages its cheese
              in the cellar.
            </p>
          </Reveal>
        </div>

        {/* Editorial gallery */}
        <div className="mt-14 grid gap-5 md:grid-cols-12">
          {EXPLORE_PLACES.map((p, i) => {
            const span =
              i === 0
                ? "md:col-span-7 md:row-span-2"
                : i === 1
                  ? "md:col-span-5"
                  : "md:col-span-5";
            const height = i === 0 ? "h-80 md:h-full" : "h-64";
            return (
              <Reveal key={p.name} delay={i * 0.1} className={span}>
                <motion.a
                  href="#location"
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 280, damping: 22 }}
                  className={`group relative block overflow-hidden rounded-[1.75rem] ring-1 ring-forest-deep/10 ${height}`}
                >
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="(min-width: 768px) 58vw, 90vw"
                    className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/15 to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-amber">
                      {p.region}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl text-cream sm:text-3xl">
                      {p.name}
                    </h3>
                    <p className="mt-1.5 max-w-md text-sm text-cream/75">{p.note}</p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-cream">
                      Wander there
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </motion.a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
