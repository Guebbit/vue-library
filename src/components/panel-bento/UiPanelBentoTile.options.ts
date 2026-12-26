/**
 * @module
 * What each option of `UiPanelBentoTile` writes, and the classes of its parts. The variables are the
 * grid's: css-ui reads them there.
 */
import { animateClasses } from '../../internal/animate-classes.ts';
import type { OptionTable, PartList } from '../../internal/index';

/** Every look css-ui draws. Where the media stands is an order, no class. */
export const options = {
    span: { wide: 'bento-wide', tall: 'bento-tall', large: 'bento-large' },
    animate: { always: animateClasses.always },
    filled: { true: 'bento-filled' },
    active: { true: 'active' },
    disabled: { true: 'disabled' }
} as const satisfies OptionTable;

/** The tile, its three texts, and the box of its media. */
export const parts = {
    root: 'bento-tile',
    overline: 'bento-label',
    title: 'bento-title',
    text: 'bento-text',
    media: 'bento-media'
} as const satisfies PartList;
