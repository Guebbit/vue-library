/**
 * @module
 * What each option of `UiTypographySpecialTitlePart` writes. css-ui sets the variables on the title.
 */
import type { OptionTable, PartList } from '../../internal/index';

/** Every look of a part. */
export const options = {
    enlarge: { true: 'special-title-enlarge' },
    colored: { true: 'special-title-color' },
    highlight: { true: 'special-title-highlight' },
    when: {
        appear: 'special-title-appear-on-active',
        disappear: 'special-title-disappear-on-active'
    }
} as const satisfies OptionTable;

/** None: css-ui gives a part no class of its own. */
export const parts = {} as const satisfies PartList;
