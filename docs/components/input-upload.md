---
component: input-upload
description: 'A file field of one line, a zone to drop files on, a picture to change, and the list of files on their way.'
category: forms
tags: [new, image]
keywords: file drop zone photo progress upload avatar picture attachment
preview: input-upload/input-upload-zone-default#zone
---

# Input Upload

The box of [Input](/components/input) around a native `<input type="file">`: one line, a zone to drop on, or a picture to change. Files come in by mouse, keyboard, drop and paste, and your app holds them in `v-model`. Nothing here sends them.

<Demo name="input-upload/input-upload-zone-default" min="22em" />

The strip at the foot of a zone is where the browser writes the name of the file, or how many there are.

```ts
import type { UploadItem } from '@guebbit/vue-ui';

const contract = ref<File | null>(null);

const photos = ref<File[]>([]);

const picture = ref<File | null>(null);

const rows = ref<UploadItem[]>([
    { id: 1, name: 'rental-contract.pdf', status: 'done' },
    { id: 2, name: 'harbour.jpg', status: 'uploading', progress: 40 }
]);
```

```vue-html
<UiInputUpload v-model="contract" name="contract" label="Contract" />
```

```vue-html
<UiInputUploadZone
    v-model="photos"
    name="photo"
    label="Photos"
    accept="image/*,.heic"
    multiple
/>
```

```vue-html
<UiInputUploadAvatar
    v-model="picture"
    name="picture"
    label="Change your picture"
    src="/me.jpg"
/>
```

```vue-html
<UiInputUploadList
    :items="rows"
    @remove="(row) => (rows = rows.filter(({ id }) => id !== row.id))"
/>
```

## Try it

### UiInputUpload

<Playground of="UiInputUpload" />

### UiInputUploadZone

<Playground of="UiInputUploadZone" />

### UiInputUploadAvatar

<Playground of="UiInputUploadAvatar" />

### UiInputUploadList

<Playground of="UiInputUploadList" />

## One line

The browser's button is a part of the box, and the field is as tall as a text field.

<Demo name="input-upload/input-upload-inline-default" min="18em" />

## Avatar

Round, or square with `shape="rounded"`. The mark takes the colour of a state.

<Demo name="input-upload/input-upload-avatar-default" min="8em" />

A chosen picture is shown at once.

<Demo name="input-upload/vue-avatar" min="18em" />

## List

The list draws what your app tells it. Here a timer plays the app that sends: add a file, stop one, or try the failed one again.

<Demo name="input-upload/vue-list" min="22em" />

A row says what it knows, and the list writes the words:

```ts
const rows = ref<UploadItem[]>([
    { id: 1, file, status: 'uploading', progress: 64 },
    { id: 2, name: 'plan.pdf', size: 840_000, status: 'done' },
    { id: 3, name: 'film.mov', status: 'error', message: 'Too big.' }
]);
```

`status` is `waiting`, `uploading`, `done` or `error`. Without a `progress` the bar runs. A picture comes from `preview`, else from the `file`.

A `disabled` row keeps its button, and a press does nothing.

<Demo name="input-upload/ours-row" min="22em" />

## Values

One file, or a list with `multiple`. The native input always holds the same files as your app.

<Demo name="input-upload/vue-values" min="18em" />

The slot of a zone knows when a file is held over it.

<Demo name="input-upload/vue-zone" min="22em" />

## Refused files

`accept` and `maxSize` are checked for each way in. Good files are taken, and `@refuse` names the others with a reason.

<Demo name="input-upload/vue-refused" min="22em" />

## Adding

A new choice replaces the old one, as in the browser. To add, put the lists together in your own handler.

<Demo name="input-upload/vue-add" min="18em" />

## In a form

<Demo name="input-upload/vue-form" min="22em" />

## More looks

<Demo name="input-upload/ours-looks" min="18em" />

## Use

### You must

- Send the files yourself, or let a plain form with a `name` on the input do it:

```ts
const body = new FormData();

for (const photo of photos.value) body.append('photo', photo);

await fetch('/photos', { method: 'POST', body });
```

- Check type and size again on the server. `accept` and `maxSize` help the user and protect nothing.
- Listen to `@refuse` and say what was wrong, in the `error` of a [`UiField`](/components/field) for example. `update:modelValue` comes first, so it can empty the old message.
- Give each control a name: `label`, or a `UiField` around it. A zone alone is named by its own text.
- Put no link and no button in the text of a zone. It lies under the input and cannot be pressed.
- Give each row of a list its own `id`, and take a row out of `items` yourself after `@remove`.

### Keyboard and screen readers

- Space or Enter opens the browser's window for files. Ctrl+V, or Cmd+V, pastes files while the control has the focus.
- `loading` keeps the focus and the files, and takes no new ones. `disabled` has neither focus nor files in a form.
- When a focused button of the list goes away, the focus moves to the same row, else to the next one.
- A list does not say when a row changes. Write one line with `role="status"` beside it, as in the demo above.
- The words of the native button and "No file chosen" are the browser's, in the user's language. They cannot be changed.

### Good to know

- Some systems know no type for some files, HEIC pictures for example. Write the ending beside the type: `accept="image/*,.heic"`.
- A dropped folder is refused as `type`. With the native `webkitdirectory` the browser reads it, and each file is checked.
- A form reset empties the control, or brings back the files your app gave it first. Those are in the form one moment later, so do not read `FormData` in the same step.
- On an avatar set `required` only while there is no `src`: the browser asks for a file, not for a picture.
- A row with a picture shows the whole file, made small by the browser. For hundreds of photos give each row a small `preview` of your own.
- A picture that cannot be drawn counts as missing: the next of `src`, `initials` and the drawn person is shown.
- `size="xs"` and `size="sm"` are for screens with a mouse. On a phone a zone is only a large button: nothing can be dropped there.
- `class` and `style` go on the box, all other attributes on the input. On the list all go on the `<ul>`.
- `:model-value` without `v-model` is only a first value. The component then keeps its own.

<Api name="input-upload" />
