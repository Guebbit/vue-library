---
component: animation-map-pin-pulse
description: A map pin on its shadow, with a ring that pulses around the place it marks.
category: animations
tags: [loop]
keywords: marker location place
preview: animation-map-pin-pulse/animation-map-pin-pulse-default#default
---

# Animation Map Pin Pulse

<Demo name="animation-map-pin-pulse/animation-map-pin-pulse-map-default" wide />

```vue-html
<UiAnimationMapPinPulse color="primary" />
```

With `animate="active"` only the chosen pin pulses.

## Try it

<Playground of="UiAnimationMapPinPulse" />

## Entrances and states

`entrance` and `animate="once"` play when the pin appears. To play them again, press Play, or give the component a new `key` in your app.

<Demo name="animation-map-pin-pulse/animation-map-pin-pulse-default" min="11em" />

Still until the pointer is over it:

<Demo name="animation-map-pin-pulse/ours-states" />

## Pause

<Demo name="animation-map-pin-pulse/vue-pause" />

## Use

Names for screen readers, a way to stop it, playing it again: [Loaders and moving marks](/guide/loaders).

### You must

- On a map, give the parent `position: relative; overflow: hidden` and the pin `style="position: absolute; top: …; left: …"`.

### Keyboard and screen readers

- The pin says nothing to screen readers: name the place in the text beside it.

### Good to know

- In a plain block it stands in the middle of its row, and `hover` answers on the whole row.
- With `hover` and `active` the entrance replays by itself.

<Api name="animation-map-pin-pulse" />
