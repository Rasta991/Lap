# Mustafa Security Terminal - Cinematic Laptop Experience

A cinematic, mobile-first 3D interactive website entrance built with React, TypeScript, Three.js (React Three Fiber), Framer Motion, and Tailwind CSS.

## The Experience

1. **Scene 1 - Desk**: A realistic 3D laptop sits closed on a dark desk with cinematic lighting. Visitors see "TOUCH THE LAPTOP TO BEGIN".
2. **Scene 2 - Opening**: Tapping the laptop triggers a smooth camera zoom and the lid physically rotates open around its hinges.
3. **Scene 3 - Boot**: A BIOS-style boot sequence followed by a manufacturer-style logo and loading bar.
4. **Scene 4 - Desktop**: A Windows-inspired desktop with wallpaper, taskbar, start menu, clock, and desktop icons. Only one app is installed: HACKING.
5. **Scene 5 - Terminal**: A neon-green full-screen terminal. Any non-empty password works, followed by an encryption animation and ACCESS GRANTED.
6. **Scene 6 - Target**: Interactive buttons for SCAN WEBSITE, ANALYZE WEBSITE, ENCRYPTION SIMULATION, and ACCESS WEBSITE - each with its own animated results.
7. **Scene 7 - Enter**: A countdown-style final verification, camera zoom, and the terminal dissolves into the real website.

## Integration

The experience calls the `onComplete()` callback once the visitor finishes the storyline. Wire your real website into this callback:

\`\`\`tsx
import App from './App';

<App onComplete={() => {
  // Navigate to your real home page here
  window.location.href = '/home';
}} />
\`\`\`

Or pass nothing and handle the "done" state inside App directly.

## Getting Started

\`\`\`bash
npm install
npm run dev
\`\`\`

Then open on a mobile viewport (iPhone portrait) for the intended experience.

## Building

\`\`\`bash
npm run build
\`\`\`

## Tech Stack

- React 18 + TypeScript
- Three.js + React Three Fiber + Drei (procedural 3D laptop, no external model needed)
- Framer Motion for UI animations
- Tailwind CSS for styling
- Zustand for lightweight global state
- Lucide React for icons

## Notes

- The hacking visuals are purely simulated and educational - no real attacks, network calls, or exploits are performed.
- Mobile-first design: no horizontal scrolling, touch-friendly buttons, native keyboard input supported.
