/**
 * @module
 * The items of `UiPanelStrips`: one type for each mode. What another mode needs is `never`, so a
 * list of the wrong kind is an error, a ready-made one too.
 */
import type { ChoiceValue, ImageSource, To } from '../../internal/index';

/** What every strip may show. */
interface StripFields {
    /** One line: upright in a closed strip, flat in the open one. */
    title: string;
    /** Smaller text, seen while the strip is open. */
    text?: string;
    /** A number or a short word at the head of the strip. Hidden from screen readers. */
    mark?: string;
    /** The picture. */
    image?: ImageSource;
}

/** A strip that is only text and picture. */
export interface UiPanelStripsPlainItem extends StripFields {
    /** Open at rest. */
    active?: boolean;
    href?: never;
    to?: never;
    current?: never;
    value?: never;
    disabled?: never;
}

/** A strip that is a link: `href` or `to`, one of them. */
export type UiPanelStripsLinkItem = StripFields & {
    /** Open at rest. Only a look. */
    active?: boolean;
    /** The open page: its strip is open. Unset: with `to`, the router says it. */
    current?: boolean;
    /** The link is off. */
    disabled?: boolean;
    value?: never;
} & ({ href: string; to?: To } | { to: To; href?: undefined });

/** A strip that is one choice of several. */
export interface UiPanelStripsChoiceItem<T extends ChoiceValue = ChoiceValue> extends StripFields {
    /** What `v-model` holds while this strip is chosen, and what a form sends. */
    value: T;
    /** It cannot be chosen. */
    disabled?: boolean;
    active?: never;
    href?: never;
    to?: never;
    current?: never;
}

/** One strip, of any mode. */
export type UiPanelStripsItem<T extends ChoiceValue = ChoiceValue> =
    UiPanelStripsPlainItem | UiPanelStripsLinkItem | UiPanelStripsChoiceItem<T>;
