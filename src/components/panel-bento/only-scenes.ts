/**
 * @module
 * Whether the media of a tile only decorates.
 */
import { Fragment, isVNode, type VNodeChild } from 'vue';
import { hasContent } from '../../internal/index';
import { UiPanelBentoSceneRaw } from './UiPanelBentoScene';

/** The pieces that draw something, without the lists and fragments of `v-for` and `v-if`. */
const piecesOf = (content: VNodeChild): VNodeChild[] => {
    if (Array.isArray(content)) return content.flatMap((child) => piecesOf(child));
    if (isVNode(content) && content.type === Fragment)
        return piecesOf(content.children as VNodeChild);
    return hasContent(content) ? [content] : [];
};

/**
 * `true` when all there is are `UiPanelBentoScene`s: screen readers then skip the box, as css-ui asks.
 * A picture or a text beside a scene speaks for itself.
 *
 * @example <div aria-hidden={isOnlyScenes(media) ? 'true' : undefined}>{media}</div>
 */
export const isOnlyScenes = (content: VNodeChild): boolean => {
    const pieces = piecesOf(content);
    return (
        pieces.length > 0 &&
        pieces.every((piece) => isVNode(piece) && piece.type === UiPanelBentoSceneRaw)
    );
};
