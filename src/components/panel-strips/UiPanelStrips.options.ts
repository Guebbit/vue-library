/**
 * @module
 * What each option of `UiPanelStrips` writes, the classes of its parts, and the css-ui variables it
 * offers.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Every look css-ui draws. */
export const options = {
    shape: { straight: null, slanted: 'panel-strips-slanted', rounded: 'panel-strips-rounded' },
    animate: { hover: animateClasses.hover },
    disabled: { true: 'disabled' }
} as const satisfies OptionTable;

/** The gallery, one strip, and what stands in it. */
export const parts = {
    root: 'panel-strips',
    item: 'strips-item',
    active: 'active',
    input: 'strips-input',
    media: 'strips-media',
    mark: 'strips-mark',
    content: 'strips-content',
    title: 'strips-title',
    text: 'strips-caption'
} as const satisfies PartList;

/** css-ui's public variables. The width under which strips become bands is a Sass setting. */
export const vars = {
    prefix: 'panel-strips',
    names: {
        /** Height of the strips. They grow when a caption needs more. */
        'min-height': 'css',
        /** Width of the open strip, counted in closed strips. */
        grow: 'number',
        /** Space between two strips. Always with a unit: `0px`, not `0`. */
        gap: 'css',
        /** Corner of the whole gallery. */
        'border-radius': 'css',
        /** Corner of each strip. */
        'strip-radius': 'css',
        /** Space around the title and the caption. */
        padding: 'css',
        /** Time a strip takes to open. */
        duration: 'css',
        /** Size of the title. */
        'title-size': 'css',
        /**
         * The longest upright title, in the title's own `em`. A longer one ends in an ellipsis.
         */
        'title-length': 'css',
        /**
         * How much colour a closed strip loses: `1` leaves one colour, `0` leaves the picture as it
         * is.
         */
        muted: 'number',
        /** With `shape="slanted"`: how far the top of a strip leans. With a unit. */
        slant: 'css',
        /** Height of the open band, when the gallery is narrow and stacked. */
        'band-height': 'css',
        /** Colour of the dark layer under the texts. */
        'overlay-color': 'triplet',
        /** Strength of that layer, from 0 to 1. */
        'overlay-opacity': 'number',
        /** Colour of the texts. */
        'on-overlay-color': 'triplet',
        /**
         * Tint of the closed strips, and the line over the caption. Unset: the role's, else grey and
         * the text colour.
         */
        'main-color': 'triplet',
        /**
         * That line while the strip is open under the pointer or the focus. Unset: the role's, else
         * the colour at rest.
         */
        'active-main-color': 'triplet',
        /** Outer margin. */
        margin: 'css'
    }
} as const satisfies VarTable;
