# Ishaara AI landing page style lock

Established 2026-11-29 from the user's peach tiled signing-avatar reference.
Applies to the landing page and studio. The studio shares the palette and fonts
while retaining its functional layout and avatar artwork.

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
- Display Nunito 900; body DM Sans 400–600; shared by the landing page and studio.
- Large tiles 20px corners; 2px seams; pill actions; custom reference overrides
  the usual skill preference against a field of rounded cards.
- Dropdowns share ThemedSelect: cream menus, peach option highlight, chocolate
  labels/checkmarks, violet focus rings, 44px targets, and viewport-aware placement.
  Supports keyboard navigation, typeahead, Escape and outside-click dismissal.
- Light mode only. No shadows on ordinary page sections; the hero board has one shared shadow. Individual tiles and floating sign cards
  have no drop shadows; the language tile retains its two-sided flip.

## Assets and behavior

- The hero uses SaraHeroAvatar, the same native renderer and default Sara as the studio.
  No generated woman illustration or crossfading pose sheet remains.
- Sara is clipped to an SVG mask matching the board's square cells, including its seams and
  rounded corners. Exclude text, action, portrait and letter cells from the avatar mask.
  Headline lines, description and sign actions occupy actual grid cells, never float over seams.
- Header sits above the board with the wordmark, The idea, How it works, and Open signing studio.
- Header and hero fit together inside one 100svh frame. Add square cells to match screen
  proportions, capped at 160px desktop / 125px phone so portrait images are not enlarged.
  Two-pixel seams and modest outer margins. Keep tile count independent of headline/artwork scale.
  The landing wrapper is transparent over the cream theme ground; no white backing rectangle.
  One shared board shadow, no per-tile drop shadows.
- Small portrait tiles use captured native studio
  artwork: sara-portrait.jpg (renderer 0) and sasha-portrait.jpg (renderer 2).
- Language tile rotates its entire two-sided surface through 180° on click,
  cycling English → Hindi → Hinglish with a corner arrow and visible side edges.
  Reduced motion switches faces immediately. Tile faces have no drop shadow.
- No voice bar beneath the board. The working demo remains in the following page sections.
- Final CTA has no backing panel; name example is ISHARAA.
- / is public landing; /studio keeps the complete signing workspace.
- Native details for FAQs, CSS hover/press, one-time viewport reveals.
- Respect reduced motion; no smooth-scroll engine or additional UI dependencies.
- Never imply complete Hindi sentence translation locally or validated ISL support.

## Source

User supplied codex-clipboard-c4025508-8664-433f-b45b-f8dcbaef6663.png.
Latest layout reference: codex-clipboard-65cd8a3c-c80b-41ff-816d-919e3cfb32e5.png.
The user explicitly kept the original peach palette and square cells, approved a header
above the board and excluded the reference voice bar. The latest revision requires the
whole header/board to fit one screen using additional smaller square tiles.

## Verification

Chocolate on cream contrast 12.64:1; on surface 11.78:1. Violet on cream
7.17:1. White seams are decorative. Desktop 1440px and mobile 390px
rendered and inspected; mobile document width equals viewport width.
