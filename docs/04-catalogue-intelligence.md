# 04 · Catalogue intelligence

**Making 6,446 products browsable by a human — grouping, de-duplication, and
enrichment.**

## The problem

A raw catalogue of 6,446 products is technically complete and practically
useless. Suppliers list every colourway of the same sofa as a separate product.
The same wardrobe appears once per size and finish. Hundreds of products arrive
with no description at all. Dropped straight onto a shop grid, this is an
overwhelming wall of near-identical tiles that no shopper will scroll through.

The work here was turning *data completeness* into *shopping usability*.

![Bedroom grid: 138 ranges standing in for thousands of pieces, with family grouping and filters](../assets/bedroom-grid.png)

<p align="center"><em>138 browsable ranges in place of thousands of individual products — each card an "N pieces" family, with live filter counts (138 / 6,446).</em></p>

## Colourway grouping

The same design in six colours should be **one** listing with a colour picker —
not six tiles. I built a grouping key that:

- Strips colour/finish tokens from titles to find products that are "the same
  design, different colour."
- Never crosses brand boundaries or mis-merges genuinely different products.
- Powers both the shop grid (one card, with colour dots that preview and link
  through) and the product page's finish switcher.

**Result:** 986 near-duplicate tiles collapsed into single, richer listings.

## Family grouping

Flat-pack wardrobes multiply worse — one product per size *and* finish. A "family"
key folds, say, every size and finish of one wardrobe range into a single card
("*N options, from £X*") that opens to a picker.

**Result:** 349 wardrobe variants folded into ~90 family cards.

## De-stubbing descriptions

Over 2,254 products had empty descriptions — dead weight on the page and invisible
to search. I built per-brand enrichment tooling that generates honest, on-brand
copy from each product's real attributes (materials, dimensions, type, features),
then applied it across the catalogue.

**Result:** 2,254 empty descriptions → **0**.

## Search & filtering that actually works

Because the pipeline ([doc 02](./02-data-pipeline.md)) normalizes vocabulary,
the storefront can offer real filters — material, size, price band, type, brand,
range — with live facet counts, plus a tokenized, synonym-aware search
("settee" finds sofas, "robe" finds wardrobes). None of that is possible on raw
supplier data.

## The pattern

The theme across all of this: **an algorithm that reflects how a shopper thinks,
not how a supplier exports.** A short, sanitized illustration of the grouping
approach is in
[`/snippets/colourway-grouping.ts`](../snippets/colourway-grouping.ts).
