/**
 * ILLUSTRATIVE — simplified, sanitized. Not production code. Not licensed for
 * reuse. See ../LICENSE.
 *
 * Pattern: the client is treated as hostile. The browser sends WHAT the shopper
 * wants (references + quantities), never HOW MUCH it costs. The server
 * re-resolves every line against the authoritative catalogue and refuses
 * anything that doesn't check out — unknown items, tampered/stale prices,
 * out-of-stock, or rule violations (e.g. minimum order quantities).
 *
 * See docs/05-commerce-and-trust.md.
 */

// What the client is allowed to send: references and intent, never money.
interface ClientLine {
  productId: string;
  variantId: string;
  qty: number;
}

// The authoritative record, resolved server-side from the catalogue.
interface CatalogueProduct {
  id: string;
  title: string;
  minQty: number;            // some lines sell only in sets
  enquireOnly: boolean;      // never checkout-able
  variants: { id: string; price: number; available: boolean }[];
}

type ResolveResult =
  | { ok: true; lines: { title: string; unitPrice: number; qty: number }[]; total: number }
  | { ok: false; error: string };

function validateOrder(
  clientLines: ClientLine[],
  lookup: (productId: string) => CatalogueProduct | undefined
): ResolveResult {
  const resolved: { title: string; unitPrice: number; qty: number }[] = [];

  for (const line of clientLines) {
    const product = lookup(line.productId);
    if (!product) return { ok: false, error: `Unknown product` };

    // Enquiry-only and zero-priced items can never be bought directly.
    if (product.enquireOnly) {
      return { ok: false, error: `${product.title} is available by enquiry only` };
    }

    const variant = product.variants.find((v) => v.id === line.variantId);
    if (!variant) return { ok: false, error: `Unknown option for ${product.title}` };
    if (!variant.available) return { ok: false, error: `${product.title} is out of stock` };
    if (variant.price <= 0) return { ok: false, error: `${product.title} is not for direct sale` };

    // Per-product rules — e.g. cushions sold only in sets.
    const qty = Math.floor(line.qty);
    if (qty < product.minQty) {
      return { ok: false, error: `${product.title} is sold in sets of ${product.minQty}` };
    }

    // The price comes from the catalogue, NOT from the client. If the client
    // sent a price at all, it was ignored above — this is the only source.
    resolved.push({ title: product.title, unitPrice: variant.price, qty });
  }

  const total = resolved.reduce((sum, l) => sum + l.unitPrice * l.qty, 0);
  return { ok: true, lines: resolved, total };
}

// Made-to-order configurations are validated the same way: a configured option
// must match a genuine, current priced option in the catalogue, or it is
// rejected — a tampered or stale configuration price is never honoured.

export { validateOrder };
export type { ClientLine, CatalogueProduct, ResolveResult };
