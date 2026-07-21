# Illustrative snippets

These are **short, simplified, sanitized illustrations** of a few patterns
described in the case studies. They exist to show *how I think about a problem*,
not to be reused.

**Please read the caveats:**

- They are **not** the production code. Real implementations are more careful,
  more defensive, and integrated with systems not shown here.
- They contain **no** real supplier data, field names, pricing, or business logic.
- They are deliberately generic — furniture-domain, but decoupled from the actual
  platform.
- They are **not** licensed for reuse — see the repository [LICENSE](../LICENSE).

| Snippet | Illustrates | Case study |
|---|---|---|
| [`runtime-data-slimming.ts`](./runtime-data-slimming.ts) | Splitting heavy build-time data from a tiny runtime copy, and the large-JSON encoding trick | [06 · Performance](../docs/06-performance-and-cost-migration.md) |
| [`colourway-grouping.ts`](./colourway-grouping.ts) | Collapsing near-duplicate products into one listing with a colour picker | [04 · Catalogue intelligence](../docs/04-catalogue-intelligence.md) |
| [`price-tamper-validation.ts`](./price-tamper-validation.ts) | Re-resolving and validating an order server-side; never trusting client prices | [05 · Commerce & trust](../docs/05-commerce-and-trust.md) |
