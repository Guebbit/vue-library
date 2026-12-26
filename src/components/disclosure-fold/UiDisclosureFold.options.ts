/**
 * @module
 * What each option of `UiDisclosureFold` writes, the classes it always has, and the css-ui variables
 * it offers. The words are `UiDisclosure`'s: css-ui draws them with the same classes.
 */
import type { OptionTable, PartList, VarTable } from '../../internal/index';
import {
    options as disclosure,
    parts as disclosureParts
} from '../disclosure/UiDisclosure.options.ts';

/** Every look css-ui's Disclosure Fold draws. The chevron and the filled paper have no class. */
export const options = {
    variant: disclosure.variant,
    sign: disclosure.sign,
    animate: disclosure.animate,
    disabled: disclosure.disabled
} as const satisfies OptionTable;

/** The `<details>`, its title, the element around the sheet, and each panel of it. */
export const parts = {
    root: 'disclosure-fold',
    header: disclosureParts.header,
    content: disclosureParts.content,
    panel: 'disclosure-fold-panel'
} as const satisfies PartList;

/** css-ui's public variables. What its Sass only computes with is left out. */
export const vars = {
    prefix: 'disclosure-fold',
    names: {
        /** Time the whole sheet takes to unfold. It folds back in two thirds of it. */
        unfold: 'css',
        /** How far the hue of the panels turns from the title's, in degrees without a unit: one panel forwards, one not, one back. `0`: one hue. */
        hue: 'number',
        /** How much lighter (under dark text) or darker (under light text) the panels are: a percentage. */
        shade: 'css',
        /** How much narrower the paper gets at a fold that points away. Keep it under `padding`. */
        bend: 'css',
        /** Thickness of the paper: its lower edge, and each folded edge under the title. */
        thickness: 'css',
        /** Room at the sides of the title and around the text of a panel. */
        padding: 'css',
        /** Corner of the title. The panels have sharp ones. */
        'border-radius': 'css',
        /** Line of `variant="outlined"`. */
        'outlined-border-width': 'css',
        /** The sign: any mask image, such as `'url(arrow.svg)'`. Wins over `sign`. */
        sign: 'css',
        /** How far the sign turns when the sheet opens: `'90deg'`. */
        'sign-turn': 'css',
        /** Time of the title: its sign and its folded edges. The sheet has `unfold`. */
        duration: 'css',
        /** Colour of the paper, title and panels, in place of the role's. */
        'main-color': 'triplet',
        /** Text on the paper. */
        'on-main-color': 'triplet',
        /** Colour of the title while it reacts. */
        'active-main-color': 'triplet',
        /** Text and sign of the title while it reacts. */
        'active-on-main-color': 'triplet'
    }
} as const satisfies VarTable;
