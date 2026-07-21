# 07 · Marketing automation

**An in-house system that turns live catalogue data into finished social posts,
ad creatives, and print signage — automatically.**

## The problem

A shop needs a constant stream of marketing. Doing it by hand — pick a product,
open a design tool, lay out a post, write a caption, resize for every platform,
repeat daily — is a part-time job the business doesn't have time for. And it
doesn't scale: a 30-day campaign is 100+ individual assets.

## The approach

I built a small design-to-render pipeline that treats a marketing asset the way
the site treats a page: **data in, finished asset out.**

```mermaid
flowchart LR
    CAT[("Live catalogue<br/>(real products &amp; prices)")] --> FEED["Curated feed<br/>(deepest genuine discounts + showcase)"]
    FEED --> TMPL["Templated designs<br/>(multiple visual themes)"]
    TMPL --> RENDER["Headless render<br/>→ pixel-exact images"]
    FEED --> CAP["Caption generator<br/>(on-brand, per platform)"]
    RENDER --> OUT["Finished assets"]
    CAP --> OUT
```

- **Multiple visual themes**, each faithful to a design brief, rendered at exact
  output sizes for every placement (feed, story, link card, print poster,
  pavement sign, roundabout banner).
- **Driven by real catalogue data** — the same normalized product data that
  powers the shop — so prices, savings, and details are always correct.
- **Honest by construction** — discount badges only appear on genuine markdowns;
  every asset states *what the price buys* so a room or set photo can't be
  mistaken for an all-in price; no unsupported claims.
- **Deterministic captions** per product, tailored per platform, following a
  written brand voice guide.
- **Batch generation** — a full 30-day, 100-post calendar renders from one
  command, with no product repeated on the same day.

## Beyond social

The same engine produces **print-ready artwork**: A-board pavement signs, large
roundabout banners, and website hero banners — all from the same product feed and
brand system, so everything the business shows the world stays consistent.

There's also a documented path to full automation: assets can be published to
social platforms via their official APIs on a schedule, closing the loop from
"catalogue changed" to "posts are live" with no manual step.

## Why it's here

It shows range. This isn't the storefront — it's a *second* system, built to a
design brief, solving a real operational cost with the same
data-in-finished-artefact-out discipline. It's also the seed of a product: a
marketing engine that any catalogue retailer would want.

> **Deliberately omitted:** the generator itself and its templates are kept
> private as a productisable asset. This describes the approach, not the
> implementation.
