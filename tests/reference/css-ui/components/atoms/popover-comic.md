---
pageClass: wide-page
aside: false
---

# Popover Comic
<Badge type="tip">Atom</Badge> <Badge type="info">Overlays</Badge>

A [Popover](/components/atoms/popover) drawn as a comic balloon: a thick outline, a tail, printed dots. It speaks, thinks or shouts. Use it for a tip with a voice, a prize, a mascot, a sale.

<Demo name="atoms/popover-comic-notes" min="16em" knobs="dots 0px 24px; shadow 0px 12px; border-width 2px 6px; arrow-size 0px 60px" />

These are notes, always there. With the `popover` attribute the balloon is closed, and bursts out of its button.

## On a click

<Demo name="atoms/popover-comic-basics" min="16em" />

## Variants

Popover's own looks. Click for the balloon below.

<Demo name="atoms/popover-comic-variants" min="16em" />

## Use

```scss
@use "@guebbit/css-ui/atoms/popover-comic";
```

```html
<button type="button" popovertarget="prize">Open the box</button>

<div popover class="popover-comic popover-comic-shout" id="prize">
    <h3 class="popover-header">Bingo!</h3>
    <div class="popover-content">Your next coffee is on us.</div>
</div>
```

- Everything that holds for [Popover](/components/atoms/popover#use) holds here: the four sides, Escape, a click outside, the tooltip.
- Header, content and footer are direct children of the balloon.
- The outline takes the colour of the text, the shadow and the caption take the active colour of the role.
- Keep a thought and a shout short. A long text fits and scrolls, but the drawing is made for a few lines.
- Firefox shows a popover without its tail; a note has it there too. The tail is also left out where the balloon had to move along its button.

## Classes

| Class | Description |
| :--- | :--- |
| `popover-comic` | The balloon, speaking. With the `popover` attribute it opens over the page, without it it is a note in the page |
| `popover-comic-thought` | A cloud, with bubbles for a tail |
| `popover-comic-shout` | A burst with spikes, and a large header |
| `popover-header` | A caption on a strip of the active colour; in a shout the word that is shouted |
| `popover-content` | The text. It scrolls when the balloon is as tall as it may be |
| `popover-footer` | The actions, in the last row |
| `popover-top` | Over its button |
| `popover-start`, `popover-end` | Beside its button, on the side where the text starts or ends |
| `popover-align-start`, `popover-align-end` | Along its button: the two start, or end, on one line. In the middle without them |
| `popover-outlined` | Paper in the colour of the page, the outline in the role colour |
| `popover-tonal` | Paper in a pale tint of the role |
| `popover-tooltip` | A small balloon for a few words |

On a note `popover-top`, `popover-start` and `popover-end` give the tail, toward what lies next to it.

## Variables

| Variable | What it does | Default |
|:--|:--|:--|
| `--popover-comic-dots`<br>`$dots` | Distance between two printed dots; `8px` in a tooltip. `0px` for none | `11px` |
| `--popover-comic-shadow`<br>`$shadow` | How far the printed shadow is shifted, right and down; `3px` in a tooltip. `0px` for none | `5px` |
| `--popover-comic-edge`<br>`$edge` | Depth of the puffs of a thought and of the spikes of a shout | `18px` |
| `--popover-comic-border-width`<br>`$border-width` | The outline, in whole pixels; `2px` in a tooltip. It lies outside the box | `3px` |
| `--popover-comic-outlined-border-width`<br>`$outlined-border-width` | The same line in `popover-outlined`; `2px` in a tooltip | `3px` |
| `--popover-comic-arrow-size`<br>`$arrow-size` | How far the tail reaches; `42px` in a thought, `14px` in a tooltip. `0px` for none | `26px` |
| `--popover-comic-gap`<br>`$gap` | Distance between the tip of the tail and the button | `9px` |
| `--popover-comic-border-radius`<br>`$border-radius` | Corners of the speech balloon, each a little more or less than this; `14px` in a tooltip | `28px` |
| `--popover-comic-padding`<br>`$padding` | Padding around the text. A thought and a shout add their `edge` | `20px` |
| `--popover-comic-max-width`<br>`$max-width` | Never wider than this, nor than the screen; `16em` in a tooltip | `20em` |
| `--popover-comic-max-height`<br>`$max-height` | Never taller than this, nor than the room there is: then `popover-content` scrolls | `24em` |
| `--popover-comic-tonal-opacity`<br>`$tonal-opacity` | Share of the role colour in `popover-tonal` | `12%` |
| `--popover-comic-duration`<br>`$duration` | It bursts out in four thirds of it and leaves in half. `$duration` is the library-wide setting | `var(--duration, 0.3s)` |
| `--popover-comic-main-color`<br>`--popover-comic-on-main-color` | Colour of the balloon, and of its text and outline, in place of the role's | the role, then `--surface` and `--on-surface` |
| `--popover-comic-active-main-color`<br>`--popover-comic-active-on-main-color` | The second colour: the printed shadow and the caption, and the text of the caption | the role's active pair, then its resting one |

```scss
@use "@guebbit/css-ui/atoms/popover-comic" with (
    $dots: 16px,
    $border-width: 4px
);
```

<style lang="scss">
@use "../src/components/atoms/popover-comic";
@use "../src/components/atoms/button";
</style>
