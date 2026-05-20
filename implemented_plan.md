# Implemented Plan Notes

This document tracks implementation details that were not explicitly written in
`MOBILE_RESPONSIVE_PLAN.md`, plus the reason each choice was made. Keep adding
phase notes here when future work makes a practical adjustment to the original
plan.

## Phase 0 — Fix App.tsx

### Cursor and Trail Gating

**Implemented detail:** `CustomCursor` and `MouseTrail` are mounted through a
runtime media-query hook that checks:

```css
(min-width: 768px) and (hover: hover) and (pointer: fine)
```

**Original plan:** The plan showed a Tailwind-only wrapper:

```tsx
<div className="hidden md:block">
  <CustomCursor />
  <MouseTrail />
</div>
```

**Reason:** The goal was to hide these effects on touch devices. Width alone is
not enough because some touch-capable devices can be `md` or wider. The runtime
query keeps the effects limited to desktop-style pointer devices with hover and
a fine pointer.

### Desktop Background Placement

**Implemented detail:** The desktop background layers are rendered as a
desktop-only, viewport-anchored sibling before the scaled desktop content:

```tsx
<div className="hidden md:block fixed inset-0 ...">
  ...
</div>
```

**Original plan:** The sample Phase 0 code placed the background block inside
the scaled desktop wrapper.

**Reason:** Placing fixed background layers inside the centered/scaled wrapper
caused a visible empty strip on the left side of the desktop viewport. Keeping
the backgrounds outside that wrapper preserves the intended full-viewport
background while still hiding them on mobile.

## Phase 1 — Mobile Navbar

Implemented as in Plan

## Phase 2 — Mobile Hero

### Social Proof Pill Layout

**Implemented detail:** The mobile hero recreates the `Frame4` social proof
pill with the same two avatar assets, star SVG path, text, fonts, and colors,
but uses a straightforward flex row for the avatar/star/text layout.

**Original plan:** Reuse `Frame4` content from `WhoIAm.tsx`.

**Reason:** The desktop Figma export uses nested grid wrappers and offset
classes that are unnecessary in the mobile-only component. The flex row keeps
the same visual/content contract while making the mobile pill easier to maintain.

## Phase 3 — Mobile Industries

No implementation notes yet.

## Phase 4 — Mobile Testimonials

No implementation notes yet.

## Phase 5 — Mobile CTA

No implementation notes yet.

## Phase 6 — Mobile Service Cards

No implementation notes yet.

## Phase 7 — Mobile Strategy

No implementation notes yet.

## Phase 8 — Mobile Footer

No implementation notes yet.

## Phase 9 — MobileLayout Root + Validation

No implementation notes yet.
