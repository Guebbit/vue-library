/**
 * @module
 * What each option of `UiCardCredit` writes, the classes of its drawing, and its css-ui variables.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** `flipped` is css-ui's motion for a selected card and its class `active`, written together. */
export const options = {
    mode: { card: null, email: 'card-email-mode' },
    flipped: { true: `${animateClasses.active} active` },
    animate: { hover: animateClasses.hover, always: animateClasses.always },
    elevation: { elevated: 'card-elevated' },
    disabled: { true: 'disabled' }
} as const satisfies OptionTable;

/**
 * css-ui's `st…` classes carry fonts and sizes, and mean other things on the front than on the back:
 * so each element of the drawing has its whole list here.
 */
export const parts = {
    root: 'card-credit',
    turner: 'credit-card-true',
    frontSide: 'front',
    backSide: 'back',
    logo: 'credit-card-logo',
    front: 'credit-card-front',
    wave: 'bottom-card',
    chip: 'credit-card-chip',
    chipShape: 'st2',
    chipLine: 'st12',
    number: 'svg-label-identification st2 st3 st4',
    name: 'svg-label-name st2 st5 st6',
    label: 'st7 st5 st8',
    expirationLabel: 'svg-label-expiration st7 st5 st8',
    expiration: 'svg-value-expiration st2 st5 st9',
    validThru: 'svg-label-expiration st2 st10 st11',
    arrow: 'svg-label-expiration st2',
    back: 'credit-card-back',
    backShape: 'back-card',
    speck: 'st0',
    stripe: 'st2',
    signatureStrip: 'st3',
    securityStrip: 'svg-label-expiration st5',
    securityCode: 'svg-value-security st6 st7',
    securityLabelGroup: 'st8',
    securityLabel: 'svg-label-security st9 st6 st10',
    textStrip: 'st11',
    signature: 'st12 st13'
} as const satisfies PartList;

/** Each of them changes something. */
export const vars = {
    prefix: 'card-credit',
    names: {
        /** Time the card takes to turn over. */
        duration: 'css',
        /** Corner radius. Unset: it follows the card's size; a length such as `22px` is fixed. */
        'border-radius': 'css',
        /** Colour of the wave on the front. Unset: the card's text colour. */
        'wave-color': 'triplet',
        /** Opacity of the wave, from 0 to 1. */
        'wave-opacity': 'number',
        /** Colour of the chip. */
        'chip-color': 'triplet',
        /** Colour of the chip's lines. */
        'chip-on-color': 'triplet',
        /** Colour of the card. Unset: the role, then the page's text colour. */
        'main-color': 'triplet',
        /** Colour of the texts, and of a logo with no fill of its own. Unset: the role's, then the page's surface. */
        'on-main-color': 'triplet',
        /** Outer margin. */
        margin: 'css'
    }
} as const satisfies VarTable;
