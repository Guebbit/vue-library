/**
 * @module
 * What each option of `UiCardGlow` writes, the classes of its parts, and the css-ui variables that
 * change something in it.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';
import { cardParts, cardRows } from '../card/card-base.options.ts';

/** Every look css-ui draws. */
export const options = {
    // `edge` is what unset looks like.
    glow: { edge: null, spectrum: 'card-glow-spectrum', backlit: 'card-glow-backlit' },
    paused: { true: 'card-glow-still' },
    shape: cardRows.shape,
    elevation: { flat: cardRows.elevation.flat },
    animate: { ...cardRows.animate, once: animateClasses.once },
    active: cardRows.active,
    disabled: cardRows.disabled
} as const satisfies OptionTable;

/** The root, and the parts it draws. */
export const parts = {
    root: 'card-glow',
    media: cardParts.media,
    header: cardParts.header,
    icon: cardParts.icon,
    content: cardParts.content,
    overline: 'card-tag',
    title: cardParts.title,
    subtitle: cardParts.subtitle,
    footer: cardParts.footer
} as const satisfies PartList;

/** Those css-ui's page lists. Several mean something else than on Card: `main-color` is the light, not the fill. */
export const vars = {
    prefix: 'card-glow',
    names: {
        /** Width of the edge of an engaged card. At rest the edge looks like a thin line. */
        'rim-width': 'css',
        /** Length of the light on the edge. */
        'comet-size': 'css',
        /** Where the light rests, along the edge: `0%` is the top left corner, then clockwise. */
        start: 'css',
        /** Time of one lap of the light. The ring turns in twice this time. */
        lap: 'css',
        /** How far the light of the engaged card reaches on the page. */
        spill: 'css',
        /** Padding of the sections. */
        padding: 'css',
        /** Outer margin. */
        margin: 'css',
        /** Corner radius. The light follows it. */
        'border-radius': 'css',
        /** Corner radius with `shape="rounded"`. */
        'rounded-border-radius': 'css',
        /** Corner radius of a picture at the card's edge. `shape="rounded"` sets it too. */
        'image-border-radius': 'css',
        /** Shape of the picture: a ratio, `16 / 9`; for a `<div>` in the slot `media` a percentage, `33%`. Unset: the picture's own. */
        'image-aspect-ratio': 'css',
        /** Height of an `<hr class="card-divider">` in the content. The line shows once `--card-glow-divider-color` is set. */
        'divider-height': 'css',
        /** Time the ring takes to open. */
        duration: 'css',
        /** Colour of the light. Unset: the role's, then the page's text colour. */
        'main-color': 'triplet',
        /** Second colour of the ring. Unset: the role's active colour, then the first colour. */
        'active-main-color': 'triplet'
    }
} as const satisfies VarTable;
