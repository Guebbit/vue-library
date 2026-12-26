/**
 * @module
 * What each option of `UiCardPricing` writes, the classes of its parts, and the css-ui variables that
 * change something in it.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';
import { cardParts, cardRows } from '../card/card-base.options.ts';

/** Pricing's own two, then the looks it shares with Card. */
export const options = {
    featured: { true: 'card-pricing-featured' },
    layout: { column: null, wide: 'card-pricing-wide' },
    variant: cardRows.variant,
    elevation: { elevated: cardRows.elevation.elevated },
    shape: cardRows.shape,
    blurred: cardRows.blurred,
    border: cardRows.border,
    animate: cardRows.animate,
    active: cardRows.active,
    disabled: cardRows.disabled
} as const satisfies OptionTable;

/** The root and everything a plan is made of. `aside` is the price box of a wide plan. */
export const parts = {
    root: 'card-pricing',
    header: cardParts.header,
    content: cardParts.content,
    badge: 'card-pricing-label',
    title: cardParts.title,
    subtitle: cardParts.subtitle,
    price: 'card-price',
    currency: 'card-currency',
    period: 'card-period',
    features: 'card-pricing-features',
    aside: 'card-pricing-aside',
    actions: cardParts.actions,
    footer: cardParts.footer
} as const satisfies PartList;

/** Written out, not spread: many of Card's names belong to parts a plan does not draw. */
export const vars = {
    prefix: 'card-pricing',
    names: {
        /** Padding at the card's edge. Half of it lies between two sections. */
        padding: 'css',
        /** Corner radius. The pictures follow. */
        'border-radius': 'css',
        /** Corner radius with `shape="rounded"`. */
        'rounded-border-radius': 'css',
        /** Width of the `border` lines; `outlined` takes half of it. Always with a unit: `0px`, not `0`. */
        'border-width': 'css',
        /** Time of every transition. */
        duration: 'css',
        /** Outer margin. */
        margin: 'css',
        /** Font size of the price. Unset: `3em`, and `5em` with `variant="transparent"`. */
        'price-size': 'css',
        /** Colour of the price. Unset: the text colour of the plan. */
        'price-color': 'triplet',
        /** The same while engaged. Unset: the resting one. */
        'active-price-color': 'triplet',
        /** Opacity of `price-color`, from 0 to 1. */
        'price-color-opacity': 'number',
        /** The same while engaged. Unset: the resting one. */
        'active-price-color-opacity': 'number',
        /** Accent of a plan: ticks, badge, band, price box and the role of its buttons. On a `featured` plan, the fill. Set `on-main-color` with it. Unset: the role, then the page's text colour. */
        'main-color': 'triplet',
        /** What is written on the accent. On a `featured` plan, its text. Unset: the role's, then the page's surface. */
        'on-main-color': 'triplet',
        /** Accent and line of the engaged plan; the fill of an engaged `featured` one. Unset: the resting one. */
        'active-main-color': 'triplet',
        /** What is written on the engaged accent. Unset: the resting one. */
        'active-on-main-color': 'triplet',
        /** Line around a quiet plan at rest. Unset: the page's `--border-color`, then a faint share of the text colour. */
        'border-color': 'triplet',
        /** Title and subtitle. */
        'title-color': 'triplet',
        /** The same while engaged. Unset: the resting colour. */
        'active-title-color': 'triplet',
        /** Fill of the header. */
        'header-color': 'triplet',
        /** Text of the header. */
        'on-header-color': 'triplet',
        /** Fill of the header while engaged. Unset: the resting colour. */
        'active-header-color': 'triplet',
        /** Text of the header while engaged. Unset: the resting colour. */
        'active-on-header-color': 'triplet',
        /** Fill of the footer. */
        'footer-color': 'triplet',
        /** Text of the footer. */
        'on-footer-color': 'triplet',
        /** Fill of the footer while engaged. Unset: the resting colour. */
        'active-footer-color': 'triplet',
        /** Text of the footer while engaged. Unset: the resting colour. */
        'active-on-footer-color': 'triplet',
        /** Opacity of the fill of a `featured` plan, from 0 to 1. */
        'main-color-opacity': 'number',
        /** Opacity of the text of a `featured` plan, from 0 to 1. */
        'on-main-color-opacity': 'number',
        /** The same while engaged. Unset: the resting one. */
        'active-main-color-opacity': 'number',
        /** The same while engaged. Unset: the resting one. */
        'active-on-main-color-opacity': 'number',
        /** Opacity of the line of `outlined`, from 0 to 1. */
        'border-color-opacity': 'number',
        /** Opacity of `title-color`, from 0 to 1. */
        'title-color-opacity': 'number',
        /** Opacity of `active-title-color`, from 0 to 1. Unset: the resting opacity. */
        'active-title-color-opacity': 'number',
        /** Opacity of `header-color`, from 0 to 1. */
        'header-color-opacity': 'number',
        /** Opacity of `on-header-color`, from 0 to 1. */
        'on-header-color-opacity': 'number',
        /** Opacity of `active-header-color`, from 0 to 1. Unset: the resting opacity. */
        'active-header-color-opacity': 'number',
        /** Opacity of `active-on-header-color`, from 0 to 1. Unset: the resting opacity. */
        'active-on-header-color-opacity': 'number',
        /** Opacity of `footer-color`, from 0 to 1. */
        'footer-color-opacity': 'number',
        /** Opacity of `on-footer-color`, from 0 to 1. */
        'on-footer-color-opacity': 'number',
        /** Opacity of `active-footer-color`, from 0 to 1. Unset: the resting opacity. */
        'active-footer-color-opacity': 'number',
        /** Opacity of `active-on-footer-color`, from 0 to 1. Unset: the resting opacity. */
        'active-on-footer-color-opacity': 'number'
    }
} as const satisfies VarTable;
