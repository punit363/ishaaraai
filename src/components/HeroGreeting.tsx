"use client";

import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

export const GREETINGS = ["Namaste", "Hello", "Wassup"] as const;

/** Decorative brand illustration; the live studio demonstrates ASL playback. */
export function HeroGreeting({
  onGreeting,
}: {
  onGreeting: (greeting: string) => void;
}) {
  const [pose, setPose] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (paused || motion.matches) return;
    const timer = window.setInterval(
      () => setPose((value) => (value + 1) % GREETINGS.length),
      4200,
    );
    return () => window.clearInterval(timer);
  }, [paused]);
  useEffect(() => onGreeting(GREETINGS[pose]!), [pose, onGreeting]);

  return (
    <div className={`hero-greeting ${paused ? "greeting-paused" : ""}`}>
      <svg
        viewBox="0 0 682.6667 768"
        preserveAspectRatio="xMidYMax meet"
        role="img"
        aria-label={`Illustrated avatar greeting: ${GREETINGS[pose]}`}
      >
        {GREETINGS.map((greeting, index) => (
          <image
            key={greeting}
            className={`greeting-pose ${pose === index ? "greeting-pose-active" : ""}`}
            href="/images/ishaara-greetings-v2.webp"
            x={(-index * 2048) / 3}
            y="0"
            width="2048"
            height="768"
            aria-hidden="true"
          />
        ))}
      </svg>
      <button
        className="hero-motion-toggle"
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={
          paused ? "Play greeting animation" : "Pause greeting animation"
        }
      >
        {paused ? <Play size={14} /> : <Pause size={14} />}
      </button>
    </div>
  );
}
