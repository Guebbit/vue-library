---
component: panel-timeline-tree
description: 'A vertical timeline: a pillar, and on it an icon, an item and a date for each step.'
category: panels
tags: [hover, icon]
keywords: history steps order changelog roadmap
preview: panel-timeline-tree/panel-timeline-tree-sm-default#default
pageClass: wide-page
aside: false
---

# Panel Timeline Tree

<Demo name="panel-timeline-tree/panel-timeline-tree-journey-default" wide />

Where the timeline is under 600px wide, all items stand on one side.

```vue-html
<UiPanelTimelineTree size="sm" animate="active">
    <UiPanelTimelineTreeSlot date="2030-04-12T09:12">
        We have your order.
    </UiPanelTimelineTreeSlot>
    <UiPanelTimelineTreeSlot date="2030-04-13T08:05" current>
        With the courier.
    </UiPanelTimelineTreeSlot>
</UiPanelTimelineTree>
```

## Try it

### UiPanelTimelineTree

<Playground of="UiPanelTimelineTree" />

### UiPanelTimelineTreeSlot

<Playground of="UiPanelTimelineTreeSlot" />

## Small

A dot in place of the icon, for short lines.

<Demo name="panel-timeline-tree/panel-timeline-tree-sm-default" wide />

## Balloon

The arrow is drawn in the item's fill, so it needs `slot-color`.

<Demo name="panel-timeline-tree/panel-timeline-tree-balloon-default" only="alternate" wide />

## Line

<Demo name="panel-timeline-tree/panel-timeline-tree-line-default" only="default" wide />

## Border

<Demo name="panel-timeline-tree/panel-timeline-tree-border-default" wide />

## Plain

<Demo name="panel-timeline-tree/panel-timeline-tree-regular-default" only="alternate" wide />

## States

With `animate="active"` the steps with `active` or `current` are engaged. `animate="always"` engages one step whatever the timeline does.

<Demo name="panel-timeline-tree/panel-timeline-tree-states-default" wide />

## Dates

<Demo name="panel-timeline-tree/vue-dates" wide />

## Use

### You must

- Put only `UiPanelTimelineTreeSlot`s in the timeline, without an element of your own around them.
- When the slot `date` says more than the date, write the whole of it in `dateLabel` too: a screen reader hears only that.
- Write `lang` on the timeline when `locale` is not the language of the page: `locale` changes the words, not the voice.
- Set `slot-color` and `slot-on-color` together, or the text may be lost on the fill.

### Keyboard and screen readers

- A screen reader hears a list, and each date once, as a whole: "Tuesday, April 12, 2016 at 9:12 AM".
- `current` is always announced as the current step. It is seen only with `animate="active"`: in a timeline with `animate="hover"` give that step `animate="always"` as well.
- The timeline is no stop for Tab. A link inside an item engages its step while it has the focus.
- For Safari to announce the list, add `role="list"`.

### Good to know

- An item takes fill and text from the timeline, a `UiCard` in the slot `item` too. Set `slot-color` in `vars`: `color` on such a card does not fill it.
- Without a colour role only a ring tells the engaged step. Set `active-main-color` in `vars` to colour it.
- A step with only an `icon` closes the pillar: put it last.
- The date is drawn as day, month, year in every language. Another order goes in the slot `date`.
- A date inside the item is your own `<time class="timeline-tree-slot-date">`.
- On a page from a server the names of months and days change in some languages when it wakes up: [Server rendering](/guide/server#the-same-text-on-both-sides).
- Setting of css-ui's Sass only: `$threshold-mobile`, the width from which `alternate` uses both sides.

<Api name="panel-timeline-tree" />
