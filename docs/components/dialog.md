---
component: dialog
description: A box in the middle of the screen, a drawer at a side or a sheet from below, over everything else.
category: overlays
tags: [new, base]
keywords: modal popup drawer sheet confirm alert
preview: dialog/dialog-basics-default#open
---

# Dialog

<Demo name="dialog/dialog-basics-default" min="18em" />

The last tile is a dialog that is open in the page, held in a small frame, to show it at rest.

```ts
const isOpen = ref(false);
```

```vue-html
<UiButton @click="isOpen = true">Open</UiButton>

<UiDialog v-model:open="isOpen" title="Your trip is booked">
    <p>Two seats on the night train to Porto.</p>
    <template #actions>
        <UiButton @click="isOpen = false">Fine</UiButton>
    </template>
</UiDialog>
```

## Try it

<Playground of="UiDialog" />

## Places

`start` and `end` make a drawer, at the side where the text starts or ends. `bottom` makes a sheet.

<Demo name="dialog/dialog-places-default" min="18em" />

## Sizes

`sm` is in the first demo, unset is the medium width. `lg` is for a table or two columns.

<Demo name="dialog/ours-sizes" wide />

## Open from your code

`v-model:open` opens and closes it. The event `close` says which button did it: it sends that button's `value`, or an empty text for Escape, the cross, a click outside and your own code.

With `form-scope="all"` the whole dialog is a form. `@submit.prevent` keeps it open while you save; then set `open` to `false`.

<Demo name="dialog/vue-open" min="18em" />

### Open in the address

`open` may stand in the address of the page, here as `?open=yes`. The dialog waits for the router, so `close` comes once and with its value.

```ts
const route = useRoute();
const router = useRouter();

const isOpen = computed({
    get: () => route.query.open === 'yes',
    set: (open) => {
        router.push({ query: open ? { open: 'yes' } : {} });
    }
});
```

It does not wait for a server. If a guard of that route asks one, the dialog opens again until the answer comes, and `close` is sent once more, with an empty text: ask the server before you change the address.

## Taken away while open

Removed by `v-if`, or left by `KeepAlive`, it closes first and gives the focus back. A closing your page refuses is undone at once, and the focus is back in the field it was in.

<Demo name="dialog/vue-removed" min="18em" />

## Use

### You must

- Give it a name: `title`, or `label` where no title is drawn.
- Keep it outside a `<form>`. In HTML from a server the forms inside it are lost.
- Write `type="submit"` on the buttons that close it by `form-scope`. A `UiButton` is a plain button otherwise.
- With `no-close` give another way to close it.
- Do not put `v-if="isOpen"` on it or on its content: it would go before the box has left.
- Give a `UiInputSelectList` in it the prop `popover`, or the dialog cuts the open list.
- Write a second dialog beside the first, not inside it, or its `submit` also reaches the first one's `@submit`.

### Keyboard and screen readers

- Tab stays inside, Escape closes it, and the focus goes back to what opened it. If that button stood in a popover or a dropdown, it goes to the button of that one. If the button is gone or disabled by then, the focus goes to the page. Safari does not focus a button you click, so there it goes to the page too.
- The focus goes to the first control, which is often the cross. Put `autofocus` on the one that should have it, in a question on the harmless one.
- For a question write `role="alertdialog"` and `aria-describedby` with the id of its text.
- A long text without any control: `:content-attrs="{ tabindex: 0 }"`, so that every keyboard can scroll it.
- Escape does not close a `non-modal` one. `closedby="closerequest"` lets it. Do not put `autofocus` in one that is open from the start: the browser would jump there when the page loads.

### Good to know

- The button that opens it is yours. `@click` works everywhere. `commandfor` with the dialog's `id` and `command="show-modal"` needs no script, but does nothing in an [older browser](/guide/overlays#older-browsers).
- `closedby="any"` closes it by a click outside, in older browsers too. There `closedby="none"` holds one Escape, not two in a row.
- To hold it open use `closedby="none"` and `no-close`. A closing you refuse is seen for a moment.
- Only the content scrolls, so on a very low screen, such as a phone on its side with its keyboard, little of a form is seen. These lines let the whole dialog scroll there:

    ```css
    @media (max-height: 30em) {
        .dialog {
            overflow: hidden auto;
        }
        .dialog .dialog-content {
            flex: none;
            overflow: visible;
        }
    }
    ```

- The page behind still scrolls under the wheel. To hold it: `html:has(dialog:modal) { overflow: hidden; }`.
- Several Vue apps on one page: give each its own `idPrefix`, or a button closes the dialog of the other app. See [Server rendering](../guide/server#several-vue-apps-on-one-page).
- In unit tests with jsdom set the model: jsdom cannot open a modal dialog, and its forms do not close one.
- It is seen leaving in Chrome and Edge; Firefox and Safari close it at once.
- Settings of css-ui's Sass only: `$width-sm`, `$width-lg`.

<Api name="dialog" />
