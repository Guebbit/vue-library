# Animation Rotating Squares
<Badge type="tip">Atom</Badge> <Badge type="info">Animation</Badge> <Badge type="info">Progression</Badge>

Two square frames, one above the other, that turn in opposite directions. A loader: large for a whole page, small beside a text.

<Demo name="atoms/animation-rotating-squares" only="default" wide knobs="size 24px 260px; border-radius 0px 130px; duration 0.5s 8s" />

## Versions

<Demo name="atoms/animation-rotating-squares" only="size-and-frame,solid,beside-a-word,disabled" />

## Use

```scss
@use "@guebbit/css-ui/atoms/animation-rotating-squares";
```

```html
<div class="animation-rotating-squares use-brand" role="progressbar" aria-label="Loading">
    <div></div>
    <div></div>
</div>
```

- The squares turn at once, with no class.
- Give it `role="progressbar"` and an `aria-label`, or `aria-hidden="true"` when a visible text beside it says what is loading.
- On a light page put a visible word beside it: a role colour can be too pale to notice.
- The inside of a frame is painted in the page's colour. On another background set `--animation-rotating-squares-main-background` to that colour.
- The corners turn outside the root. The default margin is the room for them: with `0` they cross what stands beside.

## Classes

| Class                        | Description                                                             |
|:-----------------------------|:------------------------------------------------------------------------|
| `animation-rotating-squares` | The loader. Its two children, empty `<div>`, are the squares            |
| `animate-once`               | One full turn, then the squares rest                                    |
| `animate-on-hover`           | The squares turn only under the pointer, or with keyboard focus inside  |
| `animate-on-active`          | The squares turn only while the loader also has `active`                |
| `disabled`                   | The squares rest and fade to 25 %. Also `disabled` and `aria-disabled`  |

## Variables

Set a `--animation-rotating-squares-*` variable on the loader itself, inline or from your own class. Set on a parent, most have no effect. A colour is three numbers, red green blue: `255 152 0`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--animation-rotating-squares-size`<br>`$size` | Side of a square, and of the root. The turning corners reach 21 % further out on every side | `200px` |
| `--animation-rotating-squares-border-width`<br>`$border-width` | Thickness of the frame | 2.5 % of the size, at least `2px` |
| `--animation-rotating-squares-border-gap`<br>`$border-gap` | Added to the thickness of the frame, inside it. A length with its unit | `0px` |
| `--animation-rotating-squares-border-radius`<br>`$border-radius` | Corner radius of a square. A length with its unit | `0px` |
| `--animation-rotating-squares-duration`<br>`$duration` | Time of one full turn, in four quarter steps. The next turn goes back | `2s` |
| `--animation-rotating-squares-main-color` | The frames. Normally set by the role | `--main-color`, then `--on-surface`, then the text colour |
| `--animation-rotating-squares-main-color-opacity` | Opacity of that colour | `--main-color-opacity`, then `1` |
| `--animation-rotating-squares-main-background` | The inside of a frame. `transparent` gives solid squares | `--main-background`, then `--background`, then `--surface`, then the reverse of the text colour |
| `--animation-rotating-squares-margin` | Outer margin: the room for the turning corners | 21 % of the size |

<style lang="scss">
@use "../src/components/atoms/animation-rotating-squares";

// This page only. The page's own colour inside the frames: the page is not painted with `--surface`.
.demo-live .animation-rotating-squares {
    --animation-rotating-squares-main-background: var(--vp-c-bg);
}
</style>
