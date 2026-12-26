/**
 * @module
 * What the option of `UiPanelStackSlab` writes, the classes of its parts, and the two css-ui
 * variables a slab may set for itself.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Every look css-ui draws. */
export const options = {
    loose: { true: 'panel-stack-slab-loose' }
} as const satisfies OptionTable;

/** The slab, its text column with what stands in it, and its picture. */
export const parts = {
    root: 'panel-stack-slab',
    body: 'panel-stack-body',
    number: 'panel-stack-number',
    overline: 'panel-stack-label',
    title: 'panel-stack-title',
    text: 'panel-stack-text',
    actions: 'panel-stack-actions',
    link: 'panel-stack-link',
    media: 'panel-stack-media'
} as const satisfies PartList;

/** The colours of one slab. All else is set on the deck. */
export const vars = {
    prefix: 'panel-stack',
    names: {
        /** Fill of this slab, in place of its tone and of `color`. Set it with `on-main-color`. */
        'main-color': 'triplet',
        /** Text of this slab. Set it with `main-color`. */
        'on-main-color': 'triplet'
    }
} as const satisfies VarTable;
