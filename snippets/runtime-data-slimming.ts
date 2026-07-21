/**
 * ILLUSTRATIVE — simplified, sanitized. Not production code. Not licensed for
 * reuse. See ../LICENSE.
 *
 * Pattern: a large catalogue is needed in full only at BUILD time (to
 * pre-render pages). At RUNTIME, the live services need just a few fields per
 * product. Shipping the whole thing into runtime code is what makes serverless
 * functions heavy and slow — and, on strict edge platforms, too big to deploy.
 *
 * The fix is two representations of the same data:
 *   - a full copy, read from disk only during the static build;
 *   - a slim copy, small enough to bundle into the runtime.
 *
 * See docs/06-performance-and-cost-migration.md.
 */

// ── Types ────────────────────────────────────────────────────────────────────

interface FullProduct {
  id: string;
  slug: string;
  title: string;
  description: string;        // long; only needed when rendering the page
  images: string[];          // many; only the first is needed at runtime
  variants: FullVariant[];
  // ...plus many more fields used only during static rendering
}

interface FullVariant {
  id: string;
  size: string | null;
  price: number;
  available: boolean;
  // ...more build-only fields
}

/** The minimal shape the live cart/checkout services actually consume. */
interface RuntimeProduct {
  id: string;
  slug: string;
  title: string;
  image: string | null;
  variants: { id: string; size: string | null; price: number; available: boolean }[];
}

// ── Build step: derive the slim runtime copy from the full catalogue ─────────

function toRuntimeProduct(p: FullProduct): RuntimeProduct {
  return {
    id: p.id,
    slug: p.slug,
    title: p.title,
    image: p.images[0] ?? null,
    variants: p.variants.map((v) => ({
      id: v.id,
      size: v.size,
      price: v.price,
      available: v.available,
    })),
  };
}

/**
 * Emit the slim catalogue as a module that parses cheaply.
 *
 * A multi-megabyte JSON *object literal* can make a build tool's JS engine run
 * out of memory while parsing. Emitting it as a single JSON *string* that is
 * parsed at load turns an expensive parse into a trivial one — the same trick
 * bundlers use internally for large JSON. This alone took a type-check from
 * out-of-memory to seconds.
 */
function emitRuntimeModule(products: FullProduct[]): string {
  const slim = products.map(toRuntimeProduct);
  const asString = JSON.stringify(JSON.stringify(slim)); // string, not literal
  return `export const CATALOGUE = JSON.parse(${asString});\n`;
}

// ── Runtime: the live services import only the slim copy ─────────────────────

// import { CATALOGUE } from "./catalogue.runtime";
//
// The full catalogue is never imported here — it is read from disk only by the
// static build. Result in the real system: ~25 MB of runtime data → ~0.9 MB gz.

export { toRuntimeProduct, emitRuntimeModule };
export type { RuntimeProduct };
