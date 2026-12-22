"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, MapPin } from "lucide-react";
import { SITE, IMAGES } from "@/lib/site/content";

const REGIONS = [
  "Latgale",
  "Vidzeme",
  "Kurzeme",
  "Zemgale",
  "Sēlija",
  "Rīga",
  "Rēzekne",
  "Daugavpils",
];

export function Hero() {
  const [heroSrc, setHeroSrc] = React.useState(IMAGES.hero);

  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0">
        {/* Fallback forest */}
        <img
          src={IMAGES.forest1}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* Generated cinematic hero (swaps in; falls back gracefully) */}
        <img
          src={heroSrc}
          alt="A winding forest path through misty Latvian woodland at golden dawn"
          onError={() => setHeroSrc(IMAGES.forest2)}
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* Tonal grade */}
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/55 via-forest-deep/35 to-forest-deep/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/60 via-transparent to-amber/10" />
        {/* Warm vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 80% at 70% 30%, transparent 40%, rgba(20,40,30,0.55) 100%)",
          }}
        />
      </div>

      {/* Floating leaf marks */}
      <motion.div
        aria-hidden
        className="absolute right-[8%] top-[24%] hidden h-28 w-28 opacity-70 lg:block"
        animate={{ y: [0, -14, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      >
        <LeafGlyph className="h-full w-full text-amber/80" />
      </motion.div>
      <motion.div
        aria-hidden
        className="absolute left-[10%] top-[60%] hidden h-16 w-16 opacity-60 lg:block"
        animate={{ y: [0, 12, 0], rotate: [0, -8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <LeafGlyph className="h-full w-full text-sage/90" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-4 pb-28 pt-32 sm:px-6 lg:px-8 lg:pb-32">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-cream/25 bg-cream/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-cream backdrop-blur-md"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-amber" />
          {SITE.nameLv} · {SITE.location}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="display max-w-5xl text-cream"
        >
          <span className="block text-[15vw] leading-[0.92] sm:text-[12vw] lg:text-[9.5rem]">
            Celteka
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-6 max-w-2xl text-balance text-lg leading-relaxed text-cream/90 sm:text-xl"
        >
          {SITE.taglineLong}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.68 }}
          className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <Link
            href="#story"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-amber px-6 py-3.5 text-base font-semibold text-forest-deep shadow-lg shadow-amber/20 transition-all hover:bg-honey hover:shadow-xl"
          >
            Follow the path
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href={SITE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/30 bg-cream/5 px-6 py-3.5 text-base font-semibold text-cream backdrop-blur-md transition-all hover:bg-cream/15"
          >
            <MapPin className="h-4 w-4" />
            See on the map
          </Link>
        </motion.div>

        {/* Region marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-14 flex items-center gap-4 overflow-hidden border-t border-cream/15 pt-5"
        >
          <span className="shrink-0 text-xs uppercase tracking-[0.2em] text-cream/60">
            Connecting
          </span>
          <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="flex w-max animate-marquee gap-8">
              {[...REGIONS, ...REGIONS].map((r, i) => (
                <span
                  key={i}
                  className="flex items-center gap-8 whitespace-nowrap font-serif text-lg text-cream/75"
                >
                  {r}
                  <span className="h-1 w-1 rounded-full bg-amber/70" />
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-cream/70 lg:flex"
      >
        <span className="text-[0.7rem] uppercase tracking-[0.25em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        >
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}

function LeafGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden>
      <path
        d="M24 4C14 12 9 22 9 30c0 8 6 14 15 14s15-6 15-14C39 22 34 12 24 4Z"
        fill="currentColor"
      />
      <path
        d="M24 9C19 17 17 23 17 30c0 5 3 8 7 8.5C28 38 31 35 31 30c0-7-2-13-7-21Z"
        fill="var(--cream)"
        opacity="0.85"
      />
    </svg>
  );
}
