/**
 * ILLUSTRATIVE — simplified, sanitized. Not production code. Not licensed for
 * reuse. See ../LICENSE.
 *
 * Pattern: suppliers list every colour of the same design as a separate
 * product. On a shop grid that produces walls of near-identical tiles. We want
 * ONE listing per design, with a colour picker — without ever merging genuinely
 * different products.
 *
 * The real implementation is more defensive (compound colour words, finish
 * suffixes, brand scoping, memoisation, two-axis products excluded). This shows
 * the core idea. See docs/04-catalogue-intelligence.md.
 */

interface Product {
  id: string;
  brand: string;
  title: string;
  colour: string | null;
  image: string;
}

interface Listing {
  representative: Product;
  colourways: Product[]; // every colour of this design
}

const COLOUR_WORDS = new Set([
  "grey", "gray", "charcoal", "black", "white", "cream", "beige", "taupe",
  "navy", "blue", "green", "sage", "pink", "oak", "walnut", "natural",
  // ...a fuller vocabulary in the real system
]);

/**
 * A key that is identical for "the same design, different colour" and distinct
 * otherwise. Strategy: drop colour tokens from the title, then scope by brand so
 * two brands' "Oslo" can never merge.
 */
function designKey(p: Product): string {
  const withoutColour = p.title
    .toLowerCase()
    .split(/\s+/)
    .filter((word) => !COLOUR_WORDS.has(word))
    .join(" ")
    .trim();
  return `${p.brand}::${withoutColour}`;
}

/** Collapse a product list into one listing per design. */
function groupColourways(products: Product[]): Listing[] {
  const byKey = new Map<string, Product[]>();
  for (const p of products) {
    const key = designKey(p);
    (byKey.get(key) ?? byKey.set(key, []).get(key)!).push(p);
  }

  return [...byKey.values()].map((members) => {
    // Prefer a photographed, in a sensible default colour, as the tile shown.
    const representative = members[0];
    // Only expose a colour picker when there's a genuine choice.
    const colourways =
      members.length > 1 && new Set(members.map((m) => m.colour)).size > 1
        ? members
        : [representative];
    return { representative, colourways };
  });
}

// In the real catalogue this collapsed 986 near-duplicate tiles into single
// listings — each card shows colour dots that preview on hover and link through
// to that colourway's page.

export { designKey, groupColourways };
export type { Product, Listing };
