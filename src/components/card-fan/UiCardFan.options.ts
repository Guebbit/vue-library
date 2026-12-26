/**
 * @module
 * What each option of `UiCardFan` writes, the classes of its parts, and css-ui's variables.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Every look css-ui draws of the whole hand. */
export const options = {
    closed: { true: 'card-fan-closed' },
    disabled: { true: 'disabled' }
} as const satisfies OptionTable;

/** The list, and the class of a slot whose card is up. */
export const parts = { root: 'card-fan', active: 'active' } as const satisfies PartList;

/** css-ui's variables, without their prefix. A length always has a unit. */
export const vars = {
    prefix: 'card-fan',
    names: {
        /** Width of a card. On a phone a card is narrower, so that the next one shows its edge. */
        'card-width': 'css',
        /** Least height of a card. All cards are as tall as the tallest. */
        'card-min-height': 'css',
        /** Turn between two neighbours: `'5deg'`. Negative turns the arc upside down. */
        angle: 'css',
        /**
         * Share of a card that lies under the next one, from 0 to 1. More when the fan is short of
         * room.
         */
        overlap: 'number',
        /** How far a card rises. With a unit: `0px`, not `0`. */
        rise: 'css',
        /** How far the neighbours of the risen card move aside. With a unit: `0px`, not `0`. */
        room: 'css',
        /** How much more those neighbours turn: `'2deg'`. */
        lean: 'css',
        /** Space between two cards of the row, on touch and in a narrow fan. */
        gap: 'css',
        /** Degrees of hue between two faces that have a colour. `0`: all the same. */
        'hue-step': 'number',
        /**
         * Corner radius of the face. One length: with several values the picture loses its corners.
         */
        'border-radius': 'css',
        /** Padding of the face. With a unit: `0px`, not `0`. */
        padding: 'css',
        /** Time of the rise. */
        duration: 'css',
        /** Fill of the face. Each card turns it by `hue-step`. Set `on-main-color` with it. */
        'main-color': 'triplet',
        /** Text of the face. */
        'on-main-color': 'triplet',
        /**
         * Fill of the risen face, the same for every card. Unset: the colour's own engaged one,
         * else no change.
         */
        'active-main-color': 'triplet',
        /** Text of the risen face. Unset: as above. */
        'active-on-main-color': 'triplet'
    }
} as const satisfies VarTable;
