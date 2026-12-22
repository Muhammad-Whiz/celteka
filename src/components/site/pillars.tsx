"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sprout, Bus, Compass, ArrowUpRight } from "lucide-react";
import { PILLARS } from "@/lib/site/content";
import { Reveal } from "./motion";
import { cn } from "@/lib/utils";

const ICONS = { Sprout, Bus, Compass } as const;

const ACCENT: Record<
  string,
  { ring: string; chip: string; glow: string; text: string }
> = {
  amber: {
    ring: "group-hover:ring-amber/40",
    chip: "bg-amber/15 text-amber",
    glow: "group-hover:shadow-amber/25",
    text: "text-amber",
  },
  moss: {
    ring: "group-hover:ring-moss/40",
    chip: "bg-moss/15 text-moss",
    glow: "group-hover:shadow-moss/25",
    text: "text-moss",
  },
  forest: {
    ring: "group-hover:ring-forest/40",
    chip: "bg-forest/15 text-forest",
    glow: "group-hover:shadow-forest/25",
    text: "text-forest",
  },
};

export function Pillars() {
  return (
    <section
      id="pillars"
      className="relative bg-gradient-to-b from-background to-secondary/40 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-moss">
              <span className="h-px w-8 bg-moss" />
              What we gather
              <span className="h-px w-8 bg-moss" />
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="display text-4xl text-foreground sm:text-5xl lg:text-6xl">
              Three things, <span className="text-gradient-forest">one place.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 text-lg leading-relaxed text-foreground/70">
              A market for what's grown and made. A way to share the road. A map of
              Latvia worth wandering. Celteka braids them together.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {PILLARS.map((p, i) => {
            const Icon = ICONS[p.icon as keyof typeof ICONS];
            const accent = ACCENT[p.accent];
            return (
              <Reveal key={p.id} delay={i * 0.1}>
                <motion.a
                  href={`#${p.id}`}
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 280, damping: 22 }}
                  className={cn(
                    "group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-sm ring-1 ring-transparent transition-shadow",
                    accent.ring,
                    accent.glow,
                    "hover:shadow-2xl",
                  )}
                >
                  {/* image */}
                  <div className="relative h-52 overflow-hidden">
                    <Image
                      src={p.image}
                      alt={p.imageAlt}
                      fill
                      sizes="(min-width: 768px) 33vw, 90vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/70 via-forest-deep/10 to-transparent" />
                    <span
                      className={cn(
                        "absolute left-4 top-4 rounded-full px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-wider backdrop-blur",
                        accent.chip,
                      )}
                    >
                      {p.titleLv}
                    </span>
                    <span className="absolute right-4 top-4 font-serif text-2xl text-cream/90">
                      {p.index}
                    </span>
                    <div className="absolute bottom-4 left-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-cream/90 text-forest-deep shadow-lg">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  {/* body */}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif text-2xl text-foreground">
                        {p.title}
                      </h3>
                      <ArrowUpRight
                        className={cn(
                          "h-5 w-5 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
                          accent.text,
                        )}
                      />
                    </div>
                    <p className="mt-3 flex-1 text-[0.975rem] leading-relaxed text-foreground/70">
                      {p.description}
                    </p>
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
