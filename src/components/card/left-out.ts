/**
 * @module
 * The classes of css-ui's `card` no prop writes, and what to use instead.
 */

/** Class, then the reason. */
export const leftOut = {
    'card-container':
        'a part of a card with its own background: write it on your element in the slot `root`',
    'card-has-overlay':
        'the prop `overlay` darkens the whole card; for one box write this class and an empty `card-overlay` element in the slot `root`',
    'card-divider': 'write it on your own `<hr>` in the default slot',
    'card-icon-xs': 'write it on your own icon in a slot',
    'card-icon-sm': 'write it on your own icon in a slot',
    'card-icon-lg': 'write it on your own icon in a slot',
    'card-icon-xl': 'write it on your own icon in a slot',
    'card-section-start': '`actionsAlign="start"` looks the same without it'
};
