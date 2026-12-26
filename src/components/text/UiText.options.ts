/**
 * @module
 * What each option of `UiText` writes, the classes it always has, and the css-ui variables it
 * offers.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList, VarTable } from '../../internal/index';

/** Every look css-ui's Text draws. `as` writes no class, and the side of the icon is its place. */
export const options = {
    animate: {
        hover: animateClasses.hover,
        active: animateClasses.active,
        always: animateClasses.always
    },
    active: { true: 'active' },
    disabled: { true: 'disabled' },
    column: { true: 'text-column' },
    squeeze: { true: 'text-squeeze' }
} as const satisfies OptionTable;

/** The root, and the box the icon stands in. */
export const parts = { root: 'text', icon: 'text-icon' } as const satisfies PartList;

/** css-ui's variables, all of them public. */
export const vars = {
    prefix: 'text',
    names: {
        /** Outer margin. */
        margin: 'css',
        /** Distance between icon and label. Raise it for a large icon, which needs room to turn. */
        gap: 'css',
        /** Turn of the icon at rest: `'10deg'`. */
        rotate: 'css',
        /** Scale of the icon at rest. */
        scale: 'number',
        /** Shift of the icon on x at rest. Engaged it goes back to 0 unless `active-slide-x` is set too. */
        'slide-x': 'css',
        /** Shift of the icon on y at rest. Engaged it goes back to 0 unless `active-slide-y` is set too. */
        'slide-y': 'css',
        /** Turn of the icon while engaged. With `squeeze`, how far it flattens. */
        'active-rotate': 'css',
        /** Scale of the icon while engaged. */
        'active-scale': 'number',
        /** Shift of the icon on x while engaged. */
        'active-slide-x': 'css',
        /** Shift of the icon on y while engaged. */
        'active-slide-y': 'css',
        /** Time the icon takes to move. */
        duration: 'css',
        /** Colour of the icon. The label keeps the colour of its place. */
        'main-color': 'triplet',
        /** Colour of the icon while engaged. */
        'active-main-color': 'triplet',
        /** Opacity of the icon's colour. */
        'main-color-opacity': 'number',
        /** Opacity of the icon's colour while engaged. */
        'active-main-color-opacity': 'number',
        /** Inner padding. */
        padding: 'css',
        /** Corner radius. */
        'border-radius': 'css',
        /** Border width. It also needs a `border-style` of your own. */
        'border-width': 'css',
        /** Colour of the border. Unset takes the icon's colour. */
        'border-color': 'triplet',
        /** Opacity of the border's colour. */
        'border-color-opacity': 'number'
    }
} as const satisfies VarTable;
