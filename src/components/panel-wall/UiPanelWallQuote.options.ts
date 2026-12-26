/**
 * @module
 * The class of `UiPanelWallQuote`. It has no variables of its own: the card reads the wall's.
 */
import type { OptionTable, PartList } from '../../internal/index';

/** The card has one look. */
export const options = {} as const satisfies OptionTable;

/** Only needed beside a class of the app: css-ui knows the bare element by its tag. */
export const parts = { root: 'panel-wall-quote' } as const satisfies PartList;
