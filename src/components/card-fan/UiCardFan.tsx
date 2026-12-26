/**
 * @module
 * css-ui's hand of cards: a list drawn from data, each card on an arc, the one under the pointer or
 * with the keyboard focus on top. The slot `item` draws another card.
 */
import {
    defineComponent,
    type HTMLAttributes,
    type PropType,
    shallowRef,
    type SlotsType,
    type VNodeChild
} from 'vue';
import type { UiCardFanProps } from '../../generated/props';
import { useColorCheck } from '../../composables/index';
import {
    type Color,
    type GenericInstance,
    type ItemKey,
    optionClasses,
    type OwnProps,
    type PublicProps,
    roleClass,
    uiClass,
    type Vars,
    varStyle
} from '../../internal/index';
import type { UiCardFanItem } from './fan-item';
import { type FanItemScope, FanSlot } from './FanSlot';
import { options, parts, vars } from './UiCardFan.options';

/** The fan as declared: what the API tables read. */
export const UiCardFanRaw = defineComponent({
    name: 'UiCardFan',
    props: {
        /**
         * The cards, first to last: three to seven look best.
         *
         * @docType readonly T[], each a UiCardFanItem
         */
        items: { type: Array as PropType<readonly UiCardFanItem[]>, required: true },
        /** Name of the list for screen readers. Unset: it has none, so give one. */
        label: { type: String, default: undefined },
        /**
         * A pile that opens when the pointer or the keyboard is in it. Not seen on touch and in a
         * narrow fan.
         */
        closed: { type: Boolean, default: false },
        /**
         * No card rises and the links of the cards are off; a closed deck lies open. The covered
         * parts cannot be read then. In the slot `item` pass it on to your card.
         */
        disabled: { type: Boolean, default: false },
        /** Colour role of the built-in faces. Unset: the page's surface and text. */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * The key of an item, for lists that change their order. Unset: its place in the list.
         *
         * @docType (item: T, index: number) => string | number
         */
        itemKey: {
            type: Function as PropType<(item: UiCardFanItem, index: number) => string | number>,
            default: undefined
        },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /**
         * Another card for each item: one element, without `<li>`. `active`: this card is up.
         * `current`: its page is open. `disabled`: the fan is. Give the last two to your card.
         * Empty for one item: the built-in face.
         */
        item?: (scope: FanItemScope) => VNodeChild;
    }>,
    setup(props, { slots }) {
        const root = shallowRef<HTMLElement | null>(null);

        useColorCheck('UiCardFan', root, () => props.color);

        return () => {
            // Data that is not there yet, the list or one of its cards, draws nothing.
            const items = (props.items as readonly (UiCardFanItem | null)[] | null) ?? [];
            return (
                <ul
                    ref={root}
                    class={uiClass(
                        parts.root,
                        optionClasses(options, props),
                        roleClass(props.color)
                    )}
                    aria-label={props.label?.trim() ? props.label : undefined}
                    {...varStyle(vars, props.vars)}
                >
                    {items.map(
                        (item, index) =>
                            item && (
                                <FanSlot
                                    key={props.itemKey?.(item, index) ?? index}
                                    item={item}
                                    index={index}
                                    href={item.href}
                                    to={item.to}
                                    current={item.current}
                                    disabled={props.disabled}
                                    v-slots={slots}
                                />
                            )
                    )}
                </ul>
            );
        };
    }
});

/** The props of `UiCardFan`. `T` is the type of its items. */
export type UiCardFanOwnProps<T extends UiCardFanItem = UiCardFanItem> = Omit<
    OwnProps<typeof UiCardFanRaw>,
    'items' | 'itemKey'
> & {
    /** The cards, first to last: three to seven look best. */
    items: readonly T[];
    /** The key of an item, for lists that change their order. Unset: its place in the list. */
    itemKey?: ItemKey<T, UiCardFanItem, T>;
};

/** Its slots, with the app's own item. */
export interface UiCardFanSlots<T extends UiCardFanItem> {
    /**
     * Another card for each item: one element, without `<li>`. `active`: this card is up.
     * `current`: its page is open. `disabled`: the fan is. Give the last two to your card. Empty for
     * one item: the built-in face.
     */
    item?: (scope: FanItemScope<T>) => VNodeChild;
}

/** It has no events of its own: Vue's type for that. */
export type UiCardFanEmit = InstanceType<typeof UiCardFanRaw>['$emit'];

/** css-ui's hand of cards, on a `<ul>`. */
export const UiCardFan = UiCardFanRaw as unknown as new <T extends UiCardFanItem>(
    props: PublicProps<UiCardFanProps<T>, UiCardFanSlots<T>, HTMLAttributes>
) => GenericInstance<UiCardFanProps<T>, UiCardFanSlots<T>, UiCardFanEmit, HTMLAttributes>;
