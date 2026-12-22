"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingBasket, ArrowRight } from "lucide-react";
import { MARKET_HIGHLIGHTS, IMAGES } from "@/lib/site/content";
import { Reveal, Parallax } from "./motion";

export function Market() {
  return (
    <section
      id="market"
      className="relative overflow-hidden bg-forest-deep py-24 text-cream sm:py-32"
    >
      {/* texture */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(60% 50% at 80% 10%, rgba(212,160,23,0.25), transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-amber">
                <span className="h-px w-8 bg-amber" />
                01 · The Market
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="display text-4xl text-cream sm:text-5xl lg:text-6xl">
                What the land
                <br />
                <span className="text-amber">offers this week.</span>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <p className="text-lg leading-relaxed text-cream/75">
                A marketplace without middlemen — where a grandmother's cheese, a
                beekeeper's honey and a young potter's bowls sit side by side. Buy
                directly, arrange a pickup along a shared route, or taste before you
                take home.
              </p>
            </Reveal>
          </div>
        </div>

        {/* feature row */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {MARKET_HIGHLIGHTS.map((h, i) => (
            <Reveal key={h.title} delay={i * 0.1}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                className="group relative h-full overflow-hidden rounded-3xl border border-cream/15 bg-cream/5 backdrop-blur-sm"
              >
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={h.image}
                    alt={h.title}
                    fill
                    sizes="(min-width: 768px) 33vw, 90vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/80 to-transparent" />
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-xl text-cream">{h.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream/70">
                    {h.desc}
                  </p>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>

        {/* wide feature image */}
        <Reveal delay={0.1}>
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="relative lg:col-span-8">
              <Parallax speed={0.05}>
                <div className="relative aspect-[16/9] overflow-hidden rounded-3xl ring-1 ring-cream/15">
                  <Image
                    src={IMAGES.marketWide}
                    alt="Latvian farmers market with fresh local produce"
                    fill
                    sizes="(min-width: 1024px) 66vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/60 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                    <div>
                      <p className="font-serif text-2xl text-cream">
                        Tirgus dienas
                      </p>
                      <p className="text-sm text-cream/70">Market days, every week</p>
                    </div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-amber px-4 py-2 text-sm font-semibold text-forest-deep">
                      <ShoppingBasket className="h-4 w-4" /> Browse
                    </span>
                  </div>
                </div>
              </Parallax>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-cream/15 bg-cream/5 p-6 lg:col-span-4">
              <div>
                <p className="font-serif text-xl text-cream">Direct from the maker</p>
                <p className="mt-3 text-sm leading-relaxed text-cream/70">
                  No warehouse, no warehouse prices. You meet the people behind the
                  product — and the road to them is often the best part.
                </p>
              </div>
              <ul className="mt-6 space-y-3 text-sm">
                {[
                  "Cellar cheese & dairy",
                  "Wild mushrooms & berries",
                  "Honey, mead & preserves",
                  "Textiles, ceramics & wood",
                ].map((x) => (
                  <li key={x} className="flex items-center gap-3 text-cream/85">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber" />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <a
            href="#explore"
            className="group mt-10 inline-flex items-center gap-2 text-sm font-semibold text-amber"
          >
            See how it reaches the road
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
