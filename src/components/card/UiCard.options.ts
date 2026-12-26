/**
 * @module
 * What each option of `UiCard` writes, the classes of its parts, and the css-ui variables it
 * offers: the shared tables of all cards, and what only css-ui's own Card has.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';
import { cardParts, cardRows, cardVars } from './card-base.options.ts';

/** Every look css-ui's Card draws. */
export const options = {
    ...cardRows,
    variant: { ...cardRows.variant, tonal: 'card-tonal' },
    mediaZoom: { true: 'card-media-zoom' }
} as const satisfies OptionTable;

/** The root, and the parts this component draws itself. */
export const parts = {
    root: 'card',
    header: cardParts.header,
    content: cardParts.content,
    footer: cardParts.footer,
    actions: cardParts.actions,
    title: cardParts.title,
    subtitle: cardParts.subtitle,
    icon: cardParts.icon,
    media: cardParts.media,
    background: cardParts.background,
    alert: cardParts.alert,
    corner: cardParts.corner,
    showOnActive: cardParts.showOnActive
} as const satisfies PartList;

/** The variables of every card, and the two of `variant="tonal"`. */
export const vars = {
    prefix: 'card',
    names: {
        ...cardVars.names,
        /** Share of the role in the fill of `tonal`: a percentage, `12%`. */
        'tonal-opacity': 'css',
        /** The same while engaged: `24%`. */
        'active-tonal-opacity': 'css'
    }
} as const satisfies VarTable;
