"use client";

import Link from "next/link";
import { Logo } from "./logo";
import { NAV_LINKS, SITE } from "@/lib/site/content";
import { MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-forest-deep text-cream">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-5">
            <div className="[&_span]:!text-cream">
              <Logo />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/70">
              {SITE.taglineLong}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-sm text-cream/70">
              <MapPin className="h-4 w-4 text-amber" />
              {SITE.location}
            </p>
          </div>

          {/* Nav */}
          <div className="lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/50">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-cream/80 transition-colors hover:text-amber"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Language / about */}
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/50">
              About the name
            </p>
            <p className="mt-4 text-sm leading-relaxed text-cream/70">
              <em className="font-serif text-amber">Ceļteka</em> — the plantain that
              grows along Latvia's roads, and the community that grows along with
              them.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {["Latviešu", "English", "Русский"].map((lang, i) => (
                <span
                  key={lang}
                  className={`rounded-full border px-3 py-1 text-xs ${
                    i === 1
                      ? "border-amber/40 bg-amber/15 text-amber"
                      : "border-cream/20 text-cream/60"
                  }`}
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-cream/15 pt-6 sm:flex-row">
          <p className="text-xs text-cream/55">
            © {new Date().getFullYear()} {SITE.name}. Made along a road in Latvia.
          </p>
          <div className="flex items-center gap-5 text-xs text-cream/55">
            <Link href="#" className="transition-colors hover:text-amber">
              Privacy
            </Link>
            <Link href="#" className="transition-colors hover:text-amber">
              Terms
            </Link>
            <Link
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-amber"
            >
              Map
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
