/**
 * @module
 * What each option of `UiRevealSlashContainer` writes, the class it always has, the css-ui
 * variables it offers, and the classes of the container around it.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Every look css-ui draws. `left` is what unset looks like. */
export const options = {
    side: { left: null, right: 'shape-slash-inverted' },
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        always: animateClasses.always
    },
    active: { true: 'active' },
    disabled: { true: 'disabled' }
} as const satisfies OptionTable;

/** On the container, the element that holds the slab: `revealSlashContainerHostClass`. */
export const hostOptions = {
    animate: {
        hover: 'reveal-slash-container-animate-on-hover',
        active: 'reveal-slash-container-animate-on-active',
        always: 'reveal-slash-container-animate-active'
    }
} as const satisfies OptionTable;

/** One empty element: the slab, whatever css-ui's name says. */
export const parts = { root: 'reveal-slash-container' } as const satisfies PartList;

/** css-ui's variables, without their prefix. */
export const vars = {
    prefix: 'reveal-slash-container',
    names: {
        /**
         * How far the slab reaches, from its own side to where the slanted edge crosses the middle:
         * a length or a percentage of the container. Write `0%`, never `0`. Unset: `50%`.
         */
        size: 'css',
        /** The same while engaged. It does not follow `size`: set both. Unset: `60%`. */
        'active-size': 'css',
        /** Slant of the edge, an angle. Unset: `20deg`. */
        degree: 'css',
        /** Slant while engaged. It does not follow `degree`: set both. Unset: `-20deg`. */
        'active-degree': 'css',
        /**
         * Opacity of the slab, from 0 to 1. Under text take `0.8` or more. Unset: `0.5`, for a tint
         * only.
         */
        opacity: 'number',
        /** Time of the shift. Unset: the theme's `--duration`, then `0.3s`. */
        duration: 'css',
        /** Outer margin: it shifts the slab. Unset: the page's `--margin`, else none. */
        margin: 'css',
        /**
         * Colour. In a container with a role set `active-main-color` too, or the role's engaged
         * colour takes its place.
         */
        'main-color': 'triplet',
        /** Colour while engaged. Unset: the role's engaged colour, else the resting one. */
        'active-main-color': 'triplet',
        /** Opacity of the colour, from 0 to 1, on top of `opacity`. */
        'main-color-opacity': 'number',
        /** Opacity of the colour while engaged. Unset: the resting one. */
        'active-main-color-opacity': 'number'
    }
} as const satisfies VarTable;
