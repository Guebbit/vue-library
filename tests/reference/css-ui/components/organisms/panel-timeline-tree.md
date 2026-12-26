---
pageClass: wide-page
aside: false
---

# Panel Timeline Tree
<Badge type="tip">Organism</Badge> <Badge type="info">Panel</Badge>

A vertical timeline: a pillar, and on it an icon, an item and a date for each step. For a journey, a history, the way of an order.

<Demo name="organisms/panel-timeline-tree-journey" wide knobs="pillar-icon-size 16px 80px; pillar-line-size 1px 16px; slot-distance 8px 80px" />

Press "Phone width": under 600px of its own width, all the items go to one side.

## Small

A dot and closer steps. Leave the icon empty.

<Demo name="organisms/panel-timeline-tree-sm" wide />

## Balloon

The arrow has the fill of the item: without `--panel-timeline-tree-slot-color` there is none.

<Demo name="organisms/panel-timeline-tree-balloon" only="alternate" wide />

## Line

<Demo name="organisms/panel-timeline-tree-line" only="default" wide />

## Border

<Demo name="organisms/panel-timeline-tree-border" wide />

## Plain

<Demo name="organisms/panel-timeline-tree-regular" only="alternate" wide />

## States

<Demo name="organisms/panel-timeline-tree-states" wide />

## Use

```scss
@use "@guebbit/css-ui/organisms/panel-timeline-tree";
```

```html
<ol class="panel-timeline-tree">
    <li class="timeline-tree-slot">
        <div class="timeline-tree-icon">1</div>
        <div class="timeline-tree-item">First light</div>
        <time class="timeline-tree-slot-date" datetime="2027-08-12">12 Aug</time>
    </li>
</ol>
```

- Icon, item and date are all optional. For an item that looks like a card, add [Card](/components/atoms/card).
- The pillar runs past the last item. To close it, end with a slot that holds only its icon.
- `timeline-tree-alternate` needs a place with its own width. In a box that shrinks to its content it is `18em` wide.
- Mark the current step with `aria-current="step"`: it counts as `active`.
- With no role there is no active colour: set `--panel-timeline-tree-active-main-color`, or only a ring tells the engaged step.

## Classes

| Class | Description |
|:--|:--|
| `panel-timeline-tree` | The timeline. It paints no background |
| `timeline-tree-slot` | One step: it holds an icon, an item and a date |
| `timeline-tree-icon` | The disc on the pillar: an SVG, a letter or a number |
| `timeline-tree-item` | The content of the step |
| `timeline-tree-slot-date` | The date, beside the item or inside it |
| `timeline-tree-alternate` | The pillar in the middle, the items on both sides, where there is room |
| `timeline-tree-sm` | A dot, a thin pillar and closer slots |
| `timeline-with-balloon` | A small arrow from each item to its icon |
| `timeline-with-line` | A short line from each icon to its item. Give the item an edge: a card or a fill |
| `timeline-with-border` | The slots touch and a line closes each one |
| `animate-on-hover` | On the timeline: a slot is engaged on hover and while the focus is inside it |
| `animate-on-active` | On the timeline: a slot with `active` is engaged |
| `animate-active` | On a slot: always engaged |

## Variables

Set the variable on the timeline. The main colours are three numbers, red green blue: `122 31 61`. The `slot` colours take any CSS colour.

| Variable | What it does | Default |
|:--|:--|:--|
| `--panel-timeline-tree-pillar-icon-size`<br>`$pillar-icon-size` | Size of the icons | `40px` |
| `--panel-timeline-tree-pillar-line-size`<br>`$pillar-line-size` | Thickness of the pillar, the lines and the borders | `4px` |
| `--panel-timeline-tree-pillar-distance`<br>`$pillar-distance` | Distance of the pillar from the edge | centred under the icons |
| `--panel-timeline-tree-slot-distance`<br>`$slot-distance` | Space between two slots, and between an icon and its item | `24px` |
| `--panel-timeline-tree-pillar-icon-offset` | Pushes the icons down, to meet the first line of the items | `0px` |
| `--panel-timeline-tree-duration`<br>`$duration` | Transition time | `var(--duration, 0.3s)` |
| `$threshold-mobile` | Width of the timeline from which `timeline-tree-alternate` alternates | `600px` |
| `--panel-timeline-tree-main-color` | Icons, lines and borders; the pillar at 30% | `--main-color`, then `--on-surface` |
| `--panel-timeline-tree-on-main-color` | What stands on an icon | `--on-main-color`, then `--surface` |
| `--panel-timeline-tree-active-main-color`<br>`--panel-timeline-tree-active-on-main-color` | The same two for an engaged slot | `--active-main-color` and `--active-on-main-color`, then the resting ones |
| `--panel-timeline-tree-slot-color`<br>`--panel-timeline-tree-slot-on-color` | Items: fill, also of the balloon arrow, and text | no fill, the text colour of the place |
| `--panel-timeline-tree-active-slot-color`<br>`--panel-timeline-tree-active-slot-on-color` | The same two for an engaged slot | the resting ones |
| `--panel-timeline-tree-margin` | Outer margin | `--margin`, then none |

<style lang="scss">
@use "../src/components/atoms/card";
@use "../src/components/organisms/panel-timeline-tree/index.scss";
</style>
