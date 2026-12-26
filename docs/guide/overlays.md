---
title: Overlays
order: 19
---

# Overlays

Four boxes open over the page or in it. All are the browser's own: `<dialog>`, `popover` and `<details>`.

| Component                                | Use it for                                                            |
| ---------------------------------------- | --------------------------------------------------------------------- |
| [`UiDialog`](/components/dialog)         | a question or a form that must be answered first; a drawer or a sheet |
| [`UiPopover`](/components/popover)       | a detail beside its button; with `tooltip`, a few words               |
| [`UiDropdown`](/components/dropdown)     | a list of links or actions                                            |
| [`UiDisclosure`](/components/disclosure) | text that opens in its place                                          |

## Open it without script

A button names the box by its `id`, and the browser does the rest, also before your app has started.

<Demo name="popover/popover-basics-default" only="words" min="14em" />

- A popover or a dropdown: `popovertarget`.
- A tooltip: `interestfor`, and `popovertarget` beside it for touch screens.
- A dialog: `commandfor` and `command="show-modal"`. It needs a newer browser, so in most apps take `@click`.
- A disclosure needs nothing: its title is the button.

## Open it from your code

`v-model:open` opens and closes it, and follows when the user does. It is optional everywhere.

<Demo name="dialog/vue-open" only="bound" min="18em" />

For a popover or a dropdown use `popovertarget` or a `@click` that turns `open`, never both on one button.

## A dialog with a form

`form-scope="all"` makes the whole dialog a form. `@submit.prevent` keeps it open while you save; then your code closes it.

<Demo name="dialog/vue-open" only="saving" min="18em" />

## Who does what

| For                      | The browser                                                   | This library                                                               |
| ------------------------ | ------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Over everything else     | the box lies above the page, whatever its `z-index`           |                                                                            |
| Focus                    | goes into a dialog, stays there, and goes back when it closes | gives it back too when `v-if` or `<KeepAlive>` takes the open box away     |
| Escape                   | closes a modal dialog, a popover and a dropdown               | closes one box at a time: a tooltip or a list in a dialog first            |
| A press outside          | closes a popover and a dropdown                               | closes a dialog with `closedby="any"`, in browsers that do not know it too |
| Arrow keys in a dropdown |                                                               | from entry to entry                                                        |
| Tooltips                 | Chrome and Edge open them by `interestfor`                    | opens them in Firefox and Safari                                           |
| `v-model:open`           |                                                               | follows whatever the browser did                                           |

A dialog with `non-modal` closes by Escape only with `closedby="closerequest"` or `closedby="any"`. A disclosure never does, nor a popover with `popover="manual"`.

## Older browsers

| Box               | Before                               | What the user gets                            |
| ----------------- | ------------------------------------ | --------------------------------------------- |
| Popover, dropdown | Chrome 129, Firefox 147, Safari 26   | the box in the middle of the screen           |
| Popover, dropdown | Chrome 114, Firefox 125, Safari 17   | the box always open, in its place in the page |
| Dialog            | Chrome 135, Firefox 144, Safari 26.2 | `commandfor` does nothing, `@click` works     |
| Dialog            | Chrome 117, Firefox 129, Safari 17.5 | it opens without its motion                   |
| Disclosure        | Chrome 131, Firefox 143, Safari 18.4 | it opens without its motion                   |
| Disclosure        | Chrome 120, Firefox 130, Safari 17.2 | several rows of a group may be open           |

What you must write for the keyboard and for screen readers is under "Use" on the page of each box.
