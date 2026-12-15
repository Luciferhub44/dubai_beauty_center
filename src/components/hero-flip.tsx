"use client";

import { useEffect, useState } from "react";

const WORDS = ["Wolumetria", "Modelowanie ust", "Lifting bez skalpela", "Face balancing", "BTX bez schematu"];

/** Rotating specialty words, pattern reference: 21st.dev aceternity flip-words. */
export default function HeroFlip() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % WORDS.length), 2600);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="relative inline-block min-w-[12ch] align-baseline" aria-live="polite">
      {WORDS.map((w, idx) => (
        <span
          key={w}
          aria-hidden={idx !== i}
          className={`whitespace-nowrap transition-all duration-700 ${
            idx === i
              ? "relative translate-y-0 opacity-100"
              : "pointer-events-none absolute left-0 top-0 translate-y-3 opacity-0"
          }`}
        >
          {w}
        </span>
      ))}
    </span>
  );
}
