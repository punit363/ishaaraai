# Ishaara AI landing page style lock

Established 2026-11-29 from the user's peach tiled signing-avatar reference.
Applies to the public landing page only; the studio keeps its working interface.

## Direction

A voice you can see: oversized rounded chocolate typography occupies the same
peach tile field as a purple-and-gold illustrated signing character. The grid is
real HTML and continues through the product explanation, language examples,
fingerspelling, FAQ and final call to action. Actual ASL demo proves the product;
there are no invented testimonials, certification claims or usage counts.

## Tokens

- Ground #ffffff; surface #ffebdc; peach #ffc3a5; warm tile edge #fffaf2.
- Text/chocolate #482419; muted #795142; primary fill #482419, label #fff5e9.
- Violet #7133a5 and gold #efb641 belong to illustration, not gradients in UI text.
- Display Nunito 900; body DM Sans 400–600; original studio Geist unchanged.
- Large tiles 20px corners; 2px seams; pill actions; custom reference overrides
  the usual skill preference against a field of rounded cards.
- Light mode only. No shadows on ordinary page sections; floating sign cards
  have a short warm contact shadow as in the supplied reference.

## Assets and behavior

- public/images/ishaara-greetings-v2.webp: generated three-pose character sheet from user reference,
  built-in imagegen. Decorative brand artwork, not a validated sign instruction.
- Hero greetings use three complete, consistently rendered character poses: Namaste,
  Hello and Wassup. Crossfade transitions, pause control and reduced-motion support.
  No painted-head / flat-vector-body hybrid. The native procedural avatar provides
  the actual ASL demonstration in the live demo.
- Hero navigation is contained in square tiles; no separate top navigation.
- Language tile flips English → Hindi → Hinglish on click, with a corner arrow.
- Hero grid uses 6, 4 or 3 columns; tiles always retain a 1:1 aspect ratio.
- Final CTA has no backing panel; name example is ISHARAA.
- / is public landing; /studio keeps the complete signing workspace.
- Native details for FAQs, CSS hover/press, one-time viewport reveals.
- Respect reduced motion; no smooth-scroll engine or additional UI dependencies.
- Never imply complete Hindi sentence translation locally or validated ISL support.

## Source

User supplied codex-clipboard-c4025508-8664-433f-b45b-f8dcbaef6663.png.
Palette extraction helper lacked Pillow; values were sampled visually.

## Verification

Chocolate on cream contrast 12.64:1; on surface 11.78:1. Violet on cream
7.17:1. White seams are decorative. Desktop 1440px and mobile 390px
rendered and inspected; mobile document width equals viewport width.
