"use client";

import { motion } from "framer-motion";

/**
 * A thin, animated winding "road" that links sections — a visual through-line
 * echoing the ceļteka (path) theme. SVG dash animates infinitely.
 */
export function PathDivider({
  className,
  color = "var(--moss)",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <div
      aria-hidden
      className={`relative h-16 w-full overflow-hidden ${className ?? ""}`}
    >
      <svg
        viewBox="0 0 1200 64"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        fill="none"
      >
        <motion.path
          d="M0 32 C 150 8, 300 56, 450 32 S 750 8, 900 32 S 1100 56, 1200 32"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="2 10"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.5 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
        />
        <motion.circle
          cx="600"
          cy="32"
          r="4"
          fill="var(--amber)"
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
        />
      </svg>
    </div>
  );
}
