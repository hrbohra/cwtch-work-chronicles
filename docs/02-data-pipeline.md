# 02 · The data pipeline

**Twelve suppliers. Twelve completely different data formats. One clean
catalogue.**

## The problem

Furniture suppliers do not ship you a nice API. Each of the twelve ranges arrived
as something different and awkward:

- Multi-page **PDF price lists** with pricing tables laid out for print, not parsing.
- **CSV exports** in a handful of mutually incompatible conventions.
- **Spreadsheets** with merged cells, inconsistent size labels, and prices in
  columns that move between suppliers.

Within a single supplier, the same concept — a "double bed," a "3-seater," a
finish name — could be written five different ways. Dimensions might be in one
column or three. Some feeds had rich descriptions; some had none. Naively merging
them produced a catalogue that was unsearchable, unfilterable, and full of
duplicates.

## The approach

A build-time pipeline that treats ingestion as a first-class engineering problem:

```mermaid
flowchart TD
    A["Supplier feed<br/>(PDF / CSV / spreadsheet)"] --> B["Per-source extractor<br/>(handles that feed's quirks)"]
    B --> C["Normalizer<br/>units · sizes · categories · finishes"]
    C --> D["Classifier<br/>product type, range, groupings"]
    D --> E["Enricher<br/>descriptions, specs, imagery links"]
    E --> F[("Unified catalogue<br/>one schema")]
    F --> G["Validation &amp; spot-checks<br/>before it ships"]
```

Key design decisions:

- **One extractor per source, one schema out.** Each supplier's messiness is
  contained in its own extractor; everything downstream sees a single clean shape.
- **Idempotent, surgical updates.** Refreshing one brand drops and re-ingests
  *only* that brand, re-applies any hand-curated patches, and leaves the other
  eleven untouched — so a price-list update is a two-minute operation, not a
  full rebuild-and-pray.
- **Resumable, verified extraction.** The hardest feeds (thousands of priced
  options across dozens of layouts) are extracted with resumable tooling and
  **value-by-value spot-checks** against the source, because a silent pricing
  error in a live shop is unacceptable.
- **Unit and vocabulary normalization.** Millimetres vs centimetres, "4'6" vs
  "Double," a dozen spellings of the same finish — all mapped to one canonical
  vocabulary so filters and search actually work.

## Impact

- **6,446 products** across **12 brands** in a single, queryable catalogue.
- One of the hardest feeds alone yielded **~29,700 priced options** with **zero
  parse failures** and every spot-checked value exact.
- A supplier can be re-priced or refreshed **surgically** without risk to the
  rest of the catalogue.
- The pipeline is the foundation everything else stands on — grouping, search,
  the configurator, and the marketing tooling all consume its clean output.

> **Deliberately omitted:** supplier identities, how each feed is obtained, and
> any pricing or trade terms. Those are competitive and confidential.
