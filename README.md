# Cwtch Work Chronicles

> The engineering behind **[Cwtch Comfort](https://www.cwtchcomfort.com)** — a
> live, multi-brand furniture e-commerce platform I designed, built, and run.

![The Cwtch Comfort storefront](./assets/home.png)

<p align="center"><em>The live storefront at <a href="https://www.cwtchcomfort.com">cwtchcomfort.com</a>. Everything below is how it's built.</em></p>

Most of my strongest work lives in a private production repository. **This is the
public record of it** — the problems, the decisions, and the results — documented
in enough depth to show the craft, without exposing the platform's internals,
data, or trade secrets.

**In one line:** I turned twelve inconsistent supplier catalogues into a single,
fast, fully shoppable store of **6,446 products** and nearly **30,000
configurable options**, then engineered the whole thing down to a **~£5/month**
hosting bill that stays flat no matter how much traffic (or how many bots) hit it.

---

## By the numbers

| | |
|---|---|
| Supplier catalogues unified | **12** |
| Products in the live catalogue | **6,446** |
| Configurable product options (wardrobes) | **~29,700** |
| Pages pre-rendered at build | **6,475** |
| Product images served from CDN | **30,000+** |
| Data shipped to the browser, before → after | **17.5 MB → 0** |
| Server runtime data, before → after | **~25 MB → ~0.9 MB** (gzipped) |
| Projected hosting at scale, before → after | **£120–800/mo → ~£5/mo** |
| Duplicate listings collapsed into colour pickers | **986** |
| Empty product descriptions remaining | **2,254 → 0** |

Full breakdown in **[metrics.md](./metrics.md)**.

## The platform at a glance

```mermaid
flowchart LR
    subgraph SRC["12 supplier catalogues"]
      FEEDS["PDF · CSV · spreadsheet feeds<br/>(every one a different shape)"]
    end
    FEEDS --> ING["Ingestion &amp; normalization<br/>pipeline"]
    ING --> CAT[("Unified catalogue<br/>6,446 products")]
    CAT --> BUILD["Static site generation<br/>6,475 pages"]
    BUILD --> EDGE["Global edge CDN"]
    IMG[("Image CDN<br/>30k+ assets")] --> EDGE
    EDGE --> USER((Shoppers))
    USER --> API["Dynamic services<br/>search · cart · checkout"]
    API --> PAY["Payments"]
    API --> ORD[("Order store")]
```

## A visual tour

**The shop — 6,446 products, made browsable.** Filters with live facet counts,
plus colourway and family grouping, turn an overwhelming catalogue into something
a human can actually shop. (Here: 336 sofa *ranges* standing in for thousands of
individual pieces.)

![Shop grid with filters and range grouping](./assets/shop-grid.png)

**Made-to-order, configured.** The wardrobe builder walks a shopper through
finish, width, door style, and trim — inferring which combinations are valid from
source data that never states them outright. *(Supplier mark redacted.)*

![The wardrobe configurator](./assets/configurator.png)

**A product page built around photography.** Real dimensions, a size grid, a
free finish switcher across dozens of swatches, and honest VAT-inclusive pricing
with genuine savings.

![Product detail page](./assets/product-page.png)

---

## What's inside

Seven case studies, each a real problem → the approach → the measured outcome:

1. **[Platform overview](./docs/01-platform-overview.md)** — what it is, the stack, and the shape of the work.
2. **[The data pipeline](./docs/02-data-pipeline.md)** — turning twelve incompatible supplier feeds into one clean catalogue.
3. **[The product configurator](./docs/03-product-configurator.md)** — a multi-axis wardrobe builder inferred from messy source data.
4. **[Catalogue intelligence](./docs/04-catalogue-intelligence.md)** — grouping, de-duplication, and enrichment that made 6,446 products browsable.
5. **[Commerce & trust](./docs/05-commerce-and-trust.md)** — payments, tamper-proof pricing, orders, admin, and compliance.
6. **[Performance & the cost migration](./docs/06-performance-and-cost-migration.md)** — how a runaway cloud bill became flat pennies.
7. **[Marketing automation](./docs/07-marketing-automation.md)** — an in-house design-to-render pipeline for social and print creatives.

Short, sanitized code excerpts illustrating a few of the key patterns live in
**[`/snippets`](./snippets/)**.

## Selected problems I solved

- Twelve suppliers, twelve completely different data formats (PDFs with pricing
  tables, GH-style CSVs, spreadsheets) — normalized into one schema with
  idempotent, per-source update tooling so a single brand can be refreshed
  without rebuilding the world.
- A **17.5 MB** catalogue blob was being shipped into the browser bundle. I moved
  it out entirely — the client now resolves cart contents through a tiny API —
  without shrinking the catalogue (it doubles as a reference catalogue).
- A furniture **wardrobe configurator** that has to infer door-count, style, and
  finish combinations from price lists that don't state them consistently.
- A cloud bill that could balloon to **£120–800/month** under bot traffic,
  re-architected to a **~£5/month flat** edge deployment — including slimming
  server runtime data from ~25 MB to ~0.9 MB gzipped to fit strict Worker limits.
- A framework major-version upgrade (Next.js 14 → 15, React 18 → 19) that
  surfaced a genuine V8 out-of-memory build crash — diagnosed to the parser and
  fixed with a data-encoding change.
- **986** near-duplicate colour variants collapsed into single listings with
  colour pickers, and **349** wardrobe variants folded into ~90 family cards —
  turning an overwhelming grid into something a human can shop.

## A note on what's *not* here

This is a deliberately careful portfolio. It contains **no** production source,
**no** supplier identities or trade terms, **no** pricing or margin data, and
**no** security or infrastructure configuration. Descriptions stay at the level
of *what and why*, never *how to reproduce or exploit*. Screenshots are of the
public live storefront, with supplier brand marks omitted. That restraint is
part of the work: the platform is a live business and a foundation I intend to
productise.

## License & contact

Source-available for evaluation, **not** open source — see **[LICENSE](./LICENSE)**.
Please don't reuse the code, patterns, or writing without permission.

**Harsh Bohra** · [harshrbohra@gmail.com](mailto:harshrbohra@gmail.com) ·
building & operating [cwtchcomfort.com](https://www.cwtchcomfort.com)

Interested in a platform like this for your own retail business, or in working
together? Get in touch.
