---
title: Ticket shop
order: 50
---

# Ticket shop

Three passes to choose from, then a dialog with the ticket, how many and the sum: `UiCardPricingGroup`, `UiCardPricing`, `UiDialog`, `UiCardTicket`, `UiField`, `UiInput` and `UiButton`.

<Demo name="ticket-shop/vue-ticket-shop" />

The browser itself refuses any other number than one to eight: `min`, `max` and `required` are on the input, and the dialog is a form. The field says it in words, and the ticket keeps the last sum that can be bought.

## Built from

[Card Pricing](/components/card-pricing), [Card Ticket](/components/card-ticket), [Dialog](/components/dialog), [Field](/components/field), [Input](/components/input) and [Button](/components/button).
