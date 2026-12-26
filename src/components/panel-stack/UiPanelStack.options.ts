/**
 * @module
 * What each option of `UiPanelStack` writes, the classes of the deck and its box, and the css-ui
 * variables it offers.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Every look css-ui draws. */
export const options = {
    numbered: { true: 'panel-stack-numbered' },
    loose: { true: 'panel-stack-loose' }
} as const satisfies OptionTable;

/** The deck, and the scroll box around it. */
export const parts = { root: 'panel-stack', box: 'panel-stack-box' } as const satisfies PartList;

/** css-ui's public variables of the deck. */
export const vars = {
    prefix: 'panel-stack',
    names: {
        /**
         * Where the first slab stops, from the top of the screen or of the box. More under a fixed
         * header. Write `0px`, never `0`: without a unit nothing sticks. Unset: 16px.
         */
        top: 'css',
        /**
         * How much lower each next slab stops: the edge a covered slab leaves in sight. Write `0px`,
         * never `0`. Unset: 14px.
         */
        step: 'css',
        /** Space between two slabs before they meet, and in the plain list. Unset: 24px. */
        gap: 'css',
        /** Share of its size a slab loses for each slab over it. `0`: none. Unset: 0.04. */
        shrink: 'number',
        /** How much darker a slab gets for each slab over it, 0 to 1. Unset: 0.14. */
        dim: 'number',
        /**
         * Least height of a slab. Not read in a box, where each slab fills the box. Unset: 26em, less
         * on a low screen.
         */
        'slab-height': 'css',
        /** Padding of a slab, and the space between text and picture. */
        padding: 'css',
        /** Corner radius of a slab. The picture takes half of it. Unset: 32px. */
        'border-radius': 'css',
        /** Fill of every slab, in place of the four tones. Set it with `on-main-color`. */
        'main-color': 'triplet',
        /** Text of every slab. Set it with `main-color`. */
        'on-main-color': 'triplet',
        /** Margin above and below the deck, `32px 0`. Not for a boxed deck. Unset: none. */
        margin: 'css'
    }
} as const satisfies VarTable;

/** What `boxed.height` writes, on the box. Not offered in `vars`, which goes on the deck. */
export const ownVars = {
    prefix: vars.prefix,
    names: { 'box-height': 'css' }
} as const satisfies VarTable;
