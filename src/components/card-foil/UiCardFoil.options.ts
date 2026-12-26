/**
 * @module
 * What each option of `UiCardFoil` writes, the classes of its parts, and css-ui's variables.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Every look css-ui draws. `bands` is what unset looks like. */
export const options = {
    pattern: { bands: null, lines: 'card-foil-lines', cracked: 'card-foil-cracked' },
    metal: { true: 'card-foil-metal' },
    frameOnly: { true: 'card-foil-frame' },
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        always: animateClasses.always
    },
    active: { true: 'active' },
    disabled: { true: 'disabled' }
} as const satisfies OptionTable;

/** The root, its three plates and what stands in them. */
export const parts = {
    root: 'card-foil',
    header: 'card-foil-header',
    number: 'card-foil-number',
    rarity: 'card-foil-rarity',
    media: 'card-foil-media',
    emblem: 'card-foil-emblem',
    content: 'card-foil-content',
    title: 'card-foil-title',
    text: 'card-foil-text',
    details: 'card-foil-facts'
} as const satisfies PartList;

/** css-ui's variables, without their prefix. A length always has a unit. */
export const vars = {
    prefix: 'card-foil',
    names: {
        /**
         * Width of the card, never more than its container. `100%` fills a grid cell. Unset:
         * `280px`.
         */
        width: 'css',
        /**
         * Width of the frame. Half of it lies between two parts. Always with a unit: `0px`, not
         * `0`.
         */
        padding: 'css',
        /** Corner radius of the card, one value. The parts follow it. */
        'border-radius': 'css',
        /** Shape of the picture's place: `4 / 3`. */
        'image-aspect-ratio': 'css',
        /** Diameter of the emblem. The sign in it grows too. */
        'emblem-size': 'css',
        /** Outer margin. */
        margin: 'css',
        /** Time of the tilt and of the light. The way back takes two thirds of it. */
        duration: 'css',
        /** Angle of the engaged card. `0deg`: it only rises a little and shines. */
        tilt: 'css',
        /** Strength of the foil at rest, from 0 to 1. */
        'foil-opacity': 'number',
        /** The same while engaged. */
        'active-foil-opacity': 'number',
        /**
         * Share of that strength over the picture, from 0 to 1. It wins over `frameOnly`: use one
         * of the two.
         */
        'image-foil': 'number',
        /**
         * A picture, `url('/wings.svg')`: the photo has foil only where this one is painted. Give
         * an address from the root (`/…`) or a whole one.
         */
        mask: 'css',
        /** Colour of the foil with `metal`. Unset: the role, then the page's text colour. */
        'metal-color': 'triplet',
        /** Colour of the card and its plates. Unset: the role, then the page's surface. */
        'main-color': 'triplet',
        /** Colour of the texts. Set it with `main-color`. */
        'on-main-color': 'triplet',
        /** Colour of the engaged card. Unset: the role's, then the resting one. */
        'active-main-color': 'triplet',
        /** Colour of the texts while engaged. Unset: the role's, then the resting one. */
        'active-on-main-color': 'triplet'
    }
} as const satisfies VarTable;
