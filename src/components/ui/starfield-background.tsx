"use client";

import * as React from "react";

const STARS = [
  { x: 6, y: 12, s: 2, d: 0, dur: 5.2, c: "blue" },
  { x: 14, y: 38, s: 1.5, d: 1.1, dur: 6.4, c: "white" },
  { x: 22, y: 18, s: 2.5, d: 2.3, dur: 4.8, c: "blue" },
  { x: 29, y: 67, s: 2, d: 0.7, dur: 5.9, c: "white" },
  { x: 35, y: 28, s: 1.5, d: 1.9, dur: 6.8, c: "white" },
  { x: 42, y: 82, s: 2, d: 0.4, dur: 5.5, c: "blue" },
  { x: 48, y: 14, s: 2, d: 2.8, dur: 6.1, c: "white" },
  { x: 54, y: 49, s: 2.5, d: 1.4, dur: 5.0, c: "blue" },
  { x: 61, y: 74, s: 1.5, d: 0.9, dur: 6.6, c: "white" },
  { x: 68, y: 22, s: 2, d: 2.1, dur: 5.4, c: "blue" },
  { x: 74, y: 58, s: 2, d: 0.3, dur: 6.2, c: "white" },
  { x: 81, y: 11, s: 2.5, d: 1.7, dur: 4.9, c: "blue" },
  { x: 88, y: 41, s: 1.5, d: 2.5, dur: 6.7, c: "white" },
  { x: 93, y: 79, s: 2, d: 0.8, dur: 5.3, c: "blue" },
  { x: 11, y: 86, s: 2, d: 1.6, dur: 5.8, c: "white" },
  { x: 19, y: 53, s: 1.5, d: 2.9, dur: 6.3, c: "blue" },
  { x: 37, y: 44, s: 2, d: 0.6, dur: 5.1, c: "blue" },
  { x: 58, y: 90, s: 2, d: 1.3, dur: 6.0, c: "white" },
  { x: 77, y: 34, s: 1.5, d: 2.4, dur: 5.7, c: "white" },
  { x: 96, y: 24, s: 2, d: 1.0, dur: 5.6, c: "blue" },
  { x: 4, y: 61, s: 2, d: 2.0, dur: 6.5, c: "blue" },
  { x: 46, y: 63, s: 1.5, d: 0.2, dur: 5.4, c: "white" },
  { x: 65, y: 8, s: 2, d: 1.8, dur: 6.2, c: "white" },
  { x: 84, y: 69, s: 2.5, d: 0.5, dur: 4.7, c: "blue" },
];

export function StarfieldBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden"
    >
      {/* Resplandor ambiental sutil superior */}
      <div className="absolute -top-32 left-1/2 h-80 w-[640px] -translate-x-1/2 rounded-full bg-[#739AF9]/[0.07] blur-[110px]" />

      {/* Puntos / estrellas con parpadeo suave y deriva lenta por CSS GPU */}
      <div className="starfield-drift absolute inset-0">
        {STARS.map((star, i) => (
          <span
            key={i}
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.s}px`,
              height: `${star.s}px`,
              animationDelay: `${star.d}s`,
              animationDuration: `${star.dur}s`,
            }}
            className={`star-twinkle absolute rounded-full ${
              star.c === "blue"
                ? "bg-[#739AF9]/70 shadow-[0_0_8px_rgba(115,154,249,0.65)]"
                : "bg-white/55 shadow-[0_0_6px_rgba(255,255,255,0.4)]"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
