---
component: panel-aurora
description: A hero panel lit by slow clouds of coloured light, with fine film grain, and a calm pocket under the text.
category: panels
tags: [loop]
keywords: hero banner northern light gradient
preview: panel-aurora/panel-aurora-regular-default#drifting
pageClass: wide-page
aside: false
---

# Panel Aurora

<Demo name="panel-aurora/panel-aurora-regular-default" wide />

```vue-html
<UiPanelAurora
    animate="always"
    title="Plan the week in one calm place"
    :heading-level="2"
    text="Tasks, notes and the calendar share one page."
    pause-label="Pause the moving light"
/>
```

The ground is the page's surface: dark on a dark page, pale on a light one. `night` sets `--surface` and `--on-surface` on the panel itself.

## Try it

<Playground of="UiPanelAurora" />

## Skies

`horizon` lets the light rise behind the edge of a world, `curtain` hangs upright rays. With `animate="once"` the light comes up one time.

<Demo name="panel-aurora/panel-aurora-skies-default" wide />

## Pause

A loop always comes with css-ui's pause control. Bind `v-model:paused` to hold the light from your own button too.

<Demo name="panel-aurora/vue-pause" />

## States

<Demo name="panel-aurora/ours-states" wide />

## Use

### You must

- The light moves only with `animate`. `hover`, `active` and `always` draw the pause control, and it cannot be left out: a loop that starts alone must be stoppable. `once` and a still panel have none.
- Give `pauseLabel` in the language of the page.
- Text goes in `text` and the slots: only there it stands in the calm pocket. Keep `pocket-opacity` at 0.64 or more, or the text may be hard to read.
- A dark panel on a light page sets both surface variables: `style="--surface: 12 13 24; --on-surface: 255 255 255"`. The buttons inside follow.

### Keyboard and screen readers

- Tab goes through the content first, then to the pause control. Space holds the light, and Space again lets it move.
- The control is hidden with `disabled`, and where the user asks for reduced motion: nothing moves then.
- Give `headingLevel` the level that follows the page's own headings. A `section` needs an `aria-label` to be a landmark.

### Good to know

- With `always` the light rests while the pointer or the focus is on the text. With `active` it goes on.
- On a touch screen a tap does not start `hover`. Use `always` where it must move.
- Without `v-model:paused`, `:paused="true"` is only the start value. The reset of a form around the panel leaves the light as it is.

<Api name="panel-aurora" />

<style>
.page-panel-aurora .demo-live > .panel-aurora {
    width: 100%;
}
</style>
