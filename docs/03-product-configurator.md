# 03 · The product configurator

**A made-to-order wardrobe builder that infers valid combinations from price
lists that never actually state them.**

![The wardrobe configurator: finish, width, door style, and trim steps](../assets/configurator.png)

<p align="center"><em>Finish → width (with live door-count) → door style → trim, each step derived from the source data. Supplier mark redacted.</em></p>

## The problem

The most complex products in the catalogue are made-to-order fitted wardrobes:
**58 ranges**, nearly **30,000 priced options**, configured across several axes —
number of doors, door style, finish/colour, height, and hinge side — with a
different price for almost every combination.

The catch: the source price lists describe these options *for a human reading a
brochure*, not for a machine. A row might imply "2 doors" only through its width.
Style and finish might be encoded in a part number. Some ranges spell out
"N doors"; others expect you to infer it. A configurator that only understood the
tidy ranges would leave hundreds of real, buyable products unsellable.

## The approach

A configurator that builds a lookup index from whatever structure the data *does*
have, then fills the gaps by inference:

- **A combination index** keyed on the axes that matter (doors × style × finish ×
  height × hinge), so any valid selection resolves to a real, priced option in
  one lookup.
- **Inference where the data is silent** — for example, deriving door count from
  option width when the source never states it, gated by sanity checks so the
  inference can't invent impossible products.
- **A graceful fallback.** Where a range genuinely can't be mapped to the guided
  builder, it falls back to a row-level "pick your option" table — so *every*
  option in *every* range is purchasable, with no dead ends.
- **A "complete the range" step** that surfaces companion pieces (matching
  chests, bedsides, and any option the main builder couldn't reach) *inside* the
  configurator, so nothing in the catalogue is ever stranded.
- **An editorial preview** that scales a diagram of the configured wardrobe to
  the shopper's screen, so a made-to-order product still feels tangible.

## Why it was hard

The difficulty wasn't the UI — it was the **data archaeology**. Every range had
to be reconciled against its source, edge cases hunted down (a height that didn't
match the others, a part number that broke the pattern, a companion group with no
buy path), and each fix verified end-to-end against the real price list so a
shopper is never quoted a price that doesn't exist.

## Impact

- **All 58 ranges are sellable** — via the guided configurator, the row-level
  fallback, or both.
- Configurations validate against the real catalogue at checkout, so a tampered
  or stale price is rejected server-side (see [doc 05](./05-commerce-and-trust.md)).
- Complex, high-value, made-to-order products are as easy to buy as an in-stock
  cushion.
