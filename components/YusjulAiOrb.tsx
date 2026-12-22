"use client";

import React, { useId } from "react";

interface YusjulAiOrbProps {
  size?: "sm" | "md" | "lg";
  animate?: boolean;
  blink?: boolean;
  showOrbit?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: "h-10 w-10",
  md: "h-14 w-14",
  lg: "h-24 w-24",
} as const;

export function YusjulAiOrb({
  size = "md",
  animate = true,
  blink = true,
  showOrbit = true,
  className = "",
}: YusjulAiOrbProps) {
  const uid = useId().replace(/:/g, "");

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center select-none ${
        SIZE_MAP[size]
      } ${animate ? "orb-float" : ""} ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 80 80"
        fill="none"
        className="h-full w-full overflow-visible drop-shadow-[0_6px_14px_rgba(37,99,235,0.28)]"
      >
        <defs>
          <radialGradient id={`orb-core-${uid}`} cx="34%" cy="26%" r="72%">
            <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.92" />
            <stop offset="32%" stopColor="#1d4ed8" stopOpacity="0.96" />
            <stop offset="68%" stopColor="#0d1e42" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#050b18" stopOpacity="1" />
          </radialGradient>

          <linearGradient
            id={`orb-rim-${uid}`}
            x1="12%"
            y1="8%"
            x2="88%"
            y2="92%"
          >
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.88" />
            <stop offset="38%" stopColor="#93c5fd" stopOpacity="0.65" />
            <stop offset="72%" stopColor="#3b82f6" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#dbeafe" stopOpacity="0.35" />
          </linearGradient>

          <linearGradient
            id={`orb-ring-${uid}`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#dbeafe" stopOpacity="0.72" />
            <stop offset="48%" stopColor="#3b82f6" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.68" />
          </linearGradient>

          <linearGradient
            id={`orb-gloss-${uid}`}
            x1="30%"
            y1="0%"
            x2="55%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.64" />
            <stop offset="55%" stopColor="#dbeafe" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>

        {showOrbit && (
          <ellipse
            cx="40"
            cy="42"
            rx="34"
            ry="11.5"
            transform="rotate(-22 40 42)"
            stroke={`url(#orb-ring-${uid})`}
            strokeWidth="1.35"
            className={blink ? "orb-ring-breathe" : ""}
          />
        )}

        <circle
          cx="40"
          cy="40"
          r="24.5"
          fill={`url(#orb-core-${uid})`}
          stroke={`url(#orb-rim-${uid})`}
          strokeWidth="1.5"
        />

        <circle
          cx="40"
          cy="40"
          r="20.4"
          fill="rgba(5, 11, 26, 0.44)"
          stroke="rgba(219, 234, 254, 0.22)"
          strokeWidth="0.9"
        />

        <ellipse
          cx="34"
          cy="24.5"
          rx="12.5"
          ry="5.4"
          transform="rotate(-18 34 24.5)"
          fill={`url(#orb-gloss-${uid})`}
        />

        <g className={blink ? "orb-eyes-group" : ""}>
          <rect
            x="33.2"
            y="34.2"
            width="4.4"
            height="11.6"
            rx="2.2"
            fill="#f0f9ff"
            className={blink ? "orb-eye" : ""}
          />
          <rect
            x="42.4"
            y="34.2"
            width="4.4"
            height="11.6"
            rx="2.2"
            fill="#f0f9ff"
            className={blink ? "orb-eye" : ""}
          />
        </g>

        <path
          d="M23.5 52C28.2 58.2 34.4 61.2 40.5 61.2C46.6 61.2 52.4 58.3 56.5 52.4"
          stroke="rgba(147, 197, 253, 0.68)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
