# GASTRIVA — Mediterranean Fine Dining

A faithful recreation of the **GASTRIVA** restaurant website (Mediterranean fine dining in Miami Beach), built with **React + TypeScript + Vite** and **Framer Motion** for the animation layer.

## Pages

- **Home** (`/`)
- **About** (`/about`)
- **Menu** (`/menu`)
- **Journal** (`/journal`) + article routes (`/journal/the-mediterranean-table`, `/journal/behind-the-kitchen`, `/journal/an-evening-of-elegance`, `/journal/seasonal-ingredients`)
- **Events** (`/events`) + event routes (`/events/mediterranean-evening`, `/events/the-chefs-table-experience`, `/events/winter-flavors-celebration`)
- **Contact** (`/contact`)
- **Reservation** (`/reservation`)

## Stack & design

- React 19, React Router 7, Framer Motion 15, Vite 8
- Design tokens live in `src/index.css` (palette, typography, components)
- All copy, menu data, and page content live in `src/data.ts`
- Animation helpers (reveal / stagger / hero load-in variants) in `src/anim.tsx`

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build to dist/
```

## Notes

- The reference site's hosted images are not reachable from this environment, so matching photography is bundled under `public/images/`.
- Fonts (Playfair Display, Great Vibes, Inter) load from Google Fonts.
