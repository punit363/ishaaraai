"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const LANGUAGES = [
  {
    name: "English",
    label: "English",
    description: "A new way to be understood.",
  },
  { name: "Hindi", label: "हिन्दी", description: "एक नया नज़रिया।" },
  {
    name: "Hinglish",
    label: "Hinglish",
    description: "Apni baat, apne andaaz mein.",
  },
];

export function LanguageTile() {
  const [turn, setTurn] = useState(0);
  const [faces, setFaces] = useState([0, 1]);
  const [flipping, setFlipping] = useState(false);
  const current = turn % LANGUAGES.length;
  const next = (current + 1) % LANGUAGES.length;

  useEffect(() => {
    if (!flipping) return;
    // Also unlock if a preference change or background tab suppresses transitionend.
    const timeout = window.setTimeout(() => setFlipping(false), 900);
    return () => window.clearTimeout(timeout);
  }, [flipping]);

  function flip() {
    if (flipping) return;
    const nextTurn = turn + 1;
    // Replace only the hidden face; the outgoing surface remains intact as it turns.
    setFaces((values) =>
      values.map((value, side) => (side === nextTurn % 2 ? next : value)),
    );
    setTurn(nextTurn);
    setFlipping(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  return (
    <button
      className="hero-language"
      type="button"
      aria-label={`Language: ${LANGUAGES[current]!.name}. Switch to ${LANGUAGES[next]!.name}`}
      aria-disabled={flipping}
      onClick={flip}
    >
      <span
        className="language-tile-body"
        style={{ transform: `rotateY(${turn * 180}deg)` }}
        onTransitionEnd={(event) => {
          if (
            event.target === event.currentTarget &&
            event.propertyName === "transform"
          )
            setFlipping(false);
        }}
      >
        {faces.map((value, side) => {
          const language = LANGUAGES[value]!;
          return (
            <span
              key={side}
              className={`language-tile-face language-face-${side} language-surface-${value}`}
              aria-hidden={side !== turn % 2}
            >
              <ArrowUpRight
                className="language-arrow"
                size={22}
                aria-hidden="true"
              />
              <span className="language-tile-content">
                <span className="language-eyebrow">Your language</span>
                <strong>{language.label}</strong>
                <span className="language-description">
                  {language.description}
                </span>
              </span>
            </span>
          );
        })}
        <span className="language-tile-edge edge-left" aria-hidden="true" />
        <span className="language-tile-edge edge-right" aria-hidden="true" />
        <span className="language-tile-edge edge-top" aria-hidden="true" />
        <span className="language-tile-edge edge-bottom" aria-hidden="true" />
      </span>
    </button>
  );
}
