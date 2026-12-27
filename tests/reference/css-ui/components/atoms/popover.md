# Popover
<Badge type="tip">Atom</Badge> <Badge type="info">Overlays</Badge>

A small box that opens beside the button it belongs to, with an arrow that points at it: a detail, a hint, two actions. The browser opens it over everything and closes it with Escape or a click outside. No script.

<Demo name="atoms/popover-basics" min="18em" knobs="padding 8px 32px; arrow-size 0px 20px; border-radius 0px 24px; duration 0.1s 2s" />

The last tile is a box without the `popover` attribute: a note that is always there.

## Places

Say nothing and the box lies below. Where there is no room it turns over to the other side, and on a narrow screen it moves along its button.

<Demo name="atoms/popover-places" min="14em" />

## Variants

<Demo name="atoms/popover-variants" min="18em" />

## Use

```scss
@use "@guebbit/css-ui/atoms/popover";
```

```html
<button type="button" popovertarget="parcel">Your parcel</button>

<div popover class="popover" id="parcel">
    <h3 class="popover-header">Arrives Thursday</h3>
    <div class="popover-content">Between nine and noon.</div>
    <div class="popover-footer">
        <button type="button" popovertarget="parcel" popovertargetaction="hide">Close</button>
    </div>
</div>
```

- The button with `popovertarget` is the anchor by itself. A script that opens the box names it: `box.showPopover({ source: button })`.
- **Tooltip.** The examples open on a click, which works everywhere and for a finger. `interestfor` on the button opens it on hover and focus too, in Chrome and Edge 142. Link the words with `aria-describedby`.
- The arrow is left out where the box had to move along its button, since it would point beside it. Firefox shows a popover without its arrow; a note has it there too.
- Give the scrolling to `popover-content`: put long text in it, not straight in the box. With `tabindex="0"` on it the keyboard reaches the text in Safari too.
- Older browsers: before Chrome 129, Firefox 147 and Safari 26 the box opens in the middle of the screen. Before Chrome 114, Firefox 125 and Safari 17 it is always there, in its place in the page. It fades away in Chrome and Edge, and closes at once in Firefox and Safari.

## Classes

| Class | Description |
| :--- | :--- |
| `popover` | The box. With the `popover` attribute it opens over the page, without it it is a note in the page |
| `popover-header` | A short title, in small capitals |
| `popover-content` | The text. It scrolls when the box is as tall as it may be |
| `popover-footer` | The actions, at the end of the last row |
| `popover-top` | Over its button |
| `popover-start`, `popover-end` | Beside its button, on the side where the text starts or ends |
| `popover-align-start`, `popover-align-end` | Along its button: the two start, or end, on one line. In the middle without them |
| `popover-outlined` | A line in the role colour, on the page's surface |
| `popover-tonal` | A pale tint of the role |
| `popover-tooltip` | Small, for a few words, in the page's colours reversed or in the role |

On a note `popover-top`, `popover-start` and `popover-end` give the arrow, toward what lies next to it.

## Variables

Set a `--popover-*` variable on the popover itself, inline or from your own class.

| Variable | What it does | Default |
|:--|:--|:--|
| `--popover-padding`<br>`$padding` | Padding at the edge of the box; half of it lies between two parts | `16px` |
| `--popover-border-radius`<br>`$border-radius` | Corner of the box; `4px` in a tooltip | `8px` |
| `--popover-border-width`<br>`$border-width` | Line around the box and its arrow, with its unit | `1px` |
| `--popover-outlined-border-width`<br>`$outlined-border-width` | The same line in `popover-outlined` | `2px` |
| `--popover-arrow-size`<br>`$arrow-size` | How far the arrow reaches out of the box; `6px` in a tooltip. `0px` for none | `8px` |
| `--popover-gap`<br>`$gap` | Distance between the arrow and the button | `4px` |
| `--popover-max-width`<br>`$max-width` | Never wider than this, nor than the screen; `16em` in a tooltip | `20em` |
| `--popover-max-height`<br>`$max-height` | Never taller than this, nor than the room there is: then `popover-content` scrolls | `24em` |
| `--popover-tonal-opacity`<br>`$tonal-opacity` | Share of the role colour in `popover-tonal` | `12%` |
| `--popover-duration`<br>`$duration` | It arrives in two thirds of it and leaves in half. `$duration` is the library-wide setting | `var(--duration, 0.3s)` |
| `--popover-main-color`<br>`--popover-on-main-color` | Colour of the box and of its text, in place of the role's | the role, then `--surface` and `--on-surface` |

```scss
@use "@guebbit/css-ui/atoms/popover" with (
    $max-width: 16em,
    $border-radius: 2px
);
```

<style lang="scss">
@use "../src/components/atoms/popover";
@use "../src/components/atoms/button";
</style>
