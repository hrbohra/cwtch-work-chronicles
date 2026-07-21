# 01 · Platform overview

**A full-stack, multi-brand furniture e-commerce platform — built and operated as
a real business, not a demo.**

![The storefront homepage](../assets/home.png)

## What it is

[Cwtch Comfort](https://www.cwtchcomfort.com) is a live furniture retailer serving
South Wales, with two physical showrooms and a national online catalogue. The
website is the storefront for **6,446 products** drawn from **twelve** supplier
ranges — sofas, beds, mattresses, wardrobes, dining, living, and accessories —
plus configurable made-to-order lines with nearly **30,000** options.

I designed, built, and run the entire platform end to end: data pipeline,
storefront, checkout, admin, hosting, and the marketing tooling around it.

## The stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js (App Router), React, TypeScript | Static generation for a huge catalogue; server components keep the client lean |
| Rendering | ~6,475 pages pre-rendered at build; a thin dynamic layer for search, cart, and checkout | Speed and cost — most of the site is static and free to serve |
| Data | A build-time catalogue compiled from supplier feeds into a single normalized schema | One shape to reason about, regardless of source |
| Payments | Hosted checkout with server-side validation | PCI burden stays with the provider; prices are never trusted from the client |
| Media | Object-storage CDN, 30,000+ images | Image bandwidth is the #1 cost driver for furniture sites — kept entirely off the app's meters |
| Hosting | Edge platform, migrated for cost (see [doc 06](./06-performance-and-cost-migration.md)) | Flat, predictable pennies instead of metered risk |
| Observability | Error tracking, consent-gated analytics | Know when something breaks; respect privacy law |

## The shape of the work

This wasn't a single build — it's an evolving platform. Over its life I have:

- **Onboarded suppliers one at a time**, each with its own ingest tooling, as the
  catalogue grew from a few hundred products to 6,446.
- **Redesigned the product page** around photography, with finish switchers and a
  range rail, then reworked the shop grid to group colourways and product families.
- **Hardened it for real revenue** — legal pages, VAT handling, GDPR consent,
  order persistence, an admin area, and an end-to-end checkout with server-side
  price validation.
- **Re-platformed the hosting** to escape a metered bill that scaled with bot
  traffic, including a framework major-version upgrade along the way.
- **Built the marketing engine** — an automated system that turns live catalogue
  data into social posts, ad creatives, and print signage.

Each of those is its own case study in this repository. Together they're the
answer to *"how much work went into this?"* — a lot, across data engineering,
front-end craft, commerce, infrastructure, and cost engineering.
