"use client";

import * as React from "react";

/**
 * Celteka brand mark — a stylised plantain (ceļteka) leaf forming a path.
 * The veining doubles as a winding road, merging the two meanings of "ceļteka".
 */
export function Logo({
  className,
  withWordmark = true,
}: {
  className?: string;
  withWordmark?: boolean;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <svg
        viewBox="0 0 48 48"
        className="h-8 w-8 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="celteka-leaf" x1="6" y1="42" x2="42" y2="6">
            <stop offset="0%" stopColor="var(--forest-deep)" />
            <stop offset="55%" stopColor="var(--moss)" />
            <stop offset="100%" stopColor="var(--amber)" />
          </linearGradient>
        </defs>
        {/* Leaf / path body */}
        <path
          d="M24 4C14 12 9 22 9 30c0 8 6 14 15 14s15-6 15-14C39 22 34 12 24 4Z"
          fill="url(#celteka-leaf)"
          opacity="0.95"
        />
        {/* Central vein = the road */}
        <path
          d="M24 8C19 16 16.5 22 16.5 30c0 5 3 9 7.5 9.5C28.5 39 31.5 35 31.5 30 31.5 22 29 16 24 8Z"
          fill="var(--cream)"
          opacity="0.9"
        />
        {/* Side veins */}
        <path
          d="M24 14c-2 4-3.2 7-3.6 10M24 14c2 4 3.2 7 3.6 10M24 22c-2.4 3-3.8 6-4 9M24 22c2.4 3 3.8 6 4 9"
          stroke="var(--forest-deep)"
          strokeWidth="1.1"
          strokeLinecap="round"
          opacity="0.55"
        />
      </svg>
      {withWordmark && (
        <span className="font-serif text-[1.35rem] font-semibold leading-none tracking-tight text-foreground">
          Celteka
        </span>
      )}
    </span>
  );
}
