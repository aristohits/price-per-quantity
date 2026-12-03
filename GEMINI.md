# Price Per Quantity - Project Instructions

## Overview
A PWA tool for comparing product value by calculating price per unit. Designed for quick decision-making while shopping.

## Architecture & Tech Stack
- **Frontend**: Vanilla HTML5, Tailwind CSS (via CDN), and JavaScript.
- **PWA**: Service Worker (`sw.js`) and Web Manifest (`manifest.json`).
- **Styling**: **Paper & Glass** design system (`DESIGN_BRIEF.md`) using CSS custom properties for **Light** and **Dark** themes, paired with `IBM Plex Sans`, `IBM Plex Sans Thai`, and `IBM Plex Mono`.
- **Testing**: Vitest with JSDOM for logic and DOM verification.

## Development Conventions

### UI & Styling
- Use Tailwind CSS utilities together with the single-source-of-truth CSS tokens in `index.html`.
- **Themes**: Support both **Light** (`#F3F1EC` / `#FAF9F6` / `#E5481F`) and **Dark** (`#0F0F0E` / `#181817` / `#FF6A3D`, default) modes via `data-theme`, persisted in `localStorage` and toggled by `#themeToggle`. Avoid default Tailwind `slate`, `indigo`, `emerald`, or `violet` palettes.
- **Paper & Glass Separation**:
  - **Paper (Content layer)**: Flat surfaces (`paper-card`, `paper-input`), `1px` hairline borders, no box shadows.
  - **Liquid Glass Regular (Functional layer)**: `#calculatorModal` and `#resetModal` use `glass-regular` on `glass-scrim`, rendered as a centered dialog on desktop (`≥ 768px`) and a bottom sheet on mobile (`< 768px`), with `prefers-reduced-motion`, `prefers-reduced-transparency`, and `prefers-contrast` support.
- Interactive elements should have `active:scale-[0.97]` or similar feedback and ≥ 44×44px touch targets where applicable.
- **No Emojis**: Use 1.5px stroke SVG icons for UI actions; keep text clean.
- **Thai Language**: Use Thai for all user-facing labels and messages, with `tabular-nums` on numbers and prices.

### Comparison Logic
- **Winner**: The product with the lowest `unitPrice`.
- **Difference Calculation**: Show absolute difference and more-expensive percentage (`แพงกว่า`) relative to the winner: `(Price - WinnerPrice) / WinnerPrice * 100` (omitting percentage if `WinnerPrice === 0`).
- **Result Cards**: Results are displayed as Paper cards in `resultListEl`. Winners get a `Winner` badge.

### Safety & UX
- **Vibration**: Use the `vibrate()` helper for haptic feedback on interactions.
- **Confirmation**: Destructive actions (like Reset) MUST show a custom confirmation modal (`#resetModal`, dismissible with `Esc` or scrim click).
- **Calculator**: Inputs support a built-in calculator modal (`#calculatorModal`).

## Testing Standards
- All core logic in `app.js` must be exported and tested in `app.test.js`.
- Run tests using `npm test` (Vitest).
- Every new feature or bug fix requires a corresponding test case in `app.test.js`.

## Recent Updates
- Redesigned UI following **Paper & Glass** (`DESIGN_BRIEF.md`) with Light/Dark theme toggle (`#themeToggle`) and `IBM Plex` typography.
- Removed emojis and added Liquid Glass modal/bottom-sheet styling with accessibility fallbacks.
- Updated non-winner difference calculation from savings (`ประหยัดได้`) to markup (`แพงกว่า`) relative to the winner.
- Updated PWA icon to `https://cdn-icons-png.flaticon.com/512/5579/5579191.png` and bumped service worker cache to `price-comparison-v2`.
