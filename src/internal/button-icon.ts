/**
 * @module
 * The icon of css-ui's Button, and of ButtonExpressive, which css-ui builds on it.
 */
import { h, type VNode, type VNodeChild } from 'vue';
import { uiClass } from './classes';
import { hasContent, slotClass } from './slot-class';

/**
 * The icon with css-ui's class; in a chip a box around it, and no class on the icon.
 *
 * @param icon - what the slot `icon` returned
 * @param isChip - whether the button is a chip
 * @param parts - the component's own list of parts
 */
export const drawButtonIcon = (
    icon: VNodeChild | VNode[],
    isChip: boolean,
    parts: Readonly<Record<'icon' | 'image' | 'chipIcon', string>>
): VNodeChild | VNode[] =>
    isChip
        ? hasContent(icon) && h('span', { class: uiClass(parts.chipIcon) }, [icon])
        : slotClass(icon, ({ type }) => (type === 'img' ? parts.image : parts.icon));
