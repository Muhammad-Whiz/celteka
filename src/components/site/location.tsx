"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation, ExternalLink, Clock, Compass } from "lucide-react";
import { SITE } from "@/lib/site/content";
import { Reveal } from "./motion";

export function Location() {
  const embedSrc = `https://maps.google.com/maps?q=${SITE.coords.lat},${SITE.coords.lng}&z=14&output=embed`;

  return (
    <section
      id="location"
      className="relative overflow-hidden bg-secondary/40 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-moss">
              <span className="h-px w-8 bg-moss" />
              Find us
              <span className="h-px w-8 bg-moss" />
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="display text-4xl text-foreground sm:text-5xl lg:text-6xl">
              Where the path <span className="text-gradient-forest">begins.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 text-lg leading-relaxed text-foreground/70">
              Rooted in the Latgale region of Latvia — the lakeland east of Rīga,
              where the roads are quieter and the welcome is warmer.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          {/* Map */}
          <Reveal className="lg:col-span-7">
            <div className="relative h-80 overflow-hidden rounded-[1.75rem] border border-border shadow-xl lg:h-full lg:min-h-[26rem]">
              <iframe
                title="Celteka location on Google Maps"
                src={embedSrc}
                className="absolute inset-0 h-full w-full"
                style={{ border: 0, filter: "saturate(1.05) contrast(1.02)" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <div className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-forest-deep/10" />
            </div>
          </Reveal>

          {/* Details */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <motion.div
              whileHover={{ y: -3 }}
              className="flex h-full flex-col justify-between gap-6 rounded-[1.75rem] border border-border bg-card p-7 shadow-sm"
            >
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-forest/10 text-forest">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Location
                    </p>
                    <p className="font-serif text-lg text-foreground">
                      {SITE.location}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Madona novads · Vidzeme
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber/15 text-amber">
                    <Compass className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Coordinates
                    </p>
                    <p className="font-mono text-base text-foreground">
                      {SITE.coords.lat.toFixed(4)}° N,{" "}
                      {SITE.coords.lng.toFixed(4)}° E
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-moss/20 text-moss">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Best to visit
                    </p>
                    <p className="text-base text-foreground">
                      May – September
                    </p>
                    <p className="text-sm text-muted-foreground">
                      For markets, berry season & golden forest light
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={SITE.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-forest-deep hover:shadow-md"
                >
                  <Navigation className="h-4 w-4" />
                  Open in Google Maps
                </a>
                <a
                  href={SITE.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
                >
                  <ExternalLink className="h-4 w-4" />
                  Directions
                </a>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
