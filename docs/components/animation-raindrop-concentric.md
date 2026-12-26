---
component: animation-raindrop-concentric
description: Rings that spread from one point and fade, like a drop on water.
category: animations
tags: [loop]
keywords: ripple ping
preview: animation-raindrop-concentric/animation-raindrop-concentric-small-default#still
---

# Animation Raindrop Concentric

<Demo name="animation-raindrop-concentric/animation-raindrop-concentric-drift-default" wide />

```vue-html
<div style="position: relative; overflow: hidden; height: 200px">
    <UiAnimationRaindropConcentric
        animate="always"
        style="top: 50%; left: 50%"
    />
</div>
```

## Try it

<Playground of="UiAnimationRaindropConcentric" />

## Behind something

<Demo name="animation-raindrop-concentric/animation-raindrop-concentric-behind-default" min="18em" />

## Even rings

`once` runs when the rings appear; a new `key` runs it again.

<Demo name="animation-raindrop-concentric/animation-raindrop-concentric-runs-default" min="11em" />

## Still

<Demo name="animation-raindrop-concentric/animation-raindrop-concentric-small-default" only="still,disabled" />

## Own colour

<Demo name="animation-raindrop-concentric/animation-raindrop-concentric-custom-css" wide />

## Hover and active

<Demo name="animation-raindrop-concentric/ours-states" />

## Pause

<Demo name="animation-raindrop-concentric/vue-pause" wide />

## Use

Names for screen readers, a way to stop it, playing it again: [Loaders and moving marks](/guide/loaders).

### You must

- The parent needs `position: relative`; place the point in it with `style="top: …; left: …"`.
- The parent needs `overflow: hidden` too: the rings grow to five times the size and push a narrow page sideways.
- What stands in front of the rings comes after them and has `position: relative`. Without it the rings lie over it and take its clicks.

### Keyboard and screen readers

- If the rings mean something ("Listening"), say it in words or in the name of the mark beside them.

### Good to know

- Only in Sass: `$number` (leave it at 4, the component always draws four rings), `$irregular-multipliers`, `$drift-border-size` and `$drift-duration`.

<Api name="animation-raindrop-concentric" />

<style>
/* The playground's box is as wide as its stage. */
.page-animation-raindrop-concentric .demo-live > div {
    width: 100%;
}
</style>
