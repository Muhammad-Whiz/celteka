"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MapPin } from "lucide-react";
import { Logo } from "./logo";
import { NAV_LINKS, SITE } from "@/lib/site/content";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "mt-3 flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-500 sm:px-5",
            scrolled
              ? "glass border border-border/70 shadow-[0_8px_30px_-12px_rgba(28,60,45,0.25)]"
              : "border border-cream/15 bg-forest-deep/20 backdrop-blur-md",
          )}
        >
          <Link
            href="#top"
            className="flex items-center"
            aria-label="Celteka home"
          >
            <Logo
              className={scrolled ? "[&_span]:text-foreground" : "[&_span]:!text-cream"}
            />
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
                  scrolled
                    ? "text-foreground/70 hover:bg-secondary/60 hover:text-foreground"
                    : "text-cream/80 hover:bg-cream/15 hover:text-cream",
                )}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full bg-amber px-4 py-2 text-sm font-semibold text-forest-deep shadow-sm transition-all hover:bg-honey hover:shadow-md sm:inline-flex"
            >
              <MapPin className="h-4 w-4" />
              Visit
            </Link>
            <button
              onClick={() => setOpen((v) => !v)}
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors md:hidden",
                scrolled
                  ? "border-border bg-card/80 text-foreground"
                  : "border-cream/25 bg-cream/10 text-cream",
              )}
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="glass mt-2 overflow-hidden rounded-2xl border border-border/70 md:hidden"
            >
              <div className="flex flex-col p-2">
                {NAV_LINKS.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-4 py-3 text-base font-medium text-foreground/80 hover:bg-secondary/60"
                  >
                    {l.label}
                  </Link>
                ))}
                <Link
                  href={SITE.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-forest px-4 py-3 text-base font-semibold text-primary-foreground"
                >
                  <MapPin className="h-4 w-4" /> Visit on Maps
                </Link>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
