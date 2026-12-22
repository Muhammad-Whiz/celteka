"use client";

import Image from "next/image";
import { Reveal, Parallax } from "./motion";
import { IMAGES } from "@/lib/site/content";

export function Story() {
  return (
    <section id="story" className="relative overflow-hidden bg-background py-24 sm:py-32">
      {/* soft glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-sage/30 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-amber/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Image cluster */}
          <div className="relative lg:col-span-5">
            <Parallax speed={0.08} className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl shadow-forest-deep/20 ring-1 ring-forest-deep/10">
                <Image
                  src={IMAGES.plantPortrait}
                  alt="A broadleaf plantain (ceļteka) plant close up, green leaves"
                  fill
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/40 to-transparent" />
              </div>
            </Parallax>

            {/* floating caption card */}
            <Reveal
              delay={0.2}
              className="absolute -bottom-6 -right-2 max-w-[16rem] rounded-2xl border border-border bg-card/90 p-4 shadow-xl backdrop-blur sm:-right-8"
            >
              <p className="font-serif text-sm italic text-forest">
                “Lielā ceļteka”
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Greater plantain — the healing plant of every Latvian roadside.
              </p>
            </Reveal>
          </div>

          {/* Text */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-moss">
                <span className="h-px w-8 bg-moss" />
                The story
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="display max-w-2xl text-4xl text-foreground sm:text-5xl lg:text-6xl">
                One word. <span className="text-gradient-forest">Two paths.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-foreground/80">
                In Latvian, <em className="font-serif text-forest">ceļteka</em> is
                the plantain that grows along every road — stubborn, green, quietly
                useful. It is also the name we chose for a community that grows
                along Latvia's roads: a marketplace, a way to share journeys, and a
                way to find the country's quieter corners.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-foreground/80">
                Celteka gathers the local in one place — so the cheese from a
                farmstead near Madona, an empty seat on the road to Rīga, and a
                hidden lake in Latgale all find each other.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-9 flex flex-wrap gap-3">
                {[
                  { k: "Tirgus", v: "Market" },
                  { k: "Satiksme", v: "Shared journeys" },
                  { k: "Atklājumi", v: "Discovery" },
                ].map((t) => (
                  <div
                    key={t.k}
                    className="rounded-2xl border border-border bg-card px-5 py-3 shadow-sm"
                  >
                    <p className="font-serif text-base text-forest">{t.k}</p>
                    <p className="text-xs text-muted-foreground">{t.v}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
