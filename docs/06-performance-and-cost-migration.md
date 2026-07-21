# 06 · Performance & the cost migration

**How a hosting bill that could hit £120–800/month under bot traffic became a
flat ~£5/month.**

This is the case study I'm proudest of, because it's pure engineering leverage:
the same site, the same features, an order-of-magnitude cheaper and faster.

## The problem

The platform ran on a metered cloud host. That's fine until you look at what
*scales the meter* on an image-heavy catalogue site with 6,475 pages and a public
sitemap: **data transfer, edge requests, and render invocations — all of which a
single search-engine crawler or scraper can drive through the roof.** Modelled at
realistic traffic, the bill ranged from ~£20 quiet to **£120–800/month** busy,
and it spiked unpredictably with bot activity. For a small retailer, that's an
unacceptable open-ended liability.

## Finding the fat

Two problems dominated:

1. **A 17.5 MB catalogue blob was being shipped into the browser bundle.** Every
   visitor was downloading the entire product database to render a page.
2. **The whole ~25 MB catalogue was being bundled into server functions**, making
   every dynamic render heavy and slow to start.

## The fixes

**Get the catalogue out of the browser.** The client now stores only product
*references* and resolves cart contents through a tiny API call — so the 17.5 MB
blob left the bundle entirely, *without* shrinking the catalogue (it doubles as a
reference catalogue for the business). First-load JavaScript dropped
dramatically.

**Slim the server runtime data.** I split the catalogue into a full build-time
copy (used only when pre-rendering pages) and a **slim runtime copy** carrying
only the fields the live services actually need. Result: server runtime data went
from **~25 MB to ~0.9 MB gzipped** — a prerequisite for the next step.

**Move to the edge.** With images already on a free-egress CDN and the runtime
data now tiny, the site could move to an edge platform where the ~6,475 static
pages are served free and unlimited, and only the small dynamic slice runs as
metered compute. A caching layer in front absorbs bot traffic entirely.

```mermaid
flowchart LR
    BOT["Crawlers &amp; scrapers"] --> CACHE["Edge cache<br/>(absorbs the storm)"]
    USER((Shoppers)) --> CACHE
    CACHE -->|"cache hit: free"| STATIC["6,475 static pages"]
    CACHE -->|"rare miss"| DYN["Small dynamic layer<br/>~0.9 MB gz runtime data"]
    DYN --> ORD[("Orders")]
    DYN --> PAY["Payments"]
```

**Outcome:** projected **£120–800/month → ~£5/month flat**, independent of
traffic — and faster pages, because most of the site is now static assets at the
edge.

## The war story: a V8 out-of-memory build crash

The migration required a framework major-version upgrade (Next.js 14 → 15, React
18 → 19). Mid-upgrade, the production build began **crashing with an out-of-memory
error** — and so did the type-checker. Throwing more memory at it didn't help.

The root cause was subtle: the build tool's JavaScript engine was choking trying
to parse the multi-megabyte generated catalogue as a giant object *literal*. The
fix was an encoding change — emit the data so it parses as a single string that's
then decoded, the same trick bundlers use internally for large JSON. Type-checking
went from out-of-memory to **8 seconds**.

It's a good example of the kind of problem that doesn't show up in a tutorial: no
feature was wrong, the *shape of the data at build time* was the bug.

## Why it matters

This is the difference between a hobby project and a business: someone has to own
the bill, the failure modes, and the migration risk. I scoped it, sequenced it
(framework upgrade first, verified in isolation; then the platform move), kept a
rollback path at every step, and shipped it without downtime.
