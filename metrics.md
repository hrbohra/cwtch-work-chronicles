# Metrics — by the numbers

A snapshot of the platform and the engineering behind it. Figures are from the
live build and production system.

## Catalogue & scale

| Metric | Value |
|---|---|
| Supplier catalogues unified | 12 |
| Products in the catalogue | 6,446 |
| Configurable options (made-to-order wardrobes) | ~29,700 |
| Configurable ranges | 58 |
| Pages pre-rendered at build | 6,475 |
| Product images on CDN | 30,000+ |
| Sitemap URLs | ~6,465 |

## Performance & cost

| Metric | Before | After |
|---|---|---|
| Catalogue data shipped to the browser | 17.5 MB | 0 |
| Server runtime data (gzipped) | ~25 MB | ~0.9 MB |
| Projected hosting at scale | £120–800 / mo | ~£5 / mo (flat) |
| Type-check (after build-tooling fix) | out-of-memory | ~8 s |
| Full production build | — | ~6 min |

## Usability engineering

| Metric | Value |
|---|---|
| Duplicate colour tiles collapsed into pickers | 986 |
| Wardrobe variants folded into family cards | 349 → ~90 |
| Empty product descriptions | 2,254 → 0 |

## Platform milestones

| Work | Note |
|---|---|
| Framework major-version upgrade | Next.js 14 → 15, React 18 → 19 |
| Hosting re-platform | Metered cloud → flat edge deployment |
| Client-bundle reduction | 17.5 MB catalogue blob removed |
| Commerce hardening | Server-side price validation, order persistence, webhook de-duplication |
| Compliance | GDPR consent, CSP, VAT, statutory returns rights |

---

*All figures describe the shape and impact of the work. No supplier, pricing, or
security details are disclosed — see the [README](./README.md) note on
confidentiality.*
