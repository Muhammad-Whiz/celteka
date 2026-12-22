"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { Reveal } from "./motion";

export function CTA() {
  return (
    <section className="relative overflow-hidden bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-forest-deep via-forest to-moss px-6 py-16 text-center shadow-2xl shadow-forest-deep/30 sm:px-12 sm:py-20">
            {/* glow + texture */}
            <div
              aria-hidden
              className="absolute inset-0 opacity-60"
              style={{
                background:
                  "radial-gradient(60% 60% at 70% 20%, rgba(212,160,23,0.35), transparent 60%), radial-gradient(50% 50% at 10% 90%, rgba(255,255,255,0.08), transparent 60%)",
              }}
            />
            <div
              aria-hidden
              className="paper-grain absolute inset-0 opacity-40 mix-blend-overlay"
            />

            <div className="relative">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-5 inline-flex items-center gap-2 rounded-full border border-cream/25 bg-cream/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-cream backdrop-blur"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-amber" />
                Join the community
              </motion.p>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.08 }}
                className="display mx-auto max-w-3xl text-balance text-4xl text-cream sm:text-5xl lg:text-6xl"
              >
                Walk the road.
                <br />
                <span className="text-amber">Grow where it leads.</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.16 }}
                className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-cream/85"
              >
                Whether you grow, make, drive or wander — there's a place for you
                on the path. Sign up for early access and the first market days.
              </motion.p>

              <motion.form
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.24 }}
                onSubmit={(e) => e.preventDefault()}
                className="mx-auto mt-9 flex w-full max-w-md flex-col gap-3 sm:flex-row"
              >
                <div className="relative flex-1">
                  <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-cream/60" />
                  <input
                    type="email"
                    required
                    placeholder="your@email.lv"
                    className="h-12 w-full rounded-full border border-cream/25 bg-cream/10 pl-11 pr-4 text-sm text-cream placeholder:text-cream/50 backdrop-blur focus:border-amber focus:outline-none focus:ring-2 focus:ring-amber/40"
                  />
                </div>
                <button
                  type="submit"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-amber px-6 text-sm font-semibold text-forest-deep shadow-lg transition-all hover:bg-honey"
                >
                  Join
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </motion.form>

              <p className="mt-4 text-xs text-cream/60">
                No spam — just a letter when the market opens.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export { CTA as default };
