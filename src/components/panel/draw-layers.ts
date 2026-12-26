/**
 * @module
 * What lies behind the content of css-ui's Panel, and of a panel css-ui builds on it: the scrim and
 * the layers of media. The one file of this folder, beside its options, that another panel may import.
 */
import { h, type VNode, type VNodeChild } from 'vue';
import { type ImageSource, slotClass, uiClass } from '../../internal/index';
import { panelParts, type panelRows } from './panel-base.options';

/** The words of `overlay`. */
type OverlayWord = keyof (typeof panelRows)['overlay'];

/** The props of a panel that draw its layers. */
interface LayerProps {
    readonly overlay?: boolean | OverlayWord;
    readonly image?: ImageSource;
}

/**
 * The scrim, the picture, and what the app puts behind the content, each always in its own place.
 *
 * @param props - the panel's props
 * @param media - what the slot `media` returned: each top element becomes a layer
 * @param page - a layer that is already drawn, between the picture and the media
 *
 * @example [...drawLayers(props, slots.media?.()), <div class={uiClass(parts.content)}>{content}</div>]
 */
export const drawLayers = (
    { overlay, image }: LayerProps,
    media: VNodeChild | VNode[],
    page?: VNodeChild
): VNodeChild[] => [
    overlay && h('div', { class: uiClass(panelParts.overlay) }),
    image && h('img', { ...image, class: uiClass(panelParts.background) }),
    page,
    slotClass(media, panelParts.background)
];

/** `overlay` as the option table takes it: `true` draws the scrim and writes no class. */
export const overlayWord = (overlay: LayerProps['overlay']): OverlayWord | undefined =>
    overlay === 'gradient' ? overlay : undefined;
