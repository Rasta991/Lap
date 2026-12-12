# Project memory

## Product intent & audience

- Cinematic, mobile-first interactive website entry: visitor "hacks" into the real site via a simulated laptop experience.
- Flow (7 scenes): closed 3D laptop on desk → tap to open lid → boot sequence → Windows-style desktop → HACKING terminal app → simulated hacking stages → `onComplete()` hands off to the real website.
- Audience: iPhone portrait visitors; experience doubles as a memorable landing/preloader for "Mustafa's website."

## Brand personality & voice

- High-end creative-studio aesthetic: cinematic, hacker/cyber-thriller, premium and dramatic.
- Terminal copy in all-caps, terse security-log style ("ACCESS GRANTED", "SECURE CONNECTION ESTABLISHED").
- All hacking content is explicitly simulated/educational — no real attacks; keep disclaimers/simulation framing.

## Visual design & UX direction

- Dark graphite/black metallic laptop on a dark textured desk; ambient room lighting, reflections, soft depth of field, cinematic shadows.
- Terminal app: black background, neon green primary text, cyan highlights, animated cursor, scanning lines, hex character streams, progress indicators.
- Desktop sim: wallpaper, taskbar, start menu, live system clock, desktop icons, mouse cursor — single app only: HACKING (custom cyber-security icon).
- Tech in use: React + TypeScript, Three.js / React Three Fiber (procedural laptop model), Framer Motion, Tailwind, Zustand for scene state, lucide-react icons.
- Mobile: no horizontal scroll, touch-sized controls, native keyboard for password input, no tiny text or overlaps; fallback consideration for heavy 3D on mobile.
- Interactions: tap-to-open lid with physical hinge rotation, camera zooms, screen glow, countdown transition where terminal dissolves into the real site.

## Decisions, constraints & rationale

- Procedural 3D laptop built in R3F rather than a static image or external model.
- Password input accepts any non-empty value — no fixed password; authentication is purely theatrical.
- `onComplete()` is the configurable integration point for the real website handoff; final scene currently shows a "Connection Complete" placeholder until the real site URL is provided.
- Stack kept minimal per `.bolt/prompt` (additions: three, @react-three/fiber, framer-motion, zustand).
- Nested template literals caused parse issues in terminal copy — plain strings used instead.
- Build and typecheck verified passing.

## Open questions & assumptions

- Real website URL/address for the post-`onComplete()` handoff not yet provided.
- Whether an optimized 3D model or CSS/2.5D fallback is needed for low-end mobile performance.
- Branding details for the boot sequence (generic manufacturer-style, no real logos) — may warrant customization later.