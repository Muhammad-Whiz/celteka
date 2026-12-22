"use client";

import { STATS } from "@/lib/site/content";
import { Reveal, Counter } from "./motion";

export function Stats() {
  return (
    <section className="relative bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="flex h-full flex-col items-center justify-center bg-card p-6 text-center sm:p-8">
                <p className="display text-4xl text-forest sm:text-5xl lg:text-6xl">
                  <Counter to={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-3 text-sm font-semibold text-foreground sm:text-base">
                  {s.label}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{s.sub}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
