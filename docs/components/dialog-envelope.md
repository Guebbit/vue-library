---
component: dialog-envelope
description: An envelope on the page that opens, and a letter with your message rises out of it.
category: overlays
tags: [new, image, hover]
keywords: letter invitation gift prize newsletter modal popup
preview: dialog-envelope/dialog-envelope-open-default#open
pageClass: wide-page
aside: false
---

# Dialog Envelope

<Demo name="dialog-envelope/dialog-envelope-basics-default" min="19em" />

For an everyday question take [Dialog](./dialog).

```vue-html
<UiDialogEnvelopeOpener
    seal="M"
    commandfor="supper"
    command="show-modal"
>
    <strong>For Nora</strong> A summer supper
</UiDialogEnvelopeOpener>
```

```vue-html
<UiDialogEnvelope
    id="supper"
    title="Supper"
    seal="M"
    form-scope="all"
>
    <p>We light the lanterns at eight.</p>
    <template #actions>
        <UiButton type="submit" value="yes">I will be there</UiButton>
    </template>
</UiDialogEnvelope>
```

The two stand side by side, the opener first.

## Try it

### UiDialogEnvelope

<Playground of="UiDialogEnvelope" />

### UiDialogEnvelopeOpener

It opens nothing here.

<Playground of="UiDialogEnvelopeOpener" />

## The letter

Three letters that are open in the page, each held in a frame, to show them at rest.

<Demo name="dialog-envelope/dialog-envelope-open-default" min="18em" />

## Sizes and states

`sm` is the prize in the first demo, unset is the medium width.

<Demo name="dialog-envelope/ours-sizes" wide />

<Demo name="dialog-envelope/ours-openers" min="19em" />

## Open from your code

`close` sends the `value` of the button that closed it. A second button may open the letter too: it still comes out of the envelope. `open` may stand in the address of the page: see [Dialog](./dialog#open-in-the-address).

<Demo name="dialog-envelope/vue-open" min="19em" />

## With other overlays in the letter

Escape closes one at a time, from the inside out, and the focus goes back each time.

<Demo name="dialog-envelope/vue-together" wide />

## Use

Names, focus, `closedby`, forms and unit tests are as on the page of [Dialog](./dialog#use).

### You must

- Write the opener, then the dialog, as neighbours with no element between them. Otherwise the envelope stays on the page while its letter is out.
- Give `seal`, `airmail` and `color` to both, or the envelope changes its look as it flies up.
- Do not put `v-if="isOpen"` on either of them: the letter would not go back.
- Write `form-scope="all"` for buttons that close it, and `type="submit"` on them. With fields in the letter, `@submit.prevent` holds it open while you save.
- Give a `UiInputSelectList` in the letter the prop `popover`, or the letter cuts the open list.
- Give the picture an `alt`.

### Keyboard and screen readers

- Enter and Space on the envelope open it, Tab stays in the letter, Escape closes it, and the focus goes back to the envelope.
- Nobody hears the seal. An envelope without words needs a `label`.
- A letter without a control takes the focus itself.

### Good to know

- The confetti takes four times `duration`. Keep that under 1.2 seconds, or it moves for more than five.
- `contentAttrs` takes attributes for the element around the text, such as `{ tabindex: 0 }` for a long one.
- Older browsers open it at once. The flight from the envelope needs anchor positioning, and in Firefox it is a jump. The letter is seen going back in Chrome and Edge; Firefox and Safari close it at once.
- Settings of css-ui's Sass only: `$width-sm` and `$width-lg` of Dialog.

<Api name="dialog-envelope" />
