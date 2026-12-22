"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Bus, Users, Navigation, Clock } from "lucide-react";
import { IMAGES } from "@/lib/site/content";
import { Reveal, Parallax } from "./motion";

export function Transport() {
  return (
    <section
      id="transport"
      className="relative overflow-hidden bg-background py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: image with route overlay */}
          <div className="relative order-2 lg:order-1">
            <Parallax speed={0.06}>
              <div className="relative aspect-[5/6] overflow-hidden rounded-[2rem] shadow-2xl shadow-forest-deep/20 ring-1 ring-forest-deep/10 sm:aspect-[4/3] lg:aspect-[5/6]">
                <Image
                  src={IMAGES.road2}
                  alt="A rural Latvia countryside road through the forest"
                  fill
                  sizes="(min-width: 1024px) 45vw, 90vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/50 via-transparent to-forest-deep/20" />

                {/* Animated route line */}
                <svg
                  className="absolute inset-0 h-full w-full"
                  viewBox="0 0 400 480"
                  preserveAspectRatio="none"
                  fill="none"
                  aria-hidden
                >
                  <path
                    d="M40 440 C 120 380, 80 300, 180 260 S 320 180, 360 60"
                    stroke="var(--amber)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray="10 8"
                    className="animate-path-dash"
                    opacity="0.95"
                  />
                  <circle cx="40" cy="440" r="7" fill="var(--amber)" />
                  <circle cx="360" cy="60" r="7" fill="var(--cream)" stroke="var(--amber)" strokeWidth="3" />
                </svg>

                {/* floating stop card */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="absolute right-4 top-6 rounded-2xl border border-cream/25 bg-cream/90 px-4 py-3 shadow-xl backdrop-blur"
                >
                  <p className="text-[0.7rem] uppercase tracking-wider text-moss">
                    Next stop
                  </p>
                  <p className="font-serif text-lg text-forest-deep">Gaigalava</p>
                  <p className="text-xs text-foreground/60">in 6 min · 2 seats free</p>
                </motion.div>
              </div>
            </Parallax>
          </div>

          {/* Right: copy + feature list */}
          <div className="order-1 lg:order-2">
            <Reveal>
              <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-moss">
                <span className="h-px w-8 bg-moss" />
                02 · Shared Journeys
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="display text-4xl text-foreground sm:text-5xl lg:text-6xl">
                Every road,
                <br />
                <span className="text-gradient-forest">a shared one.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-foreground/80">
                Pull up routes from your nearest stop, then offer or join a private
                trip along the same road. Public transport and shared rides, side by
                side — so a village is never cut off and a seat never travels empty.
              </p>
            </Reveal>

            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {[
                {
                  icon: Bus,
                  title: "Live routes",
                  desc: "Every bus and route from the stops near you, in one glance.",
                },
                {
                  icon: Users,
                  title: "Shared seats",
                  desc: "Offer a ride or find one going the same way, ±5h of your time.",
                },
                {
                  icon: Navigation,
                  title: "Door-to-village",
                  desc: "Reach the farms and hamlets the timetable never reaches.",
                },
                {
                  icon: Clock,
                  title: "Private, by trust",
                  desc: "Your number is shown only to verified users who message you.",
                },
              ].map((f, i) => (
                <Reveal key={f.title} delay={0.15 + i * 0.06}>
                  <div className="group flex h-full gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sage/30 text-forest">
                      <f.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-serif text-base text-foreground">{f.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {f.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
