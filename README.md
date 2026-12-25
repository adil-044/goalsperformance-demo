# Goals Performance Centre — booking demo

Demo preview site for **Goals Performance Centre** (Coach Marc St. Pierre, Cambridge, ON), built by [Uptisement](https://uptisement.com).

Live: https://adil-044.github.io/goalsperformance-demo/

## Stack

- Next.js 15 (App Router) static export
- TypeScript + Tailwind CSS
- Framer Motion
- Self-hosted `@fontsource` fonts (Fraunces + Poppins)

## Honesty / demo rules

- No phone numbers, `tel:` links, or email addresses for the business
- No prices, testimonials, ratings, guarantees, or invented claims
- Clear “Demo by Uptisement” labelling
- `noindex, nofollow` + `robots.txt` disallow all

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Static output lands in `out/` and deploys to GitHub Pages via `.github/workflows/pages.yml` on push to `main`.
