"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Leaf } from "lucide-react";
import { PLANT_FACTS, IMAGES } from "@/lib/site/content";
import { Reveal, Parallax } from "./motion";

export function PlantStory() {
  return (
    <section
      id="plant"
      className="relative overflow-hidden bg-forest-deep py-24 text-cream sm:py-32"
    >
      {/* parallax bg image */}
      <Parallax speed={0.12} className="absolute inset-0 -z-0">
        <div className="relative h-[120%] w-full">
          <img
            src={IMAGES.plantWide}
            alt=""
            aria-hidden
            className="h-full w-full object-cover opacity-30"
          />
        </div>
      </Parallax>
      <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/85 via-forest-deep/75 to-forest-deep/95" />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(70% 60% at 20% 20%, rgba(212,160,23,0.18), transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Text */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-amber">
                <Leaf className="h-4 w-4" />
                The plant behind the name
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="display text-4xl text-cream sm:text-5xl lg:text-6xl">
                A green companion
                <br />
                <span className="text-amber">on every road.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-cream/80">
                <em className="font-serif">Plantago major</em> — in Latvian,{" "}
                <em className="font-serif text-amber">lielā ceļteka</em> — is the
                broadleaf plantain you've probably stepped over a thousand times
                without noticing. It grows wherever feet and wheels pass, mends the
                soil, and has soothed wounds for as long as people have lived here.
                We borrowed its name because it stands for everything Celteka wants
                to be.
              </p>
            </Reveal>

            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              {PLANT_FACTS.map((f, i) => (
                <Reveal key={f.title} delay={0.18 + i * 0.08}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="h-full rounded-2xl border border-cream/15 bg-cream/5 p-5 backdrop-blur-sm"
                  >
                    <p className="font-serif text-lg text-amber">{f.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-cream/75">
                      {f.desc}
                    </p>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="relative">
                <div className="relative aspect-square overflow-hidden rounded-[2rem] ring-1 ring-cream/20 shadow-2xl">
                  <Image
                    src={IMAGES.plantSquare}
                    alt="Plantago major, the broadleaf plantain — ceļteka — close up"
                    fill
                    sizes="(min-width: 1024px) 40vw, 90vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/50 to-transparent" />
                </div>
                {/* Latin name plate */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                  className="absolute -bottom-5 -left-3 rounded-2xl bg-amber px-5 py-3 text-forest-deep shadow-xl"
                >
                  <p className="font-serif text-base italic">Plantago major</p>
                  <p className="text-xs font-medium">Lielā ceļteka</p>
                </motion.div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
