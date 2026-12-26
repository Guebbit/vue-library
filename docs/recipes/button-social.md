---
title: Social button
order: 10
---

# Social button

Buttons and links in the colours of the social networks: `UiButton`, `UiHighlightPopup` and `UiHighlightRollup`, each with a colour role of its own.

<Demo name="button-social/button-social-roles" />

## What you supply

- **The roles.** Take the lines of the networks you need into your own css.

    <<< ../theme/roles.css#networks

- **Their names**, so that TypeScript knows them: [Add your own colour](/guide/add-your-own-colour).

    <<< ../examples/roles.d.ts#names

- **The logos.** The circles hold their place. This library ships no logos: take each from the network itself, under its rules.
- **The addresses.** `href="#"` stands for the page of your account.

An icon alone has no text, so `label` gives it its name. Write the `<svg>` with `aria-hidden="true"`.

## Built from

[Button](/components/button), [Highlight Popup](/components/highlight-popup) and [Highlight Rollup](/components/highlight-rollup).
