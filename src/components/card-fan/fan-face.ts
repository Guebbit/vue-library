/**
 * @module
 * css-ui's own face of a card in the fan: the only place that draws it, for `UiCardFanCard` and for
 * the items of `UiCardFan`.
 */
import { h, type Ref, type VNode, type VNodeChild } from 'vue';
import {
    inPlaces,
    hasContent,
    type ImageSource,
    type RootState,
    slotClass,
    uiClass
} from '../../internal/index';
import { parts } from './UiCardFanCard.options';

/** The words and the picture of a face. */
interface Face {
    title?: string;
    text?: string;
    image?: ImageSource;
}

/** What only `UiCardFanCard` adds. */
interface FaceExtras {
    element?: Ref<HTMLElement | null>;
    /** The slot in place of the picture. */
    media?: VNodeChild;
    /** What stands after the text. */
    rest?: VNodeChild;
}

/** The picture, from edge to edge at the top. */
const drawPicture = (image: ImageSource | null | undefined): VNodeChild =>
    image && h('img', { ...image, class: uiClass(parts.media) });

/**
 * Draws a face.
 *
 * @param root - what `useRoot` decided: a link, or a plain element
 * @param face - title, text and picture; an empty one is left out
 * @param extras - what the app put in the slots of `UiCardFanCard`
 *
 * @example fanFace(root.value, item)
 */
export const fanFace = (
    root: RootState,
    face: Face,
    { element, media, rest }: FaceExtras = {}
): VNode =>
    h(
        root.tag,
        { ...root.attrs, ref: element, class: uiClass(parts.root) },
        inPlaces([
            hasContent(media) ? slotClass(media, parts.media) : drawPicture(face.image),
            hasContent(face.title) && h('strong', { class: uiClass(parts.title) }, face.title),
            hasContent(face.text) && h('span', { class: uiClass(parts.text) }, face.text),
            rest
        ])
    );
