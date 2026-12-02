# Iron Forest Gym: Scroll-Driven Walkthrough

A scroll-driven landing page built with Next.js 16 (App Router), React 19, strict TypeScript, Tailwind v4, Lenis, GSAP ScrollTrigger and React Three Fiber. A fixed WebGL stage walks the camera through a gym built entirely from code (entrance, Iron Floor, turf, recovery suite, forge portal) as you scroll. There are no model files, image downloads or external asset URLs, so nothing can 404 and it works straight out of the box.

## Setup

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000. Other scripts: `npm run build`, `npm start` and `npm run typecheck`.

Starting from scratch, these are the same dependencies:

```bash
npm install next react react-dom lenis gsap three @react-three/fiber @react-three/drei lucide-react
```

```bash
npm install -D typescript @types/react @types/react-dom @types/node @types/three tailwindcss @tailwindcss/postcss postcss
```

## Aesthetic direction

Raw industrial forest. The palette is deep charcoal `#0B0D0C`, steel `#181C1A`, forest emerald `#1E4D3B`, ember amber `#E85D04` and off-white `#F4F4F2`. Type is Big Shoulders (condensed display), Manrope (body) and JetBrains Mono (HUD labels). The lighting changes per zone: warm amber at the door, cool white over the iron, emerald on the turf, sauna orange with plunge teal in recovery, and an ember glow at the portal.

## Architecture & animation pipeline

```
wheel/keys/touch ─▶ native scroll ─▶ Lenis (smooths wheel only)
                                    │  driven by gsap.ticker (one rAF loop)
                                    ▼
                           ScrollTrigger.update()
                ┌───────────────────┼─────────────────────┐
     per-zone triggers        reveal tweens         nav progress bars
     write scrollState        (useReveal)           (direct style writes)
     + set activeZone
                │
                ▼
   R3F useFrame reads scrollState every frame (no React renders)
   → Catmull-Rom camera path, smoothstep "settle" at each zone,
     damped lerp, fog/light colour blend
```

- **`LenisProvider.tsx`** creates Lenis with `syncTouch: false`, so touch keeps native momentum and iOS/Android scrolling isn't hijacked. It drives Lenis from `gsap.ticker`, creates one ScrollTrigger per zone, and exposes `scrollToZone` / `setScrollLocked`. All of it is cleaned up on unmount.
- **`lib/scrollState.ts`** is a mutable object shared between the DOM and WebGL. Writing to it never triggers a React render, which keeps scroll scrubbing off the reconciler.
- **`GymWalkthroughCanvas.tsx`** paints a CSS gradient backdrop per zone first (instant first paint, and the fallback when WebGL is missing). It loads the canvas with `next/dynamic({ ssr: false })` and shows a preloader until the first lit frame. It also wraps WebGL in an error boundary and draws the legibility scrims.
- **`GymScene.tsx` / `GymSet.tsx`** hold the camera rig, the zone lights, the dust and the procedural set. Repeated items (plates, uprights, dumbbells, pillars, light bars) use drei `<Instances>`. Materials are shared and disposed together (`useGymMaterials.ts`). Textures are generated on a canvas at runtime (`textures.ts`).

## Directory structure

```
app/
  layout.tsx            fonts, metadata, viewport
  page.tsx              providers + stage + nav + sections
  globals.css           Tailwind v4 @theme tokens, glass, dialog motion
  api/booking/route.ts  validated booking endpoint
components/
  providers/LenisProvider.tsx
  stage/GymWalkthroughCanvas.tsx  StageCanvas.tsx  GymScene.tsx
        GymSet.tsx  useGymMaterials.ts  textures.ts
  nav/ZoneNav.tsx       top bar, desktop zone rail, mobile progress + CTA
  sections/Hero.tsx  StrengthZone.tsx  ConditioningZone.tsx
           RecoveryZone.tsx  MembershipZone.tsx  ZoneHeader.tsx
  booking/BookingProvider.tsx  TrialBookingModal.tsx
  ui/useReveal.ts
lib/  zones.ts  plans.ts  scrollState.ts  useMediaQuery.ts
```

Tailwind v4 is configured in CSS. The color tokens, fonts and type scale live in the `@theme` block of `app/globals.css`, so there is no `tailwind.config.ts`.

## Accessibility

- Native scrolling stays in charge. Space, PageUp/PageDown, arrow keys, Tab focus and screen readers all work. The zone rail uses real buttons, and a nav jump moves focus to the section heading.
- With `prefers-reduced-motion`, Lenis is off, the camera cuts between fixed shots behind a 300 ms fade instead of flying, reveals become opacity-only, and pointer parallax is disabled.
- The booking form uses the native `<dialog>` with `showModal()`, which provides the focus trap, makes the page behind inert, and closes on Escape. Errors are linked to their fields with `aria-describedby`.
- Text sits on glass panels plus vignette and gradient scrims to meet WCAG AA contrast. Ember on charcoal is about 5.5:1.

## Performance & mobile tuning

- On desktop the canvas renders continuously (`frameloop="always"`) for the dust and pointer parallax. On touch devices and with reduced motion it renders only on demand: scroll events wake it, and it sleeps once the camera settles.
- DPR is capped at 1.75 on desktop and 1.25 on mobile, and `AdaptiveDpr` lowers it under load. Mobile also turns off MSAA, uses a wider FOV for portrait screens, and draws fewer dust particles.
- The scene uses 7 static point lights plus one key light that follows the camera. There are no shadows or post-processing passes, which keeps the GPU cost low.
- No layout shift: the stage is `position: fixed`, reveal elements are hidden in a layout effect before paint, and fonts load through `next/font`.
- The 3D bundle is code-split and loads after hydration, so it doesn't delay First Contentful Paint.

## Real photos of the gym

The 3D set is modelled on photos of the real interior: wood floor, hexagon LED ceiling, a moss wall with the gold sign and terrarium, green velvet sofas, a teal LED pillar, a yellow ceiling truss and yellow/black equipment. `docs/interior-map.svg` is the top-down plan. It shows each camera stop and which photo covers it.

- **Photo mattes** (`PhotoMatteLayer` in `GymScene.tsx`): when the camera rests at a zone that has a photo, the photo fills the screen. When you scroll on, it fades into the 3D model of the same space. Zone 01 uses `lounge.webp` and zone 02 uses `floor.webp`.
- **Photo textures**: the terrarium and the gold sign are cut out of the lounge photo and mapped onto the 3D moss wall. The forest mural door is mapped onto the 3D door at the Join stop.
- **Fallback**: without WebGL, and with reduced motion, the same photos are used as CSS backgrounds.
- **Configuration**: everything is set in `lib/gymPhotos.ts`. Set `USE_PHOTO_MATTES = false` for pure 3D. To cover zones 03 and 04, take the shots listed on the map, put them in `public/gym/` and add a matte entry.

The originals stay in `/Images`. The web versions were resized or cropped into `public/gym/`.

## Wiring real bookings

`app/api/booking/route.ts` validates each request and returns a reference number, but it only logs the booking on the server. Connect your CRM, email or booking system where the route says so. The prices, address and hours are sample content: edit them in `lib/plans.ts`.
