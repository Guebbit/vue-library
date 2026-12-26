# Disclosure
<Badge type="tip">Atom</Badge> <Badge type="info">Overlays</Badge>

A title that opens the text under it: questions and answers, filters, a menu with levels. It is the look of a native `<details>`, so the browser opens it, closes it and finds the words inside a closed one.

<Demo name="atoms/disclosure-basics" min="20em" knobs="padding 4px 32px; duration 0.1s 2s" />

`animate-on-hover` lets the title row answer the pointer and the keyboard; `animate-on-active` keeps the active colour on a row while it is open.

## Variants

<Demo name="atoms/disclosure-variants" min="20em" />

## Groups

`disclosure-group` joins several in one box. The same `name` on each `<details>` leaves one open at a time.

<Demo name="atoms/disclosure-groups" min="20em" />

## Use

```scss
@use "@guebbit/css-ui/atoms/disclosure";
```

```html
<details class="disclosure animate-on-hover" name="faq">
    <summary class="disclosure-header">What is in the price?</summary>
    <div class="disclosure-content">Two nights and breakfast.</div>
</details>
```

- One `disclosure-content` holds everything under the title: the height that glides is its own.
- No script: `open` shows it open, `name` makes a group close the others (Chrome 120, Safari 17.2, Firefox 130; before them each one opens alone).
- The content glides open in Chrome 131, Firefox 143 and Safari 18.4. Older browsers open and close it at once.
- A colour role colours the title row only. The content stays on the page's colours, so a long text is easy to read.
- Disabled: CSS cannot take a `<summary>` from the keyboard. Write `class="disclosure disabled"` and, on the summary, `tabindex="-1" aria-disabled="true"`.
- On a coloured ground of your own use `disclosure-transparent`: it writes in the colour of the place it sits in.

## Classes

| Class | Description |
| :--- | :--- |
| `disclosure` | The root: a `<details>` |
| `disclosure-header` | The title row: the `<summary>`. The sign at its end turns when the content opens |
| `disclosure-content` | What opens: one element after the summary |
| `disclosure-group` | A wrapper that joins several disclosures in one box, with a line between them |
| `disclosure-tonal` | A pale tint of the role over the whole box, no shadow |
| `disclosure-outlined` | A line in the role colour, no fill |
| `disclosure-plain` | No box at all: in a group, only the lines between the rows |
| `disclosure-transparent` | No box, and the text colour of the place it sits in |
| `disclosure-plus` | A plus for the sign, which turns into a cross |
| `animate-on-hover` | The title row takes the active colour under the pointer and with the keyboard focus |
| `animate-on-active` | The title row keeps the active colour while the content is open |
| `disabled` | The title row is faded and does not answer the pointer |

## Variables

Set a `--disclosure-*` variable on the disclosure itself, inline or from your own class. On a `disclosure-group` only the corner is read.

| Variable | What it does | Default |
|:--|:--|:--|
| `--disclosure-padding`<br>`$padding` | Room at the sides of the title row and around the content. The row has three quarters of it above and below | `16px` |
| `--disclosure-border-radius`<br>`$border-radius` | Corner of the box; on a `disclosure-group`, of the group | `2px` |
| `--disclosure-outlined-border-width`<br>`$outlined-border-width` | Line of `disclosure-outlined` | `2px` |
| `--disclosure-sign` | The sign: any mask image, such as `url(arrow.svg)` | a chevron |
| `--disclosure-sign-turn`<br>`$sign-turn` | How far the sign turns when the content opens | `180deg` |
| `--disclosure-duration`<br>`$duration` | Time of the opening and of the sign. Closing takes two thirds of it. `$duration` is the library-wide setting | `var(--duration, 0.3s)` |
| `--disclosure-main-color`<br>`--disclosure-on-main-color` | Colour of the title row and of its text, in place of the role's. With `active-` before `main` or `on`: the engaged ones | the role |

```scss
@use "@guebbit/css-ui/atoms/disclosure" with (
    $padding: 12px,
    $border-radius: 8px
);
```

<style lang="scss">
@use "../src/components/atoms/disclosure";
</style>
