# 05 · Commerce & trust

**Taking real money, safely — payments, tamper-proof pricing, orders, admin, and
compliance.**

![Product page: size grid, finish swatches, VAT-inclusive pricing with a genuine saving](../assets/product-page.png)

<p align="center"><em>Every price shown is validated server-side at checkout — the client is never trusted to say what anything costs.</em></p>

## The problem

A catalogue is a brochure until it can take an order. Turning it into a shop that
handles real revenue meant getting the unglamorous, high-stakes things right:
prices that can't be tampered with, orders that never silently vanish, a lawful
privacy posture, and an admin view of what's selling.

## Prices are never trusted from the client

The single most important rule in the checkout: **the client is treated as
hostile.** The browser sends *what* the shopper wants (product and option
references, quantities), never *how much it costs*. The server re-resolves every
line against the authoritative catalogue and:

- rejects unknown products or variants,
- rejects any price that doesn't match a real, current option (a tampered or
  stale price is refused, not honoured),
- enforces per-product rules like minimum order quantities (some lines sell only
  in sets),
- refuses enquiry-only and zero-priced items from checkout entirely.

Made-to-order configurations are validated the same way — a wardrobe
configuration must match a genuine priced option in the catalogue or it's
rejected. A sanitized illustration is in
[`/snippets/price-tamper-validation.ts`](../snippets/price-tamper-validation.ts).

## Orders that survive failure

A paid order must be recorded even if everything downstream fails. The order is
**persisted first**, before any confirmation email is attempted, so a mail
outage can never lose a sale. Payment-provider webhooks are **de-duplicated** —
providers retry, and a naive handler would double-record an order or double-send
its emails — so each order is processed exactly once. Failures are logged and
surfaced, not swallowed.

## Admin, compliance, and the details that make it a real shop

- **Admin area** to view recorded orders and manage delivery coverage, behind
  authentication and explicitly excluded from search-engine indexing.
- **Consent-gated analytics** — no tracking fires until the shopper consents,
  with a Content-Security-Policy locking down what the page may load.
- **Legal groundwork** — terms, returns (with the statutory cancellation rights
  for made-to-order goods handled correctly), delivery, privacy, VAT handling,
  and consistent business identity across the site.

## The pattern

None of this is flashy, and that's the point. **Trust is invisible when it works
and catastrophic when it doesn't.** The engineering here is about failure modes:
what happens when the client lies, when an email provider is down, when a webhook
fires twice, when a shopper withdraws consent. Each one has a defined, tested
answer.

> **Deliberately omitted:** the authentication mechanism's internals, secret and
> environment configuration, and provider specifics. Described here at the level
> of *what it guarantees*, never *how to get around it*.
