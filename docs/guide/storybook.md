---
title: Storybook
order: 26
---

# Storybook

This is the **Playground** of the menu at the top. These pages explain; Storybook is the bench beside them: the same examples, each by itself, with more to turn.

The link "Playground ↗" on an example opens it there, light or dark, with the role and the direction it has on the page. "Read the docs" leads back.

It wears the colours you keep in the [theme editor](/guide/theme-editor), and follows when you change them. A theme that came with a link is there only after "Keep it".

## What it is good for

- **Your own content.** In a playground every slot is a field. Write text, HTML or our components, and it is drawn at once. A fault in it is told in the place of the slot.
- **Every variable.** The css variables of a component stand among its controls.
- **What it tells you.** The tab Actions lists the events and what they carry. A value the component changes itself moves its control too.
- **The code.** The tab Code prints what you have set, ready to copy.
- **One address for a setup.** Copy the address of the page and send it: the controls stand as you left them, as far as an address carries them.
- **Accessibility.** The tab Accessibility tests what is drawn at that moment.

## What an address carries

- **Carried:** words of a list, yes and no, numbers, colours as the colour field writes them, and text of plain letters, digits, blanks, `_` and `-`.
- **Not carried:** any other text. That is HTML in a slot, signs such as `!`, `'`, `(`, `@`, `.` and `:`, letters with an accent, and so a date with a time.

This is Storybook's own rule, and it guards you: a link from a stranger cannot bring HTML into the page. When something you set is left out, a line under the example names it. Send the code from the tab Code in its place.

## On your own computer

In a copy of the repository, `npm run dev` starts both: these pages at `http://localhost:8084`, Storybook at `http://localhost:8086`. css-ui's own docs have 8080 and 8082, so both libraries can run at once.

## What it is not

It has no text about when to use a component, and no table of its props. Those are on the page of the component.
