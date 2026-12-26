/**
 * @module
 * The rows and parts every component built on css-ui's popover shares. Import it from an options
 * file only, with the `.ts` ending.
 */
import type { OptionTable, PartList } from '../../internal/index';

/** The place beside the button, and the look of the box. A component takes the rows css-ui draws. */
export const popoverRows = {
    placement: {
        bottom: null,
        top: 'popover-top',
        start: 'popover-start',
        end: 'popover-end'
    },
    align: { center: null, start: 'popover-align-start', end: 'popover-align-end' },
    variant: { filled: null, outlined: 'popover-outlined', tonal: 'popover-tonal' },
    tooltip: { true: 'popover-tooltip' }
} as const satisfies OptionTable;

/** What stands inside the box. */
export const popoverParts = {
    title: 'popover-header',
    content: 'popover-content',
    footer: 'popover-footer'
} as const satisfies PartList;
