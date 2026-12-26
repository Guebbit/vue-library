/**
 * @module
 * A price as css-ui draws it: the currency and the figure, each in an element of its own.
 */
import { numberParts } from '../../internal/index';

/** Where the currency stands: before the figure, or after it. */
export type CurrencyPlacement = 'start' | 'end';

/** A price, ready to be drawn. */
export interface PricePieces {
    /** The sign, or the text of the app. */
    currency?: string;
    /** `undefined` when there is no price, or none that can be written. */
    figure?: string;
    /** Whether the currency follows the figure. */
    isCurrencyAfter: boolean;
}

/** What `Intl` takes for a currency: three capital letters. */
const CURRENCY_CODE = /^[A-Z]{3}$/;

/**
 * Splits a price. A number is written by its language, with the sign and the side of a currency
 * code; a whole one has no decimals. A text, and a currency that is no code, stay as they are.
 *
 * @param price - the figure; `''`, `null`, `NaN` and infinite are no price
 * @param currency - a code (`EUR`) or a text (`€`)
 * @param placement - the side; it wins over the language
 * @param locale - unset is `en`
 *
 * @example pricePieces(29, 'EUR', undefined, 'it') // { currency: '€', figure: '29', isCurrencyAfter: true }
 */
export const pricePieces = (
    price: number | string | null | undefined,
    currency?: string,
    placement?: CurrencyPlacement,
    locale?: string
): PricePieces => {
    const asGiven = { currency, isCurrencyAfter: placement === 'end' };
    if (typeof price !== 'number') return { ...asGiven, figure: price || undefined };
    if (!Number.isFinite(price)) return asGiven;

    const isCode = CURRENCY_CODE.test(currency ?? '');
    const pieces = numberParts(
        price,
        {
            locale: locale ?? undefined,
            ...(isCode && { style: 'currency', currency }),
            // Both, or a whole number keeps the two decimals of its currency.
            ...(Number.isInteger(price) && { minimumFractionDigits: 0, maximumFractionDigits: 0 })
        },
        'UiCardPricing'
    );
    // The space between sign and figure is css-ui's, so the language's own is dropped.
    const figure = pieces
        .filter(({ type }) => type !== 'currency' && type !== 'literal')
        .map(({ value }) => value)
        .join('');
    if (!isCode) return { ...asGiven, figure };

    const signAt = pieces.findIndex(({ type }) => type === 'currency');
    const isSignLast = signAt > pieces.findIndex(({ type }) => type === 'integer');
    return {
        currency: pieces[signAt]?.value ?? currency,
        figure,
        isCurrencyAfter: placement ? placement === 'end' : isSignLast
    };
};
