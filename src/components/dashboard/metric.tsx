"use client";

import { motion, useReducedMotion, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type Motif = "clock" | "calendar" | "alert" | "seal";

function Sticker({ motif }: { motif: Motif }) {
  return (
    <svg
      aria-hidden="true"
      className="sticker"
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse
        cx="52"
        cy="88"
        rx="28"
        ry="5"
        fill="currentColor"
        opacity=".14"
        stroke="none"
      />
      <g className="figure">
        {motif === "clock" && (
          <g transform="rotate(10 50 50)">
            <path
              d="M32 73 25 84M67 73 74 84M50 20V14M44 14H56"
              strokeWidth="5"
            />
            <path
              d="M15 35Q3 22 17 13Q28 6 36 17ZM64 17Q76 4 87 16Q96 26 85 35Z"
              fill="var(--paint)"
            />
            <circle cx="50" cy="51" r="32" fill="var(--paint)" />
            <circle cx="49" cy="49" r="26" fill="#fffbf5" />
            <path
              d="M49 28v3m0 36v3M28 49h3m36 0h3M49 36v13l11 6"
              strokeWidth="3.5"
            />
            <circle cx="49" cy="49" r="2" fill="currentColor" />
          </g>
        )}
        {motif === "calendar" && (
          <g transform="rotate(-10 50 50)">
            <rect
              x="20"
              y="23"
              width="65"
              height="62"
              rx="10"
              fill="var(--paint)"
            />
            <rect x="15" y="18" width="65" height="62" rx="9" fill="#fffafa" />
            <path d="M15 38V27q0-9 9-9h47q9 0 9 9v11Z" fill="var(--paint)" />
            <path d="M31 13v13M64 13v13" strokeWidth="5" />
            {[30, 47, 64].map((x) => (
              <path key={x} d={`M${x} 50h1m-1 15h1`} strokeWidth="6" />
            ))}
            <circle
              cx="48"
              cy="65"
              r="8"
              strokeWidth="3"
              stroke="var(--paint)"
            />
          </g>
        )}
        {motif === "alert" && (
          <g transform="rotate(8 50 50)">
            <path
              d="M45 25Q54 11 63 25L91 70Q96 82 82 84H26Q13 83 18 70Z"
              fill="var(--paint)"
            />
            <path
              d="M40 20Q49 6 58 20L86 65Q91 77 77 79H21Q8 78 13 65Z"
              fill="#ffcb86"
            />
            <path d="M22 63 43 27" stroke="#fff1cd" strokeWidth="4" />
            <path d="M49 35v18m0 11v1" strokeWidth="8" />
            <path d="m75 21 5-9m1 18 10-4" />
          </g>
        )}
        {motif === "seal" && (
          <g transform="rotate(-9 50 50)">
            <path
              d="m29 59-9 27 15-6 7 11 9-25 9 25 7-11 15 6-10-28"
              fill="var(--paint)"
            />
            <path
              d="M38 16Q50 2 62 16Q80 13 80 32Q94 45 80 56Q79 74 62 73Q50 86 38 73Q19 74 20 56Q6 45 20 32Q20 14 38 16Z"
              fill="var(--paint)"
            />
            <circle cx="50" cy="44" r="23" fill="#fff7fd" />
            <path d="m38 44 8 8 16-17" strokeWidth="6" />
          </g>
        )}
      </g>
      <path
        className="glint"
        d="M10 55v10m-5-5h10M89 42v6m-3-3h6"
        strokeWidth="2"
      />
    </svg>
  );
}

export function Metric({
  motif,
  label,
  value,
  selected,
  onClick,
}: {
  motif: Motif;
  label: string;
  value: number;
  selected: boolean;
  onClick: () => void;
}) {
  const reduced = useReducedMotion();
  const x = useSpring(0, { stiffness: 290, damping: 20 });
  const y = useSpring(0, { stiffness: 290, damping: 20 });
  function reset() {
    x.set(0);
    y.set(0);
  }
  return (
    <motion.button
      type="button"
      tabIndex={0}
      className="metric"
      data-art={motif}
      aria-pressed={selected}
      style={{ rotateX: x, rotateY: y, transformPerspective: 750 }}
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((0.5 - (event.clientY - rect.top) / rect.height) * 10);
        y.set(((event.clientX - rect.left) / rect.width - 0.5) * 11);
      }}
      onPointerLeave={reset}
      onPointerCancel={reset}
      whileHover={reduced ? undefined : { y: -5, scale: 1.015 }}
      whileTap={reduced ? undefined : { y: 2, scale: 0.955 }}
      transition={{ type: "spring", stiffness: 380, damping: 21 }}
      onClick={onClick}
    >
      <span>{label}</span>
      <strong key={value} suppressHydrationWarning>
        {value}
      </strong>
      <Sticker motif={motif} />
      <ArrowUpRight aria-hidden="true" size={16} />
    </motion.button>
  );
}
