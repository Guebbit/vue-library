# Text
<Badge type="tip">Atom</Badge> <Badge type="info">Typography</Badge>

An icon beside a short label, or above it. Engaged, the icon can turn, grow or slide.

<Demo name="atoms/text-showcase" min="10em" />

## Try it

<Demo name="atoms/text" only="icon-svg,icon-text,icon-image" min="12em" knobs="active-rotate 0deg 360deg; active-scale 0.5 2.5; gap 0em 2em" />

## Long labels

`long-top` has `align-items: flex-start`: the icon stays at the first line.

<Demo name="atoms/text" only="long-icon-svg,long-icon-text,long-icon-image,long-top" min="18em" />

## Column

<Demo name="atoms/text-column" min="12em" />

## Squeeze

<Demo name="atoms/text-squeeze" min="12em" knobs="active-rotate 0deg 360deg" />

## States

<Demo name="atoms/text-states" min="12em" />

## Use

```scss
@use "@guebbit/css-ui/atoms/text";
```

```html
<span class="text animate-on-hover">
    <span class="text-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" /></svg></span>
    Settings
</span>
```

- The icon moves only with one of the `animate-*` classes.
- The icon stands where the markup has it: write it after the label to have it at the end.
- Give an image its `width` and `height`: it is shown at that size.
- A large icon needs room to turn: raise `--text-gap`.
- A disabled link has no `href`: write `role="link"` and `aria-disabled="true"`. The class alone is only a look.

## Classes

| Class | Description |
|:--|:--|
| `text` | The text: an icon and its label |
| `text-icon` | The icon: an inline SVG, an image or a character |
| `text-column` | Icon above the label, both centred |
| `text-squeeze` | Engaged, the icon flattens on its horizontal axis instead of turning |
| `column-mode` | The older name of `text-column` |
| `squeeze-mode` | The older name of `text-squeeze` |
| `animate-on-hover` | Engaged on hover and on keyboard focus |
| `animate-on-active` | Engaged while the text also has `active` |
| `animate-active` | Always engaged |
| `disabled` | Faded, no reaction. The attribute does the same |

## Variables

Set a `--text-*` variable on the text itself. The ones with an SCSS setting have no effect on a parent.

| Variable | What it does | Default |
|:--|:--|:--|
| `--text-margin`<br>`$margin` | Outer margin | `0` |
| `--text-gap`<br>`$gap` | Distance between icon and label | `0.5em` |
| `--text-rotate`<br>`$rotate` | Icon rotation | `0deg` |
| `--text-scale`<br>`$scale` | Icon scale | `1` |
| `--text-slide-x`<br>`$slide-x` | Icon shift on x | `0` |
| `--text-slide-y`<br>`$slide-y` | Icon shift on y | `0` |
| `--text-active-rotate`<br>`$active-rotate` | Icon rotation when engaged | `40deg` |
| `--text-active-scale`<br>`$active-scale` | Icon scale when engaged | `1.2` |
| `--text-active-slide-x`<br>`$active-slide-x` | Icon shift on x when engaged | `$slide-x` |
| `--text-active-slide-y`<br>`$active-slide-y` | Icon shift on y when engaged | `$slide-y` |
| `--text-duration`<br>`$duration` | Time the icon takes to move | `0.2s` |
| `--text-main-color` | Icon colour | `--main-color`, then `--on-surface` |
| `--text-active-main-color` | Icon colour when engaged | `--active-main-color`, then the resting colour |
| `--text-main-color-opacity` | Opacity of the icon colour | `1` |
| `--text-active-main-color-opacity` | Opacity of the icon colour when engaged | the resting opacity |
| `--text-padding` | Inner padding | `--padding`, then none |
| `--text-border-radius` | Corner radius | `--border-radius`, then none |
| `--text-border-width` | Border width. A border needs a border style of your own too | `--border-width`, then `0` |
| `--text-border-color` | Border colour | the main colour, then `--border-color`, then the text colour |
| `--text-border-color-opacity` | Opacity of that border colour | the opacity of the main colour, then `1` |

<style lang="scss">
@use "../src/components/atoms/text/index.scss";
</style>
