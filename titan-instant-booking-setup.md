# Titan Express instant booking — development review

This is an additive, opt-in Shopify Online Store 2.0 page template. The existing TX, TQ and home/landing quote forms, contact behavior and live homepage were not changed. The new flow uses Titan's existing item illustrations and an original five-step layout.

## Preview in Shopify (not production)

1. Keep the change on a development branch, and connect that branch to an unpublished duplicate theme in Shopify. Do not connect an unapproved branch to the published theme.
2. Use the theme editor to preview the **instant-booking** page template. A Shopify page assigned to this template is needed before a permanent customer-facing URL can be used.
3. Leave **Demo mode** enabled during review. Fill the address and road distance, select inventory/crew/access, choose a date and complete the demo with test details. No request or payment is sent in demo mode.
4. Approve all AUD rates, item assumptions, limits, tax treatment and manual-review rules. The fixture uses provisional assumptions; its prices are not Titan's final approved tariffs.
5. Configure reliable address autocomplete/directions with an approved Google Maps integration or a server-side route service. Current implementation opens Maps for the customer to enter driving distance manually. It never treats straight-line distance as actual road distance.
6. To enable booking **requests**, turn off demo mode in the theme editor only after approval. The standard Shopify contact form sends the request to the store's contact inbox; test a real request in the unpublished theme with a clearly identified test customer, confirm receipt and error/success behavior. Client-side prices are indicative and must be independently verified.
7. Before enforcing a true fixed price, add a trusted server-side quote endpoint, route validation, verified rates and availability, and an authorised booking/payment flow (Shopify checkout or approved payment provider). Never trust a client-provided estimate as a payable amount. Keep current booking and enquiry links until all checks pass.

## Pricing

The pure engine in `assets/titan-booking-pricing.js` adds vehicle dispatch, driving distance, inventory handling units, second mover, stairs, long carry and requested service/date adjustments; it applies the minimum charge. Settings are editable in the section. Heavy, special, oversized, assembly, unknown access, oversized inventory or out-of-range jobs request manual review rather than displaying a binding amount. Item volumes are approximate planning assumptions, not measured dimensions or payload ratings. The demo does not create confirmed reservations, track live availability or take payments.

```sh
node --check assets/titan-instant-booking.js
node tests/titan-booking-pricing.test.js
```
