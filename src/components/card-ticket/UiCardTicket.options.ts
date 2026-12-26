/**
 * @module
 * What each option of `UiCardTicket` writes, the classes of its parts, and css-ui's variables.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/**
 * Every look css-ui draws. `filled` and `round` are what unset looks like. `figurePart` and
 * `stampPart` write no class: they choose a place.
 */
export const options = {
    variant: { filled: null, outlined: 'card-ticket-outlined' },
    edge: { round: null, scooped: 'card-ticket-scooped', coupon: 'card-ticket-coupon' },
    stacked: { true: 'card-ticket-vertical' },
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        always: animateClasses.always
    },
    active: { true: 'active' },
    disabled: { true: 'disabled' }
} as const satisfies OptionTable;

/** The root, its two parts and what stands in them. */
export const parts = {
    root: 'card-ticket',
    main: 'card-ticket-main',
    stub: 'card-ticket-stub',
    overline: 'card-ticket-overline',
    title: 'card-ticket-title',
    subtitle: 'card-ticket-subtitle',
    route: 'card-ticket-route',
    stamp: 'card-ticket-stamp',
    details: 'card-ticket-details',
    label: 'card-ticket-label',
    value: 'card-ticket-value',
    figure: 'card-ticket-figure',
    barcode: 'card-ticket-barcode',
    serial: 'card-ticket-serial'
} as const satisfies PartList;

/** css-ui's variables, without their prefix. A length always has a unit. */
export const vars = {
    prefix: 'card-ticket',
    names: {
        /** The widest the ticket gets. */
        'max-width': 'css',
        /** Padding of both parts. */
        padding: 'css',
        /** The outer corners, round or scooped. One length, not several. */
        'border-radius': 'css',
        /** The rim, and the line of `outlined`. Always with a unit: `0px`, not `0`. */
        'border-width': 'css',
        /** How much of the text colour the rim takes, from 0 to 1. Never a percentage. */
        'rim-opacity': 'number',
        /** Radius of the two bites at the ends of the perforation. Always with a unit. */
        'notch-size': 'css',
        /** Width of one hole of the perforation. `0px` here and on `notch-size`: no perforation. */
        'hole-size': 'css',
        /** Depth of one tooth with `edge="coupon"`. */
        'tooth-size': 'css',
        /** Width of the stub while it stands beside the main part. */
        'stub-size': 'css',
        /**
         * How much of the text colour the stub's paper takes, a percentage. `outlined` takes twice
         * as much of its line.
         */
        'stub-tint': 'css',
        /** Strength of the seal of fine lines and of the wavy rule. `0` takes both away. */
        'pattern-opacity': 'number',
        /** Height of the drawn barcode. */
        'barcode-size': 'css',
        /** How far the stub turns when it comes away. Half of it when the stub is below. */
        'tear-angle': 'css',
        /** How far the stub moves off. Always with a unit. */
        'tear-gap': 'css',
        /** Time of the tear. The colours take two thirds of it. */
        duration: 'css',
        /** The paper; the line of `outlined`. */
        'main-color': 'triplet',
        /** The text, the barcode and the fine lines. */
        'on-main-color': 'triplet',
        /**
         * The paper of the engaged ticket. Unset: the role's, else the paper with a little of its
         * text.
         */
        'active-main-color': 'triplet',
        /** The text of the engaged ticket. Unset: the role's, else the resting one. */
        'active-on-main-color': 'triplet',
        /** A paper of its own for the stub. Unset: the ticket's, tinted. */
        'stub-color': 'triplet',
        /** The text on such a stub. Unset: the ticket's. */
        'on-stub-color': 'triplet'
    }
} as const satisfies VarTable;
