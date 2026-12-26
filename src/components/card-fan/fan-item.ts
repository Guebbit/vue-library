/**
 * @module
 * One card of `UiCardFan` as data.
 */
import type { ImageSource, To } from '../../internal/index';

/** A card of the fan. Fields of your own may stand beside these; the slot `item` gets them all. */
export interface UiCardFanItem {
    /** The title. Always needed, also with the slot `item`. */
    title: string;
    /** Smaller text under the title. */
    text?: string;
    /** Picture at the top, from edge to edge. */
    image?: ImageSource;
    /** Makes the card a link. */
    href?: string;
    /**
     * Router address: makes the card a link. Wins over `href`. The card of the open page is up by
     * itself.
     */
    to?: To;
    /** This card is the open page. Unset follows the router with `to`; `false` never marks it. */
    current?: boolean;
    /** The card is up from the start. Only a look. */
    active?: boolean;
}
