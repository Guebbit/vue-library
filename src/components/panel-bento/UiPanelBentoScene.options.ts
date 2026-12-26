/**
 * @module
 * What `kind` of `UiPanelBentoScene` writes, and the class of its root.
 */
import type { OptionTable, PartList } from '../../internal/index';

/** css-ui's five drawings. */
export const options = {
    kind: {
        bars: 'bento-scene-bars',
        orbit: 'bento-scene-orbit',
        chat: 'bento-scene-chat',
        line: 'bento-scene-line',
        toggles: 'bento-scene-toggles'
    }
} as const satisfies OptionTable;

/** The box of the drawing. */
export const parts = { root: 'bento-scene' } as const satisfies PartList;
