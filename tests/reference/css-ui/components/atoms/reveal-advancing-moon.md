# Reveal Advancing Moon
<Badge type="tip">Atom</Badge> <Badge type="info">Animation</Badge> <Badge type="info">Reveal</Badge>

An image, or any block, that waits far away, dim and blurred, then comes forward and sharpens. Hover the sky: the moon takes ten seconds to come.

<Demo name="atoms/reveal-advancing-moon-sky" wide knobs="duration 0.05s 1.5s; blur-start 0px 40px; scale-start 0 2" />

## Paths

A short time suits a gallery, where the pointer passes over many pictures.

<Demo name="atoms/reveal-advancing-moon-paths" min="12em" knobs="opacity-start 0 1; duration 0.05s 1.5s" />

## Fade out

`animation-inverted` swaps the two ends: the moon goes away.

<Demo name="atoms/reveal-advancing-moon-leaving" min="12em" />

## Triggers

<Demo name="atoms/reveal-advancing-moon-engaged" min="17em" />

## Use

```scss
@use "@guebbit/css-ui/atoms/reveal-advancing-moon";
```

```html
<div class="reveal-advancing-moon-animate-on-hover" style="display: flex; justify-content: center">
    <img class="reveal-advancing-moon" src="moon.svg" alt="The full moon">
</div>
```

- Put the trigger on a container, with the room the moon travels in. With `animate-on-hover` on the moon itself it slides away from the pointer: only for a moon that grows in place.
- Where the path leaves the container, give the container `overflow: hidden`.
- For the keyboard, put a link or a button in the container.
- Use a few moons on a page: each one blurs its whole picture.
- It paints nothing: a colour role changes nothing.

## Classes

| Class | Description |
|:--|:--|
| `reveal-advancing-moon` | The moon: an image or a block |
| `reveal-advancing-moon-swap` | A moon with two children: the last one covers the first on the way. The first picture gives the size |
| `animation-inverted` | Swaps the two ends: the moon goes away instead of coming |
| `reveal-advancing-moon-animate-on-hover` | On a container: engaged on hover and on keyboard focus inside it. Arrived on a touch screen |
| `reveal-advancing-moon-animate-on-active` | On a container: engaged while the container also has `active` |
| `reveal-advancing-moon-animate-active` | On a container: always engaged |
| `animate-on-hover` | On the moon: engaged on hover and on keyboard focus. Arrived on a touch screen |
| `animate-on-active` | On the moon: engaged while the moon also has `active` |
| `animate-active` | On the moon: always engaged |
| `disabled` | No reaction, on the moon or on the container. The `disabled` attribute does the same |

## Variables

Set a `--reveal-advancing-moon-*` variable on the moon itself. `start` is the far end, `end` is the near one.

| Variable | What it does | Default |
|:--|:--|:--|
| `--reveal-advancing-moon-duration`<br>`$duration` | Time of the fade when the moon comes. The journey takes ten times as long | `1s` |
| `--reveal-advancing-moon-duration-return`<br>`$duration-return` | The same, on the way back | `$duration` |
| `--reveal-advancing-moon-easing`<br>`$easing` | Easing of fade, blur and journey | `ease` |
| `--reveal-advancing-moon-reveal-filter-factor`<br>`$reveal-filter-factor` | Blur time when the moon comes, in times `$duration` | `2.5` |
| `--reveal-advancing-moon-reveal-transform-factor`<br>`$reveal-transform-factor` | Journey time when the moon comes, in times `$duration` | `10` |
| `--reveal-advancing-moon-hide-filter-factor`<br>`$hide-filter-factor` | Blur time on the way back, in times `$duration-return` | `2.5` |
| `--reveal-advancing-moon-hide-transform-factor`<br>`$hide-transform-factor` | Journey time on the way back, in times `$duration-return` | `10` |
| `--reveal-advancing-moon-blur-start`<br>`$blur-start` | Blur at the start | `10px` |
| `--reveal-advancing-moon-blur-end`<br>`$blur-end` | Blur at the end | `0` |
| `--reveal-advancing-moon-opacity-start`<br>`$opacity-start` | Opacity at the start | `0.5` |
| `--reveal-advancing-moon-opacity-end`<br>`$opacity-end` | Opacity at the end | `1` |
| `--reveal-advancing-moon-scale-start`<br>`$scale-start` | Scale at the start | `0.6` |
| `--reveal-advancing-moon-scale-end`<br>`$scale-end` | Scale at the end | `1` |
| `--reveal-advancing-moon-slide-x-start`<br>`$slide-x-start` | Shift on x at the start, in parts of the moon's width | `-60%` |
| `--reveal-advancing-moon-slide-x-end`<br>`$slide-x-end` | Shift on x at the end | `0` |
| `--reveal-advancing-moon-slide-y-start`<br>`$slide-y-start` | Shift on y at the start, in parts of the moon's height | `0` |
| `--reveal-advancing-moon-slide-y-end`<br>`$slide-y-end` | Shift on y at the end | `0` |
| `--reveal-advancing-moon-margin` | Outer margin | `--margin`, then none |

<style lang="scss">
@use "../src/components/atoms/reveal-advancing-moon";
</style>
