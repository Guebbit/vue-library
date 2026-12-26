/**
 * @module
 * What css-ui's Panel shares with the panels built on it: the rows of its looks, its part classes
 * and its variables. Another component's options file takes from here what its own css-ui page
 * lists, by name; a `.tsx` never does.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Each option, as every panel draws it. */
export const panelRows = {
    // `true` draws the scrim element and writes no class, so it has no row.
    overlay: { gradient: 'panel-overlay-gradient' },
    placement: { top: null, center: 'centered-mode', bottom: 'bottom-mode' },
    sizeFromMedia: { true: 'content-size-mode' },
    textShadow: { true: 'shadow-text-mode' }
} as const satisfies OptionTable;

/** What stands inside a panel: the scrim, each layer of media, the content. */
export const panelParts = {
    overlay: 'panel-overlay',
    background: 'panel-background',
    content: 'panel-content'
} as const satisfies PartList;

/** css-ui's public variables of a panel. Another panel spreads the names under its own prefix. */
export const panelVars = {
    prefix: 'panel',
    names: {
        /** Opacity of the scrim, from 0 to 1. Unset: 0.75. */
        'overlay-opacity': 'number',
        /** Colour of the scrim. Unset: black, whatever the theme. */
        'overlay-color': 'triplet',
        /** Colour of the content while there is a picture or a scrim. Unset: white, whatever the theme. */
        'on-overlay-color': 'triplet',
        /** Padding of the content. The media stays edge to edge. */
        padding: 'css',
        /** An image, for example a gradient, in place of the scrim's colour. */
        'overlay-image': 'css',
        /** `url()` of the CSS picture on a `<div>` in the slot `media`. */
        'background-image': 'css',
        /** Height of the media as a share of its width, for an iframe that sets the size: `56.25%` is 16:9. */
        'aspect-ratio': 'css',
        /** Opacity of the scrim's colour, on top of `overlay-opacity`. Unset: 1. */
        'overlay-color-opacity': 'number',
        /** Opacity of the content's colour. Unset: 1. */
        'on-overlay-color-opacity': 'number'
    }
} as const satisfies VarTable;
