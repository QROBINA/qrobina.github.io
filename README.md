# Maxim — Portfolio

Editorial-luxury one-page portfolio for an independent web designer.
Bilingual (EN / RU), elegant scroll animations, fast on every device.

## Stack

- **React 18** + **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (scroll reveals, parallax — all `transform`/`opacity`, reduced-motion aware)
- **Lucide** icons

## Run

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → /dist
npm run preview  # preview the production build
```

## Where to customize

| What | File |
|------|------|
| All text (EN + RU) | `src/i18n.jsx` |
| Projects (titles, tags, links) | `src/data/projects.js` |
| Colors / fonts / tokens | `src/index.css` (`@theme` block) |
| Telegram username | `src/components/Contact.jsx` → `TELEGRAM` |

## Replacing placeholder images

Drop real screenshots into `public/projects/` and update the `image`
paths in `src/data/projects.js`. For best performance export as **WebP**
(e.g. `project-1.webp`) at ~1600px wide.

- `public/projects/hero-fill.svg` — the image revealed *through* the giant
  hero word. Swap for any photo/texture to change the hero's character.
- `public/projects/project-1.svg` … — project thumbnails. `project-1` also
  appears as the small overlapping card in the hero.

## Notes

- Animations honor `prefers-reduced-motion` (reveals become instant).
- No scroll-jacking — native scroll is preserved for mobile reliability.
- Hero uses `background-clip: text` for the image-through-letters effect.
