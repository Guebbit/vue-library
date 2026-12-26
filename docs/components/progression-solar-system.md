---
component: progression-solar-system
description: A sun with four planets in orbit, for a wait.
category: progress
tags: [loop]
keywords: loading spinner planets
preview: progression-solar-system/progression-solar-system-orbits-primary#orbits
---

# Progression Solar System

<Demo name="progression-solar-system/progression-solar-system-orbits-default" min="18em" />

```vue-html
<UiProgressionSolarSystem orbits color="primary" label="Loading" />
```

## Try it

<Playground of="UiProgressionSolarSystem" />

## Without orbits

<Demo name="progression-solar-system/progression-solar-system-custom-default" min="18em" />

## States

`once` plays when the drawing appears. To play it again, press Play, or give the component a new `key` in your app.

<Demo name="progression-solar-system/progression-solar-system-states-default" min="8em" />

`always` is the same as no `animate`.

<Demo name="progression-solar-system/ours-states" />

## Use

Names for screen readers, a way to stop it, playing it again: [Loaders and moving marks](/guide/loaders).

### Good to know

- It does not shrink with its column. In a narrow place set a smaller `size`, as a length.
- Only in Sass: `$multiplier` (distance and period of every orbit) and `$number` (how many children get an orbit). The component always writes four planets: a smaller `$number` hides some, a larger one adds none.

<Api name="progression-solar-system" />
