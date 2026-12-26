/**
 * @module
 * What each option of `UiPanelWall` writes, the classes of its parts, and the css-ui variables it
 * offers.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Every look css-ui draws. How many tracks there are is no class. */
export const options = {
    layout: { columns: null, steep: 'panel-wall-steep', rows: 'panel-wall-rows' },
    animate: { active: animateClasses.active, always: animateClasses.always },
    active: { true: 'active' },
    disabled: { true: 'disabled' }
} as const satisfies OptionTable;

/** The wall, its pause control, the window, the plane, a track, and the second set of its cards. */
export const parts = {
    root: 'panel-wall',
    pause: 'panel-wall-pause',
    view: 'panel-wall-view',
    plane: 'panel-wall-plane',
    track: 'panel-wall-track',
    copy: 'panel-wall-copy'
} as const satisfies PartList;

/** css-ui's public variables. */
export const vars = {
    prefix: 'panel-wall',
    names: {
        /**
         * Height of the moving wall of columns. Rows, and a still wall, are as tall as their cards.
         * Unset: `28em`.
         */
        height: 'css',
        /** Time of one loop of a track. Every second track takes a fifth longer. Unset: `40s`. */
        duration: 'css',
        /** How far the plane leans back. Unset: `16deg`, steep `34deg`, rows `0deg`. */
        tilt: 'css',
        /** The plane turned on itself, like a sheet on a table. Unset: `0deg`, steep `-12deg`. */
        turn: 'css',
        /** Distance of the eye: shorter is more dramatic. Unset: `60em`, steep `48em`. */
        perspective: 'css',
        /**
         * Size of the plane. Larger than 1, a plane that leans far fills the wall again. Unset: `1`,
         * steep `1.3`.
         */
        scale: 'number',
        /** How much of the head and of the foot dissolves, in columns. Unset: `16%`. */
        fade: 'css',
        /** How much of each side dissolves. Unset: `3em`, steep and rows `12%`. */
        'fade-side': 'css',
        /** Space between tracks and between cards. Unset: `1em`. */
        gap: 'css',
        /**
         * Narrowest width of a column. It does not move the width at which columns become rows.
         * Unset: `11em`.
         */
        'track-size': 'css',
        /** Width of a quote card in a row. Unset: `18em`. */
        'item-size': 'css',
        /** Padding of the quote card. Unset: `1.25em`. */
        padding: 'css',
        /** Corner of the quote card, and of a bare picture. Unset: `1em`. */
        'border-radius': 'css',
        /** Size of the avatar. Unset: `2.5em`. */
        'avatar-size': 'css',
        /**
         * Degrees of hue between neighbouring cards. `0`: all in the role colour. Unset: `40`.
         */
        'hue-step': 'number',
        /**
         * Colour of the quote marks, the highlights and the drawn avatars. Unset: the role, then the
         * page's text colour.
         */
        'main-color': 'triplet',
        /** Outer margin. Unset: the page's `--margin`, then none. */
        margin: 'css'
    }
} as const satisfies VarTable;
