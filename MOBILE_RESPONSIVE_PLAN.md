# Mobile Responsive Plan — Sidra Portfolio


## Status
- [x] Phase 0 — Fix App.tsx
- [x] Phase 1 — Mobile Navbar
- [x] Phase 2 — Mobile Hero
- [ ] Phase 3 — Mobile Industries
- [ ] Phase 4 — Mobile Testimonials
- [ ] Phase 5 — Mobile CTA
- [ ] Phase 6 — Mobile Service Cards
- [ ] Phase 7 — Mobile Strategy (no changes needed)
- [ ] Phase 8 — Mobile Footer
- [ ] Phase 9 — MobileLayout root + validation

## Context & Architecture

This portfolio was exported from Figma via the "Make" plugin. Every element in
`src/imports/WhoIAm.tsx` (~2600 lines) uses **absolute positioning with
hardcoded pixel values** at a 1440 px design width (e.g. `left-[132px]`,
`top-[2597px]`, `w-[1176px]`). The root component renders as:

```tsx
<div className="relative w-[1440px] h-auto" data-name="who i am">
```

`App.tsx` attempts to compensate with a CSS `scale()` transform:

```
scale-[0.4]   (xs/mobile)   → effective width ≈ 576 px
sm:scale-[0.5]              → effective width ≈ 720 px
md:scale-[0.65]             → effective width ≈ 936 px
lg:scale-[0.8]              → effective width ≈ 1152 px
xl:scale-90                 → effective width ≈ 1296 px
2xl:scale-100               → 1440 px (design width, correct)
```

**Why this is broken on mobile:**
1. `transform: scale()` does not change layout dimensions — the 1440 px div
   still occupies full layout width, producing horizontal scroll.
2. The page scroll height (~7500 px) is never reduced, so the page appears
   half-height on mobile and the backgrounds (defined separately in App.tsx)
   misalign.
3. Text scaled to 0.4× is unreadably small on a real phone.
4. The App.tsx background color blocks use hardcoded pixel heights
   (`h-[2457px]`, `h-[3971px]`, `h-[1046px]`) that don't match the scaled
   content.
5. Touch targets become ~0.4× their design size.

---

## Recommended Strategy

**Dual-layout: keep the 1440 px desktop DOM, add mobile-first alternative
layouts with `block md:hidden` / `hidden md:block`.**

- Desktop (≥ 768 px): leave all the absolute-positioned Figma code as-is.
- Mobile (< 768 px): render purpose-built, fluid components for each section
  that hide the desktop counterpart.

This avoids rewriting ~2600 lines of working desktop code, keeps the Figma
fidelity on desktop, and produces genuinely usable mobile layouts.

The one exception is `App.tsx` — it must be fixed regardless of device to stop
the horizontal overflow and broken backgrounds.

---

## Page Sections Reference

These are the sections inside `WhoIAm.tsx` and their approximate desktop y-
positions. Use `data-name` attributes and component names to navigate.

| # | Section | Component | Desktop y-range |
|---|---------|-----------|-----------------|
| 1 | Navbar | `Frame8` | 0–80 px |
| 2 | Hero copy + social proof | `Frame7` (`Frame6` + `Frame2`) | 80–900 px |
| 3 | Client logo strip | `Frame2` | ~820–900 px |
| 4 | "Where all-in-one…" heading | `Frame10` | ~1090–1230 px |
| 5 | Industries tabs + mockup | `IndustriesSection` | ~1300–2100 px |
| 6 | "Built for pros" + 4 client cards | `Group105` (`Frame11` + `Group42`) | ~2000–2400 px |
| 7 | CTA heading "Yes, Your ideas…" | `Frame15` | ~2597–2900 px |
| 8 | "Branded app" service card | `Group61` | ~3000–3900 px |
| 9 | "Website design" service card | `Group72` | ~3900–4800 px |
| 10 | "Frame32" service card | `Frame32` | ~4800–5600 px |
| 11 | Strategy section | `Group103` / `StrategySection` | ~5600–6400 px |
| 12 | iPhone mockup gallery + footer | `Group89`, `Group86`, `Frame34` | ~6400–7474 px |

---

## Implementation Plan

---

### Phase 0 — Fix App.tsx (REQUIRED FIRST, unblocks everything)

**File:** `src/app/App.tsx`

**Problems to fix:**
1. The scale wrapper causes horizontal overflow and wrong scroll height.
2. The three fixed background divs use hardcoded pixel heights that are wrong at
   every non-2xl breakpoint.
3. Custom cursor and mouse trail should be disabled on touch devices.

**Changes:**

```tsx
export default function App() {
  return (
    <div className="w-full min-h-screen overflow-x-hidden">
      {/* Hide cursor effects on touch devices */}
      <div className="hidden md:block">
        <CustomCursor />
        <MouseTrail />
      </div>

      {/* 
        Background layers: move these into WhoIAm.tsx as section-scoped
        backgrounds (see Phase 1 note below). For now, use percentage-based
        heights as a stopgap.
      */}

      {/* Desktop: keep scale wrapper only for ≥ md */}
      <div className="hidden md:block relative w-full flex justify-center">
        <div className="w-full max-w-[1440px] mx-auto">
          <div className="origin-top md:scale-[0.65] lg:scale-[0.8] xl:scale-90 2xl:scale-100">
            {/* Desktop backgrounds */}
            <div className="fixed inset-0 pointer-events-none">
              <div className="absolute bg-[#111343] h-[2457px] left-0 right-0 top-0 w-screen" />
              <div className="absolute bg-white h-[3971px] left-0 right-0 top-[2457px] w-screen" />
              <div className="absolute bg-[#111343] h-[1046px] left-0 right-0 top-[6428px] w-screen" />
              <div className="absolute bg-[rgba(17,19,67,0.5)] h-[1001px] left-0 right-0 top-[6428px] w-screen" />
            </div>
            <WhoIAm />
          </div>
        </div>
      </div>

      {/* Mobile: fluid layout */}
      <div className="block md:hidden">
        <MobileLayout />
      </div>
    </div>
  );
}
```

**Create `src/app/MobileLayout.tsx`** — imports and renders all mobile section
components (built in Phase 1–8). This is the mobile root component.

> **Note on backgrounds:** Long term, background colors should be section-scoped
> (each section owns its `bg-[#111343]` or `bg-white` div) rather than global
> fixed overlays. For now, mobile section components will include their own
> backgrounds.

---

### Phase 1 — Mobile Navbar

**File to create:** `src/app/components/mobile/MobileNavbar.tsx`

Content to port from `Frame8` (WhoIAm.tsx ~line 316):
- Left: "Sidra Batool" name in white
- Right: "Open Resume" pill button (links to Google Drive PDF)

```tsx
export function MobileNavbar() {
  return (
    <nav className="bg-[#111343] flex items-center justify-between px-5 py-4 sticky top-0 z-50">
      <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-white text-2xl">
        Sidra Batool
      </span>
      <a
        href="https://drive.google.com/file/d/1DNr_QcUbUXw1no-wMLf7XqmGeJ0JyTLh/view"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-[rgba(255,255,255,0.11)] border border-[rgba(255,255,255,0.22)] rounded-full px-4 py-2 text-white text-sm font-['Inter:Regular',sans-serif]"
      >
        Open Resume
      </a>
    </nav>
  );
}
```

---

### Phase 2 — Mobile Hero Section

**File to create:** `src/app/components/mobile/MobileHero.tsx`

Content to port from `Frame6` + `Frame2` (WhoIAm.tsx ~lines 460–808):
- Social proof pill (avatars + 5 stars + "50+ Reviews")
- "UX/UI Designer" heading
- Tagline text
- Client logo strip (scrollable row)

```tsx
export function MobileHero() {
  return (
    <section className="bg-[#111343] px-5 pt-10 pb-16 flex flex-col items-center gap-8 text-center">
      {/* Social proof pill — reuse Frame4 content */}
      <div className="bg-[#2a305b] flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#444970]">
        {/* Two avatar images side by side */}
        {/* Five star SVGs */}
        <span className="text-white text-xs font-['Open_Sans:Regular',sans-serif]">50+ Reviews</span>
      </div>

      {/* Headline */}
      <h1 className="font-['Inter:Bold',sans-serif] font-bold text-white text-[42px] leading-tight">
        UX/UI Designer
      </h1>

      {/* Tagline */}
      <p className="font-['Open_Sans:Medium',sans-serif] text-[#fafafa] text-base leading-relaxed max-w-[340px]">
        Design high-converting digital platforms that seamlessly combine
        products, people, and purpose under one consistent brand experience
      </p>

      {/* Client logo strip — horizontal scroll */}
      <div className="w-full overflow-x-auto pb-2 -mx-5 px-5">
        <div className="flex items-center gap-8 min-w-max">
          {/* Port the 6 logo SVG components from Frame2:
              Group20 (Ladderocity), Logo (Upwork-style), Layer1, Layer, Group4, Group13 */}
        </div>
      </div>
    </section>
  );
}
```

**Implementation note:** Extract the logo SVG components directly from `Frame2`
(WhoIAm.tsx ~lines 788–808) — they are self-contained SVG renders.

---

### Phase 3 — Mobile Industries Section

**File to modify:** `src/app/components/IndustriesSection.tsx`

**Problems:**
- Tab bar: 7 tabs in `flex gap-[67px]` → overflows on mobile
- Content: `w-[1155px]` mockup containers → don't fit mobile

**Changes needed in `IndustriesSection.tsx`:**

1. **Tab bar**: Add `overflow-x-auto` and `min-w-max` to each tab so the bar
   becomes horizontally scrollable on mobile:
   ```tsx
   {/* Replace the current tab container div className */}
   <div className="flex gap-4 md:gap-[67px] items-center overflow-x-auto pb-1 w-full md:justify-center scrollbar-hide">
     {industries.map((industry) => (
       <button
         key={industry}
         onClick={() => handleManualSelection(industry)}
         className={`${selectedIndustry === industry ? "bg-[#2d366a]" : "bg-transparent"}
           flex items-center justify-center px-4 py-1.5 rounded-full shrink-0 border-0
           transition-all cursor-pointer hover:bg-[#2d366a]/50 min-w-max`}
       >
         ...
       </button>
     ))}
   </div>
   ```

2. **Industry content containers**: Wrap in a horizontally-scrollable container
   on mobile:
   ```tsx
   <div className="w-full overflow-x-auto md:overflow-visible -mx-4 md:mx-0 px-4 md:px-0">
     {renderIndustryContent()}
   </div>
   ```
   Each rendered content div currently has `w-[1155px]` — keep as-is but let it
   scroll horizontally on mobile.

3. **Outer container**: Replace `w-[1156px]` with responsive width:
   ```tsx
   {/* Replace current container */}
   <div className="col-1 content-stretch flex flex-col gap-6 md:gap-[40px] items-center ml-0 mt-6 md:mt-[174px] relative row-1 w-full md:w-[1156px]" data-name="Industries">
   ```

**File to create:** `src/app/components/mobile/MobileIndustries.tsx`

For mobile, also create a simplified version of the section header ("Where all-
in-one meets best-in-class") with responsive text, and place the scrollable
IndustriesSection below it.

```tsx
export function MobileIndustriesSection() {
  return (
    <section className="bg-[#111343] py-12 flex flex-col items-center gap-8">
      <div className="px-5 text-center">
        <h2 className="font-['Inter:Bold',sans-serif] font-bold text-white text-[30px] leading-tight">
          Where all-in-one meets best-in-class
        </h2>
        <p className="font-['Open_Sans:Medium',sans-serif] text-[#fafafa] text-base mt-3">
          You don't need another tool. You need a designer to power your vision.
        </p>
      </div>
      {/* Reuse IndustriesSection — it will be made responsive above */}
      <IndustriesSection />
    </section>
  );
}
```

---

### Phase 4 — Mobile Testimonials ("Built for pros")

**File to create:** `src/app/components/mobile/MobileTestimonials.tsx`

Content from `Group105` (WhoIAm.tsx ~lines 1086–1093):
- `Frame11`: "Built for pros. Chosen by the best clients" heading
- `Group42`: 4 client photo cards (currently positioned with absolute `ml-[0px]`,
  `ml-[288px]`, `ml-[576px]`, `ml-[865px]` — a 1-column grid offset layout)

```tsx
const clients = [
  { name: "Dmitriy Ginzburg", title: "CEO, Mifcom", image: imgImage19 },
  { name: "Dawn Grant", title: "Mental Health Trainer", image: imgImage20 },
  { name: "Rohan Ramnarain", title: "CEO, Pharmachute", image: imgImage22 },
  { name: "Lance Kohler", title: "CEO, Ladderocity", image: imgImage23 },
];

export function MobileTestimonials() {
  return (
    <section className="bg-[#111343] py-12 px-5">
      <h2 className="font-['Inter:Bold',sans-serif] font-bold text-white text-[28px] text-center mb-8">
        Built for pros. Chosen by the best clients
      </h2>
      <div className="grid grid-cols-2 gap-4">
        {clients.map((client) => (
          <div key={client.name} className="relative rounded-2xl overflow-hidden h-[200px]">
            <img src={client.image} alt={client.name} className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />
            <div className="absolute bottom-3 left-3 right-3">
              <p className="text-white font-['Inter:Semi_Bold',sans-serif] font-semibold text-sm">{client.name}</p>
              <p className="text-white/70 font-['Inter:Regular',sans-serif] text-xs">{client.title}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
```

**Image imports**: Copy the import aliases for `imgImage19`, `imgImage20`,
`imgImage22`, `imgImage23` from WhoIAm.tsx lines 24–27.

---

### Phase 5 — Mobile CTA Section

**File to create:** `src/app/components/mobile/MobileCTA.tsx`

Content from `Frame15` (WhoIAm.tsx ~lines 1125–1132):
- "Yes, Your ideas deserve to exist and transform"
- "All design services at one place" subtext
- "Let's Get Started" button (links to Upwork)

```tsx
export function MobileCTA() {
  return (
    <section className="bg-white py-14 px-5 text-center flex flex-col items-center gap-6">
      <h2 className="font-['Inter:Bold',sans-serif] font-bold text-[#0a0a0a] text-[36px] leading-tight">
        Yes, Your ideas deserve to exist and transform
      </h2>
      <p className="font-['Inter:Medium',sans-serif] font-medium text-[#0a0a0a] text-lg">
        All design services at one place
      </p>
      <a
        href="https://www.upwork.com/freelancers/~01a7b8f5582b50fefd"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-gradient-to-r from-[#0291f4] to-[#4418d1] text-white font-['Inter:Semi_Bold',sans-serif] font-semibold text-lg px-8 py-4 rounded-full"
      >
        Let's Get Started
      </a>
    </section>
  );
}
```

---

### Phase 6 — Mobile Service Cards

There are three service cards in the white section (`Group61`, `Group72`,
`Frame32`). Each is a ~1156 × 800 px card with absolute-positioned content
inside.

**File to create:** `src/app/components/mobile/MobileServiceCards.tsx`

For each card, extract the key content and build a fluid card:

**Card 1 — "Branded app" (`Group61`, WhoIAm.tsx ~lines 1434–1443)**:
- Title: "Branded app"
- Subtitle: "Earn more by launching your own branded app for iOS and Android."
- 5 feature bullet points (from `Frame21`, lines 1333–1343)
- Inline testimonial quote (from `Group57`, lines 1393–1400): Dawn Grantt's quote
- Apple Store + Google Play buttons (from `Group48` / `Group49`)
- iPhone mockup image: `imgIMockupIPhone24`

**Card 2 — "Website design" (`Group72`)**: Similar structure; look for the
`Group72` component definition (search for `function Group72`).

**Card 3 — `Frame32`**: Similar; look for `function Frame32`.

```tsx
export function MobileServiceCards() {
  return (
    <div className="bg-white flex flex-col gap-8 px-5 py-12">
      {/* Branded App Card */}
      <div className="border border-[#ffd6c6] rounded-2xl overflow-hidden bg-gradient-to-br from-[#ffc1ab] to-[#ffe7dc] p-6">
        <h3 className="font-['Inter:Bold',sans-serif] font-bold text-[#0a0a0a] text-3xl mb-2">Branded app</h3>
        <p className="text-[#0a0a0a] text-base mb-6">
          Earn more by launching your own branded app for iOS and Android.
        </p>
        {/* Feature list */}
        <ul className="flex flex-col gap-2 mb-6">
          {["User-centered mobile UX", "Clear flows & wireframes", "Modern, high-fidelity UI", "Brand-aligned design systems", "Developer-ready Figma files"].map(f => (
            <li key={f} className="flex items-center gap-3">
              <span className="w-5 h-5 rounded-full bg-[#E15D33] flex items-center justify-center shrink-0">
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <span className="text-[#0a0a0a] font-['Inter:Medium',sans-serif] font-medium text-sm">{f}</span>
            </li>
          ))}
        </ul>
        {/* iPhone preview */}
        <img src={imgIMockupIPhone24} alt="App mockup" className="w-40 mx-auto mb-6" />
        {/* Testimonial */}
        <div className="bg-[#fff0e9] rounded-2xl p-4 text-sm text-[#0a0a0a]">
          <p className="italic">"Sidra has phenomenal, natural, gifted talent! I am happy to have found her."</p>
          <p className="mt-2 font-semibold">Dawn Grantt — Founder, Mind Mastered</p>
        </div>
        {/* App Store buttons */}
        <div className="flex gap-3 mt-6">
          <div className="bg-black rounded-xl px-4 py-2.5 text-white text-xs">
            <div className="text-[9px] opacity-70">GET IT ON</div>
            <div className="font-['Poppins:Medium',sans-serif] text-base">Apple Store</div>
          </div>
          <div className="bg-black rounded-xl px-4 py-2.5 text-white text-xs">
            <div className="text-[9px] opacity-70">GET IT ON</div>
            <div className="font-['Poppins:Medium',sans-serif] text-base">Google Play</div>
          </div>
        </div>
      </div>

      {/* TODO: Port Group72 (Website design card) with same pattern */}
      {/* TODO: Port Frame32 (third service card) with same pattern */}
    </div>
  );
}
```

**To complete this phase**, the implementing agent must read `Group72` and
`Frame32` from WhoIAm.tsx (search `function Group72` and `function Frame32`
to find their definitions) and apply the same mobile card pattern.

---

### Phase 7 — Mobile Strategy Section

**File to modify:** `src/app/components/StrategySection.tsx`

This component is already responsive (`w-full h-auto` image). **No changes
needed** — it works on mobile as-is.

---

### Phase 8 — Mobile Footer / iPhone Gallery

**File to create:** `src/app/components/mobile/MobileFooter.tsx`

The desktop footer (`Group88`, `Group89`) renders ~15 iPhone mockup images in
a complex scattered absolute-position layout (~6400–7474 px range). This is
not practical to replicate on mobile.

**Mobile approach**: Show a simplified 3-phone strip + the "Explore experience"
CTA + copyright.

```tsx
// Images to use: pick 3 representative phones from WhoIAm.tsx imports
// imgIMockupIPhone16, imgIMockupIPhone19, imgIMockupIPhone24
import imgIMockupIPhone16 from "../../../assets/c9194fad6a54a7def6c6afd4e5f327bdeaa66d2b.png";
import imgIMockupIPhone19 from "../../../assets/1680425c8f5d09a2fb6ad3002351c9301b4fd9df.png";
import imgIMockupIPhone24 from "../../../assets/c6698df3d86bdaacbec4262bad14749067a2034b.png";

export function MobileFooter() {
  return (
    <footer className="bg-[#111343] pt-12 pb-8 px-5 flex flex-col items-center gap-8">
      {/* Three phone mockups */}
      <div className="flex items-end justify-center gap-3">
        <img src={imgIMockupIPhone16} alt="" className="w-20 opacity-60" />
        <img src={imgIMockupIPhone19} alt="" className="w-28" />
        <img src={imgIMockupIPhone24} alt="" className="w-20 opacity-60" />
      </div>

      {/* "Explore all about my experience" CTA */}
      <a
        href="https://drive.google.com/file/d/1DNr_QcUbUXw1no-wMLf7XqmGeJ0JyTLh/view"
        target="_blank"
        rel="noopener noreferrer"
        className="backdrop-blur-[10px] bg-[rgba(98,98,98,0.42)] border border-[#c18bff] rounded-full w-full py-4 text-center text-white font-['Inter:Medium',sans-serif] font-medium"
      >
        Explore all about my experience
        <span className="ml-3 bg-gradient-to-r from-[#0291f4] to-[#4418d1] rounded-full px-4 py-2 text-sm font-semibold">
          View Resume
        </span>
      </a>

      {/* Copyright */}
      <p className="text-white/60 text-xs text-center">
        @ 2026 Sidra Batool All Rights Reserved
      </p>
    </footer>
  );
}
```

---

### Phase 9 — MobileLayout Root Component

**File to create:** `src/app/MobileLayout.tsx`

This is the mobile root rendered by `App.tsx` when `md:` breakpoint is not met.

```tsx
import { MobileNavbar } from "./components/mobile/MobileNavbar";
import { MobileHero } from "./components/mobile/MobileHero";
import { MobileIndustriesSection } from "./components/mobile/MobileIndustries";
import { MobileTestimonials } from "./components/mobile/MobileTestimonials";
import { MobileCTA } from "./components/mobile/MobileCTA";
import { MobileServiceCards } from "./components/mobile/MobileServiceCards";
import { StrategySection } from "./components/StrategySection";
import { MobileFooter } from "./components/mobile/MobileFooter";

export default function MobileLayout() {
  return (
    <div className="w-full min-h-screen">
      <MobileNavbar />
      <MobileHero />
      <MobileIndustriesSection />
      <MobileTestimonials />
      <MobileCTA />
      <MobileServiceCards />
      {/* Strategy section — already responsive */}
      <div className="bg-white py-12 px-5">
        <StrategySection />
      </div>
      <MobileFooter />
    </div>
  );
}
```

---

## Files to Create / Modify

| Action | File |
|--------|------|
| **Modify** | `src/app/App.tsx` |
| **Create** | `src/app/MobileLayout.tsx` |
| **Create** | `src/app/components/mobile/MobileNavbar.tsx` |
| **Create** | `src/app/components/mobile/MobileHero.tsx` |
| **Create** | `src/app/components/mobile/MobileIndustries.tsx` |
| **Create** | `src/app/components/mobile/MobileTestimonials.tsx` |
| **Create** | `src/app/components/mobile/MobileCTA.tsx` |
| **Create** | `src/app/components/mobile/MobileServiceCards.tsx` |
| **Create** | `src/app/components/mobile/MobileFooter.tsx` |
| **Modify** | `src/app/components/IndustriesSection.tsx` |

**Do not modify** `src/imports/WhoIAm.tsx` directly — changes there break
desktop and are risky. All desktop layout is hidden on mobile via `hidden
md:block` in App.tsx.

---

## CSS / Tailwind Notes

- Tailwind v4 is used with `@tailwindcss/vite` — **no `tailwind.config.*`
  file** exists. All classes are JIT-compiled automatically.
- Add `scrollbar-hide` class via `index.css` if needed for the tab scroll:
  ```css
  .scrollbar-hide::-webkit-scrollbar { display: none; }
  .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
  ```
- The `md` breakpoint is **768 px** in Tailwind's default config. This is the
  mobile/desktop split point used throughout the plan.

---

## Asset Imports

All images live in `src/assets/` with SHA-hash filenames. Import aliases are
already defined at the top of `WhoIAm.tsx` — copy the relevant imports into
each new mobile component rather than re-referencing by hash in new files.

---

## Validation Checklist

After implementation, verify on a 390 px viewport (iPhone 14):

- [ ] No horizontal scrollbar
- [ ] Navbar is readable and sticky
- [ ] Hero headline ≥ 36 px, readable
- [ ] Industry tabs scroll horizontally without wrapping
- [ ] Service cards are full-width and readable
- [ ] All CTA buttons are ≥ 44 px touch targets
- [ ] Footer is not cut off
- [ ] Desktop layout (≥ 768 px) is unchanged

Run `npm run dev` and use browser DevTools device emulation to test.
