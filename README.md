# Merabet Law Firm — Landing Page

React + Vite + Tailwind CSS landing page for Merabet Law Firm, with an animated
GPU shader hero background (`shaders`) and `lucide-react` icons.

## Stack

- React 18 (JavaScript / `.jsx`, no TypeScript)
- Vite
- Tailwind CSS 3.4
- `shaders` (`shaders/react`) — Swirl + ChromaFlow + FlutedGlass + FilmGrain composited in `src/components/ShaderHero.jsx`
- `lucide-react`

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Structure

```
src/
  components/
    Navbar.jsx          desktop pill navbar + mobile menu trigger
    MobileMenu.jsx       bottom-sheet mobile nav
    Hero.jsx              hero content + shader background
    ShaderHero.jsx        Swirl/ChromaFlow/FlutedGlass/FilmGrain composition
    About.jsx              "About Our Firm" section
    PracticeAreas.jsx    practice-area cards with hover-expanding buttons
    RollButton.jsx         shared CTA pill with text-roll + rotating arrow
    SectionBadge.jsx      numbered eyebrow badge (01 / 02 style)
  hooks/
    useLondonTime.js       live HH:MM clock in Europe/London
  index.css                Tailwind directives + .liquid-glass / .liquid-glass-strong
  App.jsx
  main.jsx
```

## Palette

| Token       | Hex       |
|-------------|-----------|
| Dark Navy   | `#0F172A` |
| Gold        | `#C9A227` |
| White       | `#FFFFFF` |
| Light Gray  | `#F5F5F5` |

## Notes

- The hero shader accent color is Gold (`#C9A227`), swapped in for the swirl/flow
  layers' default orange — settings otherwise match the original composition.
- Practice-area images are placeholder stock photography; swap the `src` values
  in `PracticeAreas.jsx` / `About.jsx` for licensed firm photography before shipping.
- Layout container is capped at `max-w-[1440px]` throughout.
