# Reveal Slash Container
<Badge type="tip">Atom</Badge> <Badge type="info">Animation</Badge> <Badge type="info">Reveal</Badge>

A slanted slab over one side of a picture: a place for a few words, or only a tint. It shifts on hover and on keyboard focus.

<Demo name="atoms/reveal-slash-container-regular" only="content" wide knobs="size 10% 90%; degree -45deg 45deg; opacity 0 1" />

## Shapes

Alone, on the right side, or two in one container, each with its own size and colour.

<Demo name="atoms/reveal-slash-container-regular" only="default,inverted,double" min="12em" knobs="active-size 10% 90%; active-degree -45deg 45deg; duration 0.1s 2s" />

## Use

```scss
@use "@guebbit/css-ui/atoms/reveal-slash-container";
```

```html
<a href="/story" class="picture reveal-slash-container-animate-on-hover use-primary">
    <div class="reveal-slash-container" style="--reveal-slash-container-opacity: 0.8"></div>
    <span class="picture-text">Read the story</span>
</a>
```

```css
.picture {
    display: flex;
    align-items: center;
    position: relative;
    z-index: 1;
    overflow: hidden;
    min-height: 300px;
    background: url("dunes.svg") center / cover;
}

.picture-text {
    width: 45%;
    padding: 1em;
    color: rgb(var(--on-main-color, var(--surface, 255 255 255)));
}
```

- The container is yours. It needs `position: relative`, `overflow: hidden` and a `z-index`: the slab sits behind its content.
- Put the role and the `reveal-slash-container-animate-*` class on the container.
- Under text use an opacity of `0.8` or more, or the text is hard to read.
- Keep the text short: the slab is narrow at one end. The container can be up to five times taller than wide.

## Classes

| Class | Description |
|:--|:--|
| `reveal-slash-container` | The shape |
| `shape-slash-inverted` | On the shape: it covers the right side instead of the left. The side does not follow the text direction |
| `reveal-slash-container-animate-on-hover` | On the container: engaged on hover and on keyboard focus inside it |
| `reveal-slash-container-animate-on-active` | On the container: engaged while the container also has `active` |
| `reveal-slash-container-animate-active` | On the container: always engaged |
| `animate-on-hover` | On the shape: engaged on hover, while nothing covers the shape |
| `animate-on-active` | On the shape: engaged while the shape also has `active` |
| `animate-active` | On the shape: always engaged |
| `disabled` | On the container, or on a shape with its own `animate-*` class: no reaction to hover, focus or `active` |

## Variables

Set a `--reveal-slash-container-*` variable on the shape itself. From the container it reads only the role colours.
A colour is three numbers, red green blue: `0 188 212`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--reveal-slash-container-size`<br>`$size` | Where the slanted edge crosses the middle, from the shape's side of the container | `50%` |
| `--reveal-slash-container-active-size`<br>`$active-size` | The same when engaged | `60%` |
| `--reveal-slash-container-degree`<br>`$degree` | Slant of the shape | `20deg` |
| `--reveal-slash-container-active-degree`<br>`$active-degree` | Slant when engaged | `-20deg` |
| `--reveal-slash-container-opacity`<br>`$opacity` | Opacity of the shape: `0.8` or more under text, `0.5` for a tint only | `0.5` |
| `--reveal-slash-container-duration`<br>`$duration` | Time of the shift | `var(--duration, 0.3s)` |
| `--reveal-slash-container-main-color` | Colour of the shape | `--main-color`, then `--on-surface` |
| `--reveal-slash-container-active-main-color` | Colour when engaged | `--active-main-color`, then the resting colour |
| `--reveal-slash-container-main-color-opacity` | Opacity of the colour, on top of `$opacity` | `1` |
| `--reveal-slash-container-active-main-color-opacity` | Opacity of the colour when engaged | the resting opacity |
| `--reveal-slash-container-margin` | Outer margin: it shifts the shape | `--margin`, then none |

<style lang="scss">
@use "../src/components/atoms/reveal-slash-container";

.custom-css-container {
    display: flex;
    align-items: center;
    position: relative;
    overflow: hidden;
    z-index: 1;
    width: 100%;
    min-height: 260px;
    text-decoration: none;
    background: url("/art/panel-bento-dunes.svg") center / cover no-repeat;
}

.custom-css-content {
    box-sizing: border-box;
    width: 45%;
    padding: 1em;
    font-size: 1.25em;
    font-weight: 700;
    line-height: 1.25;
    overflow-wrap: anywhere;
    color: rgb(var(--on-main-color, var(--surface, 255 255 255)));
}
</style>
