/**
 * @module
 * One slot of the fan: the `<li>` css-ui reads the state on, and the one card in it. A component of
 * its own, because each item asks the router for itself.
 */
import { defineComponent, type PropType, shallowRef, type SlotsType, type VNodeChild } from 'vue';
import { useMisuseCheck, useNameCheck, useRoot } from '../../composables/index';
import { classProp, hasContent, type To, warn } from '../../internal/index';
import { fanFace } from './fan-face';
import type { UiCardFanItem } from './fan-item';
import { parts } from './UiCardFan.options';

/** What the slot `item` is told about its card. */
export interface FanItemScope<T extends UiCardFanItem = UiCardFanItem> {
    item: T;
    index: number;
    /** The card is up: the item is `active`, or its page is open. */
    active: boolean;
    /** Its page is open. */
    current: boolean;
    /** The fan is disabled. */
    disabled: boolean;
}

/** One `<li>` of the fan. */
export const FanSlot = defineComponent({
    name: 'FanSlot',
    props: {
        item: { type: Object as PropType<UiCardFanItem>, required: true },
        index: { type: Number, required: true },
        href: { type: String, default: undefined },
        to: { type: [String, Object] as PropType<To> },
        current: { type: Boolean, default: undefined },
        disabled: { type: Boolean, default: false }
    },
    slots: Object as SlotsType<{ item?: (scope: FanItemScope) => VNodeChild }>,
    setup(props, { slots }) {
        const root = useRoot(props, { name: 'UiCardFan', tag: 'div', autoCurrent: true });

        /** The built-in face, `null` while the slot `item` draws the card. */
        const face = shallowRef<HTMLElement | null>(null);

        useNameCheck('UiCardFan', face, root, { remedy: 'give the item a `title`' });

        /** Whether the last render drew the built-in face. */
        let isBuiltIn = false;

        useMisuseCheck(() => {
            if (isBuiltIn && !root.value.isLink)
                warn(
                    'UiCardFan',
                    'an item has neither `href` nor `to`: the keyboard cannot reach its card, which stays half covered. Give one, or draw a card with a link in the slot `item`.'
                );
        });

        return () => {
            const { item, index, disabled } = props;
            const { isCurrent } = root.value;
            const active = item.active === true || isCurrent;
            const own = slots.item?.({ item, index, active, current: isCurrent, disabled });
            isBuiltIn = !hasContent(own);
            return (
                <li {...classProp(active && parts.active)}>
                    {isBuiltIn ? fanFace(root.value, item, { element: face }) : own}
                </li>
            );
        };
    }
});
