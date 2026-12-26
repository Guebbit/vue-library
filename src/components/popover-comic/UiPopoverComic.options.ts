/**
 * @module
 * What each option of `UiPopoverComic` writes, the classes it always has, and the css-ui variables
 * it offers. Places, looks and parts are `UiPopover`'s: css-ui draws them with the same classes.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';
import { popoverParts, popoverRows } from '../popover/popover-base.options.ts';

/** Every balloon css-ui draws. The one that speaks has no class. */
export const options = {
    ...popoverRows,
    voice: { speech: null, thought: 'popover-comic-thought', shout: 'popover-comic-shout' }
} as const satisfies OptionTable;

/** The balloon and what stands inside it. */
export const parts = { root: 'popover-comic', ...popoverParts } as const satisfies PartList;

/** css-ui's public variables. The private ones of its paper, dots, burst and tail are left out. */
export const vars = {
    prefix: 'popover-comic',
    names: {
        /** Distance between two printed dots. With its unit: `'0px'` for none, not `'0'`. */
        dots: 'css',
        /** How far the printed shadow is shifted, to the right and down. `'0px'` for none. */
        shadow: 'css',
        /** Depth of the puffs of a thought and of the spikes of a shout. */
        edge: 'css',
        /** The outline, in whole pixels. It lies outside the box. */
        'border-width': 'css',
        /** The same line with `variant="outlined"`. */
        'outlined-border-width': 'css',
        /** How far the tail reaches out of the balloon. `'0px'` for none. */
        'arrow-size': 'css',
        /** Distance between the tip of the tail and the button. */
        gap: 'css',
        /** Corners of the speech balloon: each is a little more or less than this. */
        'border-radius': 'css',
        /** Room around the text. A thought and a shout add their `edge`. */
        padding: 'css',
        /** Never wider than this, nor than the screen. */
        'max-width': 'css',
        /** Never taller than this, nor than the room there is: then the text scrolls. */
        'max-height': 'css',
        /** Share of the role in the paper of `variant="tonal"`: a percentage, `'12%'`. */
        'tonal-opacity': 'css',
        /** It bursts out in four thirds of this time and leaves in half. */
        duration: 'css',
        /** Colour of the paper, in place of the role's. */
        'main-color': 'triplet',
        /** Colour of the text and of the outline. */
        'on-main-color': 'triplet',
        /** The second colour: the printed shadow and the strip behind the title. */
        'active-main-color': 'triplet',
        /** Text on that strip. */
        'active-on-main-color': 'triplet'
    }
} as const satisfies VarTable;
