"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  AudioLines,
  Hand,
  Heart,
  UsersRound,
  Play,
} from "lucide-react";
import { SaraHeroAvatar } from "./SaraHeroAvatar";
import { fitHeroBoard } from "@/lib/hero-board";
import { LanguageTile } from "./LanguageTile";

export function LandingHero({
  onTryPhrase,
}: {
  onTryPhrase: (phrase: string) => void;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const [board, setBoard] = useState<ReturnType<typeof fitHeroBoard>>();
  useEffect(() => {
    const frame = frameRef.current;
    const header = headerRef.current;
    if (!frame || !header) return;
    const update = () => {
      const css = getComputedStyle(frame);
      const width =
        frame.clientWidth -
        parseFloat(css.paddingLeft) -
        parseFloat(css.paddingRight);
      const height =
        frame.clientHeight -
        parseFloat(css.paddingTop) -
        parseFloat(css.paddingBottom) -
        header.offsetHeight -
        12;
      setBoard(
        fitHeroBoard(width, Math.max(1, height), window.innerWidth <= 600),
      );
    };
    const observer = new ResizeObserver(update);
    observer.observe(frame);
    observer.observe(header);
    update();
    return () => observer.disconnect();
  }, []);
  const columns = board?.columns ?? 6;
  const rows = board?.rows ?? 4;
  const phone = (board?.width ?? 1000) <= 600;
  const letters: Record<number, string> = Object.fromEntries(
    Array.from("SARA", (letter, index) => [columns * (index + 2) - 1, letter]),
  );
  const avatarColumn = phone ? 1 : 2;
  const avatarRow = phone ? 3 : 1;
  const avatarColumns = phone ? columns : columns - 2;
  const avatarRows = rows - avatarRow + 1;
  const tile = board?.tile ?? 120;
  const avatarWidth = avatarColumns * tile + (avatarColumns - 1) * 2;
  const avatarHeight = avatarRows * tile + (avatarRows - 1) * 2;
  const occupied = new Set(
    [
      ...[1, 2, 3].flatMap((row) => [
        [1, row],
        [2, row],
      ]),
      [phone ? 1 : columns - 1, phone ? 4 : 1],
      [columns, 1],
      [phone ? 1 : columns - 1, phone ? 5 : 2],
      [phone ? 1 : 2, rows],
      [columns - 1, rows],
      [phone ? columns : 1, rows],
    ].map(([column, row]) => (row! - 1) * columns + column! - 1),
  );
  const maskRects = Array.from(
    { length: avatarColumns * avatarRows },
    (_, index) => {
      const cellColumn = avatarColumn + (index % avatarColumns);
      const cellRow = avatarRow + Math.floor(index / avatarColumns);
      const cell = (cellRow - 1) * columns + cellColumn - 1;
      if (letters[cell] || occupied.has(cell)) return "";
      const x = (index % avatarColumns) * (tile + 2);
      const y = Math.floor(index / avatarColumns) * (tile + 2);
      return `<rect x="${x}" y="${y}" width="${tile}" height="${tile}" rx="${phone ? 14 : 18}" fill="white"/>`;
    },
  ).join("");
  const mask = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${avatarWidth}" height="${avatarHeight}" viewBox="0 0 ${avatarWidth} ${avatarHeight}">${maskRects}</svg>`)}")`;
  const avatarStyle = {
    gridColumn: `${avatarColumn} / span ${avatarColumns}`,
    gridRow: `${avatarRow} / span ${avatarRows}`,
    maskImage: mask,
    WebkitMaskImage: mask,
  } as CSSProperties;
  // Cut the headline and caption at exactly the same seams as the board.
  const copyWidth = tile * 2 + 2;
  const copyHeight = tile * 3 + 4;
  const copyRects = Array.from(
    { length: 6 },
    (_, index) =>
      `<rect x="${(index % 2) * (tile + 2)}" y="${Math.floor(index / 2) * (tile + 2)}" width="${tile}" height="${tile}" rx="${phone ? 14 : 18}" fill="white"/>`,
  ).join("");
  const copyMask = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${copyWidth}" height="${copyHeight}">${copyRects}</svg>`)}")`;
  const copyStyle = {
    maskImage: copyMask,
    WebkitMaskImage: copyMask,
  } as CSSProperties;
  const style = {
    "--board-columns": columns,
    "--board-rows": rows,
    "--board-tile": `${tile}px`,
    ...(board ? { width: board.width, height: board.height } : {}),
  } as CSSProperties;

  return (
    <div className="board-frame" ref={frameRef}>
      <header className="board-header" ref={headerRef}>
        <Link href="/" className="board-wordmark" aria-label="Ishaara AI home">
          <AudioLines aria-hidden="true" />
          ishaara<span>ai</span>
        </Link>
        <nav aria-label="Main navigation">
          <a href="#the-idea">The idea</a>
          <a href="#how-it-works">How it works</a>
          <Link href="/studio" className="lp-button lp-button-dark">
            Open signing studio <ArrowRight size={22} aria-hidden="true" />
          </Link>
        </nav>
      </header>
      <section
        className="landing-hero"
        aria-labelledby="hero-title"
        style={style}
      >
        <div className="board-surface" aria-hidden="true">
          {Array.from({ length: columns * rows }, (_, index) => (
            <div className={`board-tile board-cell-${index}`} key={index}>
              {letters[index] && <span>{letters[index]}</span>}
            </div>
          ))}
        </div>
        <div className="board-copy" style={copyStyle}>
          <h1 id="hero-title">
            <span>A voice</span>
            <span>you can</span>
            <span>see.</span>
          </h1>
          <p>
            Turn speech into an
            <br className="board-copy-break" /> expressive signing avatar.
          </p>
        </div>
        <div className="board-character" style={avatarStyle}>
          <SaraHeroAvatar />
        </div>
        <Link
          href="/studio"
          className="board-portrait board-portrait-sara"
          aria-label="Meet Sara in the signing studio"
        >
          <Image
            src="/images/sara-portrait-bright.png"
            alt="Sara signing avatar"
            fill
            sizes="160px"
            unoptimized
          />
        </Link>
        <LanguageTile />
        <button
          className="board-friend"
          onClick={() => onTryPhrase("Hello friend")}
          aria-label="Try the phrase hello friend"
        >
          <UsersRound strokeWidth={1.2} aria-hidden="true" />
          <span>FRIEND</span>
        </button>
        <button
          className="board-wave"
          onClick={() => onTryPhrase("Hello")}
          aria-label="Try a signing phrase"
        >
          <AudioLines strokeWidth={1.5} aria-hidden="true" />
        </button>
        <button
          className="board-sign board-sign-hello"
          onClick={() => onTryPhrase("Hello")}
          aria-label="Try the greeting Hello"
        >
          <Hand strokeWidth={1.2} aria-hidden="true" />
          <span>HELLO</span>
          <Play
            className="board-sign-play"
            size={16}
            fill="currentColor"
            aria-hidden="true"
          />
        </button>
        <button
          className="board-sign board-sign-i"
          onClick={() => onTryPhrase("I love you")}
          aria-label="Try signing I love you"
        >
          <Heart strokeWidth={1.4} fill="currentColor" aria-hidden="true" />
        </button>
      </section>
    </div>
  );
}
