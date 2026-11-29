"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AudioLines,
  Check,
  ArrowUpRight,
  Code2,
  Hand,
  HandHeart,
  Mic,
  Play,
  Plus,
  Sparkles,
  Type,
} from "lucide-react";
import { LandingDemo } from "./LandingDemo";
import { HeroGreeting } from "./HeroGreeting";

const FAQS = [
  {
    q: "Which sign language does Ishaara use?",
    a: "The current signing studio uses an American Sign Language (ASL) vocabulary and fingerspelling. Indian Sign Language (ISL) support is planned for a future version.",
  },
  {
    q: "Can I speak in Hindi or Hinglish?",
    a: "Yes. The studio offers English and Hindi browser speech settings, plus text and OS dictation. Cloud audio can detect spoken languages automatically when configured. The local mapper covers common Hindi and Hinglish words; unfamiliar Hindi words are Romanized for fingerspelling.",
  },
  {
    q: "Do I need to sign up or install anything?",
    a: "No account or download is needed. Open the studio in your browser and type a phrase, dictate with your device, or use the microphone. Browser speech availability varies by browser.",
  },
  {
    q: "What happens to my voice and transcripts?",
    a: "The studio’s queue and transcript history stay in memory until you clear the session or refresh. If cloud processing is configured, audio and transcript text are sent to the configured transcription and translation providers.",
  },
  {
    q: "Can this replace a sign language interpreter?",
    a: "Ishaara is an exploratory communication tool with a finite, simplified signing vocabulary. Its translations and signing need linguistic validation. Use a qualified interpreter when accuracy is essential.",
  },
];

const HERO_LETTERS: Record<number, string> = {
  11: "A",

  16: "S",
  17: "H",
  22: "R",
  23: "A",
};
const WAVE_HEIGHTS = [
  13, 24, 38, 55, 74, 51, 34, 20, 32, 48, 65, 45, 28, 16, 9,
];

function Waveform({ animated = false }: { animated?: boolean }) {
  return (
    <div
      className={`lp-waveform ${animated ? "waveform-live" : ""}`}
      aria-hidden="true"
    >
      {WAVE_HEIGHTS.map((height, i) => (
        <span
          key={i}
          style={{ height: `${height}%`, animationDelay: `${i * 55}ms` }}
        />
      ))}
    </div>
  );
}

export function LandingPage() {
  const [demoRequest, setDemoRequest] = useState({ phrase: "", key: 0 });
  const [language, setLanguage] = useState("English");
  const [greeting, setGreeting] = useState("Namaste");
  const updateGreeting = useCallback((value: string) => setGreeting(value), []);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = pageRef.current;
    if (
      !root ||
      !window.IntersectionObserver ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
      },
      { threshold: 0.08 },
    );
    root.classList.add("reveal-ready");
    root
      .querySelectorAll(".lp-reveal")
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const tryPhrase = (phrase: string) => {
    setDemoRequest((current) => ({ phrase, key: current.key + 1 }));
    document.getElementById("try-it")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
  };

  return (
    <div className="landing-page" ref={pageRef}>
      <a className="lp-skip-link" href="#main-content">
        Skip to content
      </a>
      <main id="main-content">
        <section className="lp-hero" aria-labelledby="hero-title">
          <div className="hero-mosaic" aria-hidden="true">
            {Array.from({ length: 24 }, (_, i) => (
              <div
                className={`hero-tile tile-${i} ${[4, 5, 19].includes(i) ? "tile-peach" : ""}`}
                key={i}
              >
                {HERO_LETTERS[i] && (
                  <span className="hero-letter">{HERO_LETTERS[i]}</span>
                )}
                {i === 3 && <Waveform />}
                {i === 20 && (
                  <Sparkles className="hero-spark" strokeWidth={1} />
                )}
              </div>
            ))}
          </div>
          <Link
            href="/"
            className="hero-brand lp-wordmark"
            aria-label="Ishaara AI home"
          >
            <AudioLines size={25} aria-hidden="true" /> ishaara<span>ai</span>
          </Link>
          <nav className="hero-nav" aria-label="Main navigation">
            <Link href="/studio">
              Open studio <ArrowUpRight size={18} />
            </Link>
            <a href="#how-it-works">How it works</a>
            <a href="#questions">Good questions</a>
          </nav>
          <div className="hero-copy">
            <h1 id="hero-title">
              <span>A voice</span>
              <span>you can</span>
              <span>see.</span>
            </h1>
            <p>
              Turn speech into an
              <br />
              expressive signing avatar.
            </p>
            <Link href="/studio" className="lp-button lp-button-dark">
              Find your first sign <Hand size={18} aria-hidden="true" />
            </Link>
            <a className="hero-watch" href="#try-it">
              <Play size={13} fill="currentColor" aria-hidden="true" /> Or give
              it a little try
            </a>
          </div>
          <div className="hero-character">
            <HeroGreeting onGreeting={updateGreeting} />
          </div>
          <button
            className="hero-friend"
            type="button"
            onClick={() => tryPhrase("Hello friend")}
            aria-label="Try the phrase hello friend"
          >
            <HandHeart strokeWidth={1.3} aria-hidden="true" />
            <span>FRIEND</span>
            <span className="tile-play">
              <Play size={12} fill="currentColor" />
            </span>
          </button>
          <button
            className="hero-language"
            type="button"
            aria-label={`Language: ${language}. Switch to ${language === "English" ? "Hindi" : language === "Hindi" ? "Hinglish" : "English"}`}
            onClick={() =>
              setLanguage(
                language === "English"
                  ? "Hindi"
                  : language === "Hindi"
                    ? "Hinglish"
                    : "English",
              )
            }
          >
            <ArrowUpRight
              className="language-arrow"
              size={22}
              aria-hidden="true"
            />
            <span className="language-flip" key={language}>
              <span className="language-eyebrow">Your language</span>
              <strong>{language === "Hindi" ? "हिन्दी" : language}</strong>
              <span className="language-description">
                {language === "Hindi"
                  ? "एक नया नज़रिया।"
                  : language === "Hinglish"
                    ? "Apni baat, apne andaaz mein."
                    : "A new way to be understood."}
              </span>
            </span>
          </button>
          <button
            className="floating-sign sign-hello"
            type="button"
            onClick={() =>
              tryPhrase(
                greeting === "Namaste"
                  ? "नमस्ते"
                  : greeting === "Wassup"
                    ? "What is up"
                    : "Hello",
              )
            }
            aria-label={`Try the greeting ${greeting}`}
          >
            <Hand strokeWidth={1.25} aria-hidden="true" />
            <span>{greeting.toUpperCase()}</span>
            <span className="floating-play">
              <Play size={13} fill="currentColor" />
            </span>
          </button>
          <button
            className="floating-sign sign-i"
            type="button"
            onClick={() => tryPhrase("I love you")}
            aria-label="Try signing I love you"
          >
            <span>I</span>
          </button>
          <div className="hero-bottom-note">
            <span>Made for a little more connection.</span>
            <span>Sound on. Eyes open.</span>
          </div>
        </section>

        <section className="lp-intro lp-reveal" id="the-idea">
          <span className="lp-kicker">Different ways. Same feeling.</span>
          <h2>
            A conversation shouldn’t
            <br />
            end where sound does.
          </h2>
          <p>
            A hello. A name. A little thank you. Ishaara gives everyday words a
            visual form, so there’s another way to share what you mean.
          </p>
          <div className="intro-greeting" aria-hidden="true">
            <span>hello.</span>
            <span>नमस्ते.</span>
            <span>
              <Hand size={36} strokeWidth={1.4} />
            </span>
          </div>
        </section>

        <section
          className="lp-demo-section lp-reveal"
          id="try-it"
          aria-label="Try a signing phrase"
        >
          <LandingDemo request={demoRequest} />
        </section>

        <section className="lp-how" id="how-it-works">
          <div className="lp-section-heading lp-reveal">
            <span className="lp-kicker">From a word to a gesture</span>
            <h2>
              A little speaking.
              <br />A whole new way of seeing.
            </h2>
          </div>
          <div className="lp-step-grid">
            <article className="lp-step lp-reveal">
              <div className="step-visual visual-voice">
                <Waveform animated />
                <span className="step-mic">
                  <Mic size={22} />
                </span>
              </div>
              <div className="step-copy">
                <h3>Say it your way.</h3>
                <p>
                  Speak in English, Hindi or Hinglish. Type it out, or use the
                  dictation you already love.
                </p>
              </div>
            </article>
            <article className="lp-step lp-reveal">
              <div className="step-visual visual-words">
                <span className="word-bubble">Hello, friend.</span>
                <span className="word-sign">
                  HELLO <span>·</span> FRIEND <Check size={17} />
                </span>
                <span className="mini-letter">A</span>
              </div>
              <div className="step-copy">
                <h3>Give your words a shape.</h3>
                <p>
                  Your words become a sequence of signs, with clear captions to
                  help you follow along.
                </p>
              </div>
            </article>
            <article className="lp-step lp-reveal">
              <div className="step-visual visual-sign">
                <HandHeart size={110} strokeWidth={1.1} />
                <span className="step-spark spark-left">✦</span>
                <span className="step-spark spark-right">✦</span>
              </div>
              <div className="step-copy">
                <h3>Keep the hello going.</h3>
                <p>
                  Watch the avatar sign. Replay a phrase, skip ahead, or keep
                  the conversation moving in the studio.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="lp-language-section lp-reveal">
          <div className="language-copy">
            <span className="lp-kicker">Come as you speak</span>
            <h2>
              Your words.
              <br />
              Your way.
            </h2>
            <p>
              English. हिन्दी. A little bit of both.
              <br />
              Start with what feels most like you.
            </p>
            <Link href="/studio" className="lp-text-link">
              Make yourself seen <Hand size={18} />
            </Link>
          </div>
          <div className="language-stack">
            <button
              type="button"
              onClick={() => tryPhrase("Hello, how are you?")}
            >
              <span className="language-label">English</span>
              <span className="language-phrase">Hello, how are you?</span>
              <Play size={18} aria-label="Play English example" />
            </button>
            <button type="button" onClick={() => tryPhrase("नमस्ते आप कैसे हैं")}>
              <span className="language-label">हिन्दी</span>
              <span className="language-phrase" lang="hi">
                नमस्ते, आप कैसे हैं?
              </span>
              <Play size={18} aria-label="Play Hindi example" />
            </button>
            <button
              type="button"
              onClick={() => tryPhrase("Hello, aapka naam kya hai?")}
            >
              <span className="language-label">Hinglish</span>
              <span className="language-phrase">
                Hello, aapka naam kya hai?
              </span>
              <Play size={18} aria-label="Play Hinglish example" />
            </button>
          </div>
        </section>

        <section className="lp-spelling lp-reveal">
          <div
            className="spelling-visual"
            aria-label="Isharaa fingerspelled I S H A R A A"
          >
            <div className="name-label">
              <Type size={17} /> A name worth getting right
            </div>
            <div className="letter-cards">
              {"ISHARAA".split("").map((letter, index) => (
                <span
                  key={index}
                  style={
                    {
                      "--letter-angle": `${[-6, 3, -4, 5, -2, 4, -3][index]}deg`,
                    } as React.CSSProperties
                  }
                >
                  {letter}
                </span>
              ))}
            </div>
            <span className="spelling-caption">I-S-H-A-R-A-A</span>
          </div>
          <div className="spelling-copy">
            <span className="lp-kicker">Every word has a place</span>
            <h2>
              Even the ones
              <br />
              we haven’t met.
            </h2>
            <p>
              Names and unfamiliar words don’t have to disappear. When a sign
              isn’t available, the avatar spells it out, letter by letter.
            </p>
            <button
              className="lp-text-link"
              type="button"
              onClick={() => tryPhrase("My name is Isharaa")}
            >
              Try your name <Play size={14} fill="currentColor" />
            </button>
          </div>
        </section>

        <section className="lp-faq lp-reveal" id="questions">
          <div>
            <span className="lp-kicker">A little more clarity</span>
            <h2>
              Good <br />
              questions.
            </h2>
            <p>
              Here are a few things
              <br />
              you might be wondering.
            </p>
          </div>
          <div className="faq-list">
            {FAQS.map(({ q, a }) => (
              <details key={q}>
                <summary>
                  {q}
                  <Plus size={20} aria-hidden="true" />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="lp-final lp-reveal">
          <div className="final-tile tile-hand" aria-hidden="true">
            <Hand size={100} strokeWidth={1.2} />
          </div>
          <div className="final-message">
            <span className="lp-kicker">
              One small hello. So many possibilities.
            </span>
            <h2>
              Let’s make your
              <br />
              next words visible.
            </h2>
            <Link href="/studio" className="lp-button lp-button-dark">
              Step into the studio <Hand size={18} aria-hidden="true" />
            </Link>
          </div>
          <div className="final-tile tile-a" aria-hidden="true">
            A
          </div>
        </section>
      </main>

      <footer className="lp-footer">
        <div className="footer-top">
          <Link href="/" className="lp-wordmark">
            <AudioLines size={27} /> ishaara<span>ai</span>
          </Link>
          <p>A little more understanding.</p>
          <a
            href="https://github.com/punit363/ishaaraai"
            target="_blank"
            rel="noreferrer"
          >
            <Code2 size={17} /> Built in the open
          </a>
        </div>
        <div className="footer-name" aria-hidden="true">
          ishaara.
        </div>
        <div className="footer-bottom">
          <span>Words move. People connect.</span>
          <span>ASL today. More possibilities ahead.</span>
          <a href="#main-content">Back to the first hello</a>
        </div>
      </footer>
    </div>
  );
}
