# Mobile Menu & Drawers (Language/Currency/Theme) — Implementation Plan

Owner: graziozi10@mail.ru
Status: in_progress
Updated: 2025-09-24

## Goals
- Mobile settings menu overlays Bottom Navigation and blocks page scroll while open.
- Remove stray label "navigation.settings" from mobile slide-over.
- In mobile settings: show three full-width actions with labels: Language, Currency, Theme.
- On tap, open a bottom Drawer (vaul) with title and a close icon. Drawer is pinned to bottom, uses % viewport height, overlays everything (z-index), and its content scrolls if overflow.
- Maintain a11y (aria-*), reduce CLS/LCP risk, keep SEO-friendly structure.

## Architecture Notes
- UI: use existing `front/src/components/ui/drawer.tsx` (vaul). Bump z-index above BottomNav.
- Separate per-feature drawers:
  - `features/lang-switcher/LanguageDrawer.tsx`
  - `features/currency/CurrencyDrawer.tsx`
  - `features/theme-switcher/ThemeDrawer.tsx`
- Header mobile slide-over updated in `widgets/header/Header.tsx`.
- Scroll lock: add/remove `overflow-hidden touch-none` on `<body>` while mobile slide-over is open.

## Tasks
- [x] Read front/README.md and server/README.md to align with architecture and SEO/a11y guidance
- [x] Analyze current Header mobile menu and BottomNav z-indexes
- [ ] Increase z-index of mobile slide-over and overlay above BottomNav
- [ ] Lock page scroll when mobile slide-over is open
- [ ] Remove `navigation.settings` text from mobile slide-over header
- [ ] Create Language drawer with full list, sticky header: title + close, content scrollable
- [ ] Create Currency drawer with selection, sticky header, refresh rates action if needed
- [ ] Create Theme drawer with themes list, sticky header
- [ ] Replace mobile slide-over content with three full-width buttons that open drawers
- [ ] Ensure drawers have h-[60–70vh], max-h, overflow-y-auto; overlays have highest z-index
- [ ] A11y: aria-modal, aria-labelledby, aria-label, focusable close button; keyboard accessible
- [ ] Visual QA: drawers cover BottomNav; mobile slide-over covers BottomNav; no background scroll; overlay click closes
- [ ] Performance: avoid layout shift; keep images lazy; no heavy work on open
- [ ] Update docs if needed (not required now)

## Test Checklist
- [ ] Open mobile menu → page behind cannot scroll; menu sits above BottomNav
- [ ] No "navigation.settings" text appears
- [ ] Buttons are full-width with labels (Language, Currency, Theme)
- [ ] Each button opens a bottom drawer with header + close; drawer z-index above all
- [ ] Long lists scroll inside drawer; background remains locked
- [ ] Selections update app state (i18n language, currency slice, theme provider)

## Notes
- Using existing Redux/i18n/theme providers; no API changes.
- Drawer uses `vaul`; overlays/content z-index bumped to avoid stacking issues.
