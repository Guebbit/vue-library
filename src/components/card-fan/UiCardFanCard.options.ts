/**
 * @module
 * The classes of css-ui's own face of a card in the fan. It has no options: its looks come from the
 * fan around it.
 */
import type { OptionTable, PartList } from '../../internal/index';

/** None: colour, corner and motion are the fan's. */
export const options = {} as const satisfies OptionTable;

/** The card, its picture and its two texts. */
export const parts = {
    root: 'card-fan-card',
    media: 'card-fan-media',
    title: 'card-fan-title',
    text: 'card-fan-text'
} as const satisfies PartList;
