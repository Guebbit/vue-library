# Input
<Badge type="tip">Atom</Badge> <Badge type="info">Inputs</Badge>

The box of a form control. The `input` class goes on a **wrapper**; the native `<input>`, `<select>` or `<textarea>` inside it has no fill, border or ring of its own, and the wrapper shows them. For a label, a help line and an error line around it, see [Field](/components/atoms/field).

<Demo name="atoms/input" />

`input-outlined` and `input-tonal` are the everyday fields. `input-underlined` and `input-plain` are for a field inside something that already has a box. No appearance class fills the field with the role colour: one in a hero, not six in a form.

## Controls

The same box around any native control. A `<textarea>` grows with its text, then scrolls. The clear button of a search, the calendar and the clock are the browser's own, in the text colour of the box.

<Demo name="atoms/input-controls" />

## Parts

A unit before or after the value, and buttons of the site inside the box.

<Demo name="atoms/input-parts" />

## States

Each state has a second sign beside its colour: a mark, a dashed line, a ring.

<Demo name="atoms/input-states" />

## Sizes

A field is as tall as a [Button](/components/atoms/button) of the same size, so the two sit in one row.

<Demo name="atoms/input-sizes" />

## Use

```scss
@use "@guebbit/css-ui/atoms/input";
```

```html
<div class="input input-outlined use-brand animate-on-hover">
    <input type="email" aria-label="Email" placeholder="name@example.com" />
</div>
```

- A placeholder is not a label: give every control a `<label>` (see [Field](/components/atoms/field)), or an `aria-label`.
- Error: put `aria-invalid="true"` on the control, or `input-error` on the wrapper. A control that fails its own check (`required`, `type="email"`) shows it by itself after the person has typed. The mark is not read aloud: say what is wrong in a text.
- Disabled needs both: `disabled` on the wrapper for the look, and the attribute on the control. Read-only needs only `readonly` on the control.
- `input-button` is a real `<button type="button">` with a name. Your script does its work: show the password, clear the value. `input-prefix` and `input-suffix` are not read with the control: say the unit in the label too.
- `input-xs` and `input-sm` are for screens with a mouse: a phone zooms the page when a field with type under 16px takes the focus.

The line of outlined and underlined is the role colour itself. A bright role, such as cyan `0 188 212`, has 2.3:1 on white: where the line must reach 3:1 on a light page, set `--input-line-depth: 25%`.

Not styled here: `type="range"`, `type="file"`, checkboxes and radios, and the open list of a `<select>`, which stays the browser's.

## Classes

| Class | Description |
| :--- | :--- |
| `input` | The wrapper around one native `<input>`, `<select>` or `<textarea>` |
| `input-icon` | An SVG icon inside the wrapper, or inside an `input-button` |
| `input-prefix`, `input-suffix` | A short text before or after the control: `€`, `kg`, `.com` |
| `input-button` | A `<button>` inside the box. It reacts in 24px at least and has its own focus ring. With `aria-pressed="true"` it looks pressed |
| `input-outlined` | No fill, no shadow; a line in the role colour around the field. Engaged, a tint of the role |
| `input-tonal` | A pale fill of the role with a thin line in it; no shadow |
| `input-underlined` | No fill, no shadow, square corners; a line in the role colour under the field. Engaged, the line is heavier |
| `input-plain` | No fill, no shadow, no line. Engaged, a tint of the role |
| `input-flat` | A filled field without its shadow |
| `input-elevated` | A filled field with a stronger shadow |
| `input-rounded` | Rounded corners |
| `input-pill` | Pill shape |
| `input-xs`, `input-sm` | Smaller sizes, for mouse screens. The control inside still reacts in a height of 24px |
| `input-lg`, `input-xl` | Larger sizes |
| `input-error` | The error state: the line and a mark in the error colour. Also with `aria-invalid="true"` on the control, or when the control fails its own check |
| `input-success` | The success state: the line and a check mark in the success colour |
| `input-readonly` | The read-only state: a dashed line. Also with `readonly` on the control |
| `loading` | A turning ring at the end of the box; the control stays in use. Also `aria-busy="true"` on the wrapper |
| `disabled` | Disabled look, no reaction. The control needs its own `disabled` attribute |
| `animate-on-hover` | Engaged on hover and while the field has the keyboard focus |
| `animate-on-active` | Engaged while the wrapper also has `active` |
| `animate-active` | Always engaged |

## Variables

Set an `--input-*` variable on the wrapper itself, inline or from your own class. Set on a parent, most have no effect.

| Variable | What it does | Default |
|:--|:--|:--|
| `--input-padding`<br>`$padding` | Padding. The gap and every size derive from it | `8px` |
| `--input-border-radius`<br>`$border-radius` | Corner radius, the one of Button. The shape classes change it | `2px` |
| `--input-border-width`<br>`$border-width` | Width of the edge of a filled or tonal field. It lies inside the height. With its unit: `0px` for none | `1px` |
| `--input-outlined-border-width`<br>`$outlined-border-width` | Border width of `input-outlined`, line width of `input-underlined` | `2px` |
| `--input-line-depth`<br>`$line-depth` | How far the line of outlined and underlined moves from the role colour toward the page's text colour. `25%` reaches 3:1 on a white page with a bright role | `0%` |
| `--input-placeholder-opacity`<br>`$placeholder-opacity` | Opacity of the placeholder, which takes the text colour | `0.7` |
| `--input-tonal-opacity`<br>`$tonal-opacity` | Share of the role colour in the fill of `input-tonal` | `12%` |
| `--input-active-tonal-opacity`<br>`$active-tonal-opacity` | That share when engaged or focused | `24%` |
| `--input-textarea-rows`<br>`$textarea-rows` | A `<textarea>`: its lowest height in lines, and its fixed height in a browser where it cannot grow by itself | `3` |
| `--input-textarea-max-rows`<br>`$textarea-max-rows` | The height in lines at which a `<textarea>` stops growing and scrolls | `10` |
| `--input-error-color`<br>`$error-color` | Colour of the error state. The setting is the default for a site with no `--error` | `--error`, then `211 47 47` |
| `--input-success-color`<br>`$success-color` | Colour of the success state | `--success`, then `46 125 50` |
| `--input-duration`<br>`$duration` | Transition duration. `$duration` is the library-wide setting | `var(--duration, 0.3s)` |
| `--input-main-color` | Fill; the line of outlined and underlined; the tint of tonal and its edge, a tone deeper. Normally set by the role | `--main-color`, then `--surface` |
| `--input-on-main-color` | Text and icon on the fill. Outlined, underlined, plain and tonal write in `--on-surface` | `--on-main-color`, then `--on-surface` |
| `--input-active-main-color` | Fill when engaged or focused | `--active-main-color`, then the resting colour |
| `--input-active-on-main-color` | Text and icon when engaged or focused | `--active-on-main-color`, then the resting colour |
| `--input-main-color-opacity` | Opacity of the fill | `1` |
| `--input-on-main-color-opacity` | Opacity of the text | `1` |
| `--input-active-main-color-opacity` | Opacity of the fill when engaged or focused | the resting opacity |
| `--input-active-on-main-color-opacity` | Opacity of the text when engaged or focused | the resting opacity |
| `--input-border-color` | An own colour for the line of the field, in every state, in place of the one made from its colours | none: the role, or the fill a tone deeper |
| `--input-border-color-opacity` | Opacity of that own colour | `1` |
| `--input-margin` | Outer margin | `--margin`, then none |

```scss
@use "@guebbit/css-ui/atoms/input" with (
    $padding: 10px,
    $border-radius: 8px
);
```

The classes and the states set variables of their own, which the rules read. Read them in a rule of yours; setting them is the classes' work.

| CSS | Holds |
| :--- | :--- |
| `--input-scale-y`, `--input-scale-x` | The size step: how many times `--input-padding` above and below, and at the sides |
| `--input-edge` | The line's width, taken off the padding so that every appearance has one height |
| `--input-line` | The own line colour, when `--input-border-color` is set or a state is on |
| `--input-inset-y`, `--input-inset-x`, `--input-inset-end` | The room between the line and the content: above and below, at the sides, and at the end with a sign or an arrow |
| `--input-sign-room`, `--input-arrow-room` | The room of the sign of a state and of the arrow of a select; `0px` without one |
| `--input-state-color`, `--input-sign` | The colour of the state that is on, and the drawing of its mark |

The shadow comes from the shared [elevation](/core/elevation) scale.

<style lang="scss">
@use "../src/components/atoms/input";
</style>
