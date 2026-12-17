# Mahrukh Muzzamil · portfolio

Pastel, motion-heavy portfolio built with React + Vite, Tailwind v4, `motion` (Framer Motion), three.js via React Three Fiber, and Lenis smooth scrolling.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/, deploy anywhere (Vercel, Netlify, GitHub Pages)
```

## Where things live

- All content (experience, projects, skills, achievements, links): `src/data.js`
- 3D girl avatar in the hero (follows your cursor, blinks, waves): `src/components/Avatar3D.jsx`
- "Hall of work" card tunnel (scroll walks you down a 3D corridor of experience cards): `src/components/CardTunnel.jsx`
- Kawaii letter animation used in every heading: `src/components/KawaiiText.jsx`
- Colours and fonts: the `@theme` block in `src/index.css`

The tunnel switches to a plain card list on screens narrower than 900px and for visitors with "reduce motion" turned on.

Note: `package.json` pins rollup to its WebAssembly build (`overrides`) because Windows Application Control on this laptop blocks rollup's native binary.
