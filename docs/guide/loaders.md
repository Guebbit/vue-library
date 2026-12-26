---
title: Loaders and moving marks
order: 30
---

# Loaders and moving marks

What every drawing that moves by itself has in common: the loaders, the map pin, the raindrop's rings, the status dot and the two scroll hints.

## Say what it means

- A visible text beside a loader: give no `label`, or the text is read twice.
- No text beside it: give a `label`, such as "Loading orders". Without one a screen reader skips the drawing.
- A loader that appears is not spoken by itself. Keep an element with `role="status"` on the page and change its text: see ["A wait"](/components/progression-gear#a-wait) of Progression Gear.
- The map pin, the raindrop's rings and the status dot are decoration, always hidden from screen readers. Write in the text beside them what they mean.

## Stop it

Whatever moves beside a text needs a way to stop. Write `animate="active"` and bind `active` to a switch of your own; without `active` the drawing stands still.

```ts
const isRunning = ref(true);
```

```vue-html
<UiProgressionGear
    animate="active"
    :active="isRunning"
    label="Working"
/>
<button type="button" @click="isRunning = !isRunning">
    {{ isRunning ? 'Pause' : 'Play' }}
</button>
```

- `animate="once"` stops by itself. To play it again, give the component a new `key`.
- With `animate="hover"` it stands still on a touch screen.
- Where the system asks for less motion it always stands still. That is intended.

## Be seen

- On a light page a role colour can be too pale to notice: put a visible word beside the drawing.
- In a flex row beside a long text the drawing may shrink: add `style="flex: none"`.
