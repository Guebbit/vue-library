# Animation Trapezoid
<Badge type="tip">Atom</Badge> <Badge type="info">Animation</Badge> <Badge type="info">Effect</Badge>

A tilted shape behind the content of its parent. It can replace the box of a [Button](/components/atoms/button) or a [Card](/components/atoms/card), and it moves when the parent is engaged.

<Demo name="atoms/animation-trapezoid-buttons" only="default,outlined,offset,long" knobs="transform-rotate -4deg 4deg; perspective 6px 60px; active-transform-scale 0.8 1.6" />

## More buttons

<Demo name="atoms/animation-trapezoid-buttons" only="echo,big,offset-big,disabled" />

## Cards

<Demo name="atoms/animation-trapezoid-cards" wide />

## Shapes

<Demo name="atoms/animation-trapezoid-regular" />

## Own colours

<Demo name="atoms/animation-trapezoid-colors" wide />

## Use

```scss
@use "@guebbit/css-ui/atoms/animation-trapezoid";
```

```html
<button type="button" class="button button-flat animation-trapezoid-animate-on-hover animate-on-hover use-brand" style="background: transparent">
    <span class="animation-trapezoid"></span>
    Label
</button>
```

- The parent needs `position: relative` and `isolation: isolate`, or the shape can go behind the page. Button and Card have them.
- With no role the shape has the colour of the text. Set `--on-main-color: var(--surface, 255 255 255)` on the button or card, or `color` on a plain parent. With `button-plain` and an outlined shape there is nothing to set.
- On a tall parent the shape spreads out at the sides. Set `--animation-trapezoid-perspective` to about a fifth of the parent's height, and give the content more padding.
- Write the label in the parent, not in the shape: there it is tilted and soft.
- A shape with its own colour also needs `--animation-trapezoid-active-main-color`, or the role's active colour takes its place.

## Classes

| Class                                   | Description                                                              |
|:----------------------------------------|:-------------------------------------------------------------------------|
| `animation-trapezoid`                   | The shape                                                                |
| `animation-trapezoid-outlined`          | No fill; a line in the role colour                                       |
| `animation-trapezoid-animate-on-hover`  | On the parent: its shapes are engaged on hover and on keyboard focus     |
| `animation-trapezoid-animate-on-active` | On the parent: its shapes are engaged while the parent also has `active` |
| `animation-trapezoid-animate-active`    | On the parent: its shapes are always engaged                             |
| `animate-on-hover`                      | On the shape: engaged on hover                                           |
| `animate-on-active`                     | On the shape: engaged while it also has `active`                         |
| `animate-active`                        | On the shape: always engaged                                             |
| `disabled`                              | On the parent or on the shape: no reaction. The `disabled` attribute does the same |

## Variables

Set an `--animation-trapezoid-*` variable on the shape itself. The colours have no default of their own, so they can also be set on a parent, to reach every shape inside it. A colour is three numbers, red green blue: `255 152 0`.

| Variable | What it does | Default |
|:--|:--|:--|
| `--animation-trapezoid-opacity`<br>`$opacity` | Opacity of the shape | `1` |
| `--animation-trapezoid-perspective`<br>`$perspective` | Distance of the tilt. A larger one bends the shape less | `10px` |
| `$threshold-mobile` | Width of the page under which the perspective is doubled | `600px` |
| `--animation-trapezoid-transform-rotate`<br>`$transform-rotate` | Tilt. A negative angle turns the shape upside down | `2deg` |
| `--animation-trapezoid-transform-scale`<br>`$transform-scale` | Scale | `1` |
| `--animation-trapezoid-position-top`<br>`$position-top` | Distance from the top of the parent | `5%` |
| `--animation-trapezoid-position-left`<br>`$position-left` | Distance from the left of the parent | `0` |
| `--animation-trapezoid-border-size`<br>`$border-size` | Line width of an outlined shape | `2px` |
| `--animation-trapezoid-border-radius`<br>`$border-radius` | Corner radius | `6px` |
| `--animation-trapezoid-active-transform-rotate`<br>`$active-transform-rotate` | Tilt when engaged | `$transform-rotate` |
| `--animation-trapezoid-active-transform-scale`<br>`$active-transform-scale` | Scale when engaged | `$transform-scale * 1.04` |
| `--animation-trapezoid-active-position-top`<br>`$active-position-top` | Distance from the top when engaged | `$position-top` |
| `--animation-trapezoid-active-position-left`<br>`$active-position-left` | Distance from the left when engaged | `$position-left` |
| `--animation-trapezoid-active-border-size`<br>`$active-border-size` | Line width of an outlined shape when engaged | `$border-size` |
| `--animation-trapezoid-duration`<br>`$duration` | Transition duration. `$duration` is the library-wide setting | `var(--duration, 0.3s)` |
| `--animation-trapezoid-main-color` | Fill; line of an outlined shape. Normally set by the role | `--main-color`, then `--on-surface` |
| `--animation-trapezoid-on-main-color` | Text on the fill. Text in an outlined shape takes `--on-surface` | `--on-main-color`, then `--surface` |
| `--animation-trapezoid-active-main-color` | Fill, or line, when engaged | `--active-main-color`, then the resting colour |
| `--animation-trapezoid-active-on-main-color` | Text on the fill when engaged | `--active-on-main-color`, then the resting colour |
| `--animation-trapezoid-main-color-opacity` | Opacity of the fill or line | `1` |
| `--animation-trapezoid-on-main-color-opacity` | Opacity of the text | `1` |
| `--animation-trapezoid-active-main-color-opacity` | Opacity of the fill or line when engaged | the resting opacity |
| `--animation-trapezoid-active-on-main-color-opacity` | Opacity of the text when engaged | the resting opacity |

A resting variable changed in the page does not change its `active` partner: set both.

<style lang="scss">
@use "../src/components/atoms/button";
@use "../src/components/atoms/card";
@use "../src/components/atoms/animation-trapezoid";

// Docs only: room for the shapes that are larger than their parent.
.demo-live > .animation-trapezoid-animate-on-hover:not(.button, .card) {
    margin-block: 24px;
}
</style>
