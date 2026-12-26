# Blockquote
<Badge type="tip">Atom</Badge> <Badge type="info">Typography</Badge>

A quotation with its source, for a native `<blockquote>` and its `<cite>`.

<Demo name="atoms/blockquote-favourites" min="18em" knobs="padding 0.5em 4em; border-size 1px 24px" />

## Borders

One class for each side.

<Demo name="atoms/blockquote-borders" min="16em" />

## Quote marks

<Demo name="atoms/blockquote-quotes" min="16em" />

## Cite

<Demo name="atoms/blockquote-cite" min="16em" />

## Combined

<Demo name="atoms/blockquote-mixed" min="18em" />

## Content

Long texts wrap beside the marks, and long words break.

<Demo name="atoms/blockquote-content" min="18em" />

## Use

```scss
@use "@guebbit/css-ui/atoms/blockquote";
```

```html
<blockquote class="blockquote border-left">
    The fog comes on little cat feet.
    <cite>Carl Sandburg</cite>
</blockquote>
```

- The `<cite>` is the last element. You can leave it out.
- The text can be in `<p>` elements: the first starts beside the opening mark.
- `cite-tag` needs its own line: put a `<br>` before the `<cite>`, or add `cite-right` or `cite-center`.
- `quote-sides` and `center-quote` only move the marks: use them with `quote-left` and `quote-right`.
- It fills on hover only with `animate-on-hover` and a colour role. An inline background hides that fill.

## Classes

| Class | Description |
|:--|:--|
| `blockquote` | The blockquote |
| `animate-on-hover` | Engaged on hover and on keyboard focus |
| `animate-on-active` | Engaged while the blockquote also has `active` |
| `animate-active` | Always engaged |
| `cite-right` | Cite at the right |
| `cite-center` | Cite at the centre |
| `cite-tag` | Cite as a badge, without the dash |
| `quote-left` | Opening quote mark, in a gutter at the left of the first line |
| `quote-right` | Closing quote mark, in a gutter at the right of the last line |
| `quote-sides` | Moves both quote marks to mid-height, in their gutters |
| `center-quote` | Moves the quote marks above and below the text, and centres the text |
| `border-left` | Border on the left |
| `border-right` | Border on the right |
| `border-top` | Border on the top |
| `border-bottom` | Border on the bottom |

## Variables

Set a `--blockquote-*` variable on the blockquote itself. Set on a parent, most have no effect.
A colour is three numbers, red green blue: `0 188 212`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--blockquote-border-size`<br>`$border-size` | Width of the borders of the `border-*` classes | `6px` |
| `--blockquote-padding`<br>`$padding` | Padding. A quote mark widens its own side to `3em`, `center-quote` the top and the bottom | `1.5em` |
| `--blockquote-margin`<br>`$margin` | Outer margin | `2em auto` |
| `--blockquote-duration`<br>`$duration` | Duration of the colour change | two thirds of the theme's `--duration`: `0.2s` |
| `$quote-left` | Opening quote mark | `\201C` |
| `$quote-right` | Closing quote mark | `\201D` |
| `--blockquote-main-color` | Cite, quote marks, badge and borders | `--main-color`, then `--on-surface` |
| `--blockquote-main-color-opacity` | Opacity of that colour | `--main-color-opacity`, then `1` |
| `--blockquote-on-main-color` | Text of the badge | `--on-main-color`, then `--surface` |
| `--blockquote-active-main-color` | Fill when engaged, and the badge on it | `--active-main-color`, then the resting colour of the role; with no role, no fill |
| `--blockquote-active-on-main-color` | Text, cite and quote marks when engaged | `--active-on-main-color`, then the resting colours |
| `--blockquote-border-radius` | Corner radius | `--border-radius`, then none |
| `--blockquote-border-width` | Border width of the sides without a `border-*` class | `--border-width`, then `0` |
| `--blockquote-border-color` | Border colour | the main colour, then `--border-color`, then the text colour |
| `--blockquote-border-color-opacity` | Opacity of that border colour | `--border-color-opacity`, then `1` |

<style lang="scss">
@use "../src/components/atoms/blockquote";

// Docs only: the tile gives the room, and the tiles of a row line up.
.demo-live > .blockquote {
    width: 100%;
    margin: 0;
}
</style>
