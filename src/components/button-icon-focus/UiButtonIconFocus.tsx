/**
 * @module
 * css-ui's button whose label slides out while its icon grows to fill it.
 */
import {
    defineComponent,
    h,
    type PropType,
    shallowRef,
    type SlotsType,
    type VNodeChild
} from 'vue';
import { useButtonState, useColorCheck, useMisuseCheck } from '../../composables/index';
import {
    type Color,
    hasContent,
    type LinkRootAttributes,
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicComponent,
    roleClass,
    slotClass,
    takesWordsOf,
    type To,
    uiClass,
    type Vars,
    varStyle,
    warn
} from '../../internal/index';
import { options, parts, vars } from './UiButtonIconFocus.options';

/** The button as declared: what the API tables read. */
export const UiButtonIconFocusRaw = defineComponent({
    name: 'UiButtonIconFocus',
    props: {
        /**
         * Fill and border. Unset draws the filled button.
         *
         * @docDefault filled
         */
        variant: {
            type: String as PropType<OptionValue<typeof options, 'variant'>>,
            default: undefined
        },
        /**
         * Size of text, icon and padding. Unset is the medium size, `md`.
         *
         * @docDefault md
         */
        size: { type: String as PropType<OptionValue<typeof options, 'size'>>, default: undefined },
        /** Corners. `circular` draws a pill here. Unset keeps css-ui's small corner. */
        shape: {
            type: String as PropType<OptionValue<typeof options, 'shape'>>,
            default: undefined
        },
        /** Shadow: none or stronger. Unset keeps the normal one. */
        elevation: {
            type: String as PropType<OptionValue<typeof options, 'elevation'>>,
            default: undefined
        },
        /**
         * The icon before or after the label: `start` for a "back" beside a "next". Unset is `end`.
         * Right-to-left pages mirror it.
         *
         * @docDefault end
         */
        iconPlacement: {
            type: String as PropType<OptionValue<typeof options, 'iconPlacement'>>,
            default: undefined
        },
        /** A small button in the page's own case and weight. */
        chip: { type: Boolean, default: false },
        /**
         * When the label slides out and the icon grows: on hover and keyboard focus, while the
         * button is active, or always. Unset: never.
         */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /** Colour role. Unset takes the colours of the surface. */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * Selected: writes the class `active`, which `animate="active"` answers to. Only a look.
         * The label is then out of sight. For a toggle use `pressed`.
         */
        active: { type: Boolean, default: false },
        /**
         * Makes it a toggle and writes `aria-pressed`. Seen only with `animate="active"`. Unset: a
         * plain button. Not for links.
         */
        pressed: { type: Boolean, default: undefined },
        /**
         * The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset:
         * not marked.
         */
        current: { type: Boolean, default: undefined },
        /** Cannot be used. A link loses its address and is announced as disabled. */
        disabled: { type: Boolean, default: false },
        /** The accessible name, in place of the label's text. Start it with that text. */
        label: { type: String, default: undefined },
        /** Makes it a link. */
        href: { type: String, default: undefined },
        /**
         * Router address: makes it a link. Wins over `href`.
         *
         * @docType string | RouteLocationRaw
         */
        to: { type: [String, Object] as PropType<To> },
        /**
         * Unset is `button`, so in a form write `submit`. Not used on a link.
         *
         * @docDefault button
         */
        type: { type: String as PropType<'button' | 'submit' | 'reset'>, default: undefined },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /**
         * The label. It slides out while engaged, and a screen reader still reads it: always give
         * one.
         */
        default?: () => VNodeChild;
        /**
         * The svg, picture or icon component that grows. Needed. It gets css-ui's class by itself; a
         * picture keeps its size. Hide it from screen readers (`aria-hidden="true"`, `alt=""`)
         * unless it says more than the label.
         */
        icon?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        const state = useButtonState(props, element, {
            name: 'UiButtonIconFocus',
            pressedIsActive: () => props.animate === 'active'
        });

        useColorCheck('UiButtonIconFocus', element, () => props.color);

        /** Whether the last render had no icon. */
        let iconIsEmpty = false;

        // Without an icon the engaged button is blank.
        useMisuseCheck(() => {
            if (iconIsEmpty)
                warn(
                    'UiButtonIconFocus',
                    'the slot `icon` is empty: engaged, the button shows nothing. For a label alone use `UiButton`.'
                );
        });

        return () => {
            const { root, attrs, isActive } = state.value;
            const icon = slots.icon?.();
            iconIsEmpty = !hasContent(icon);
            return h(
                root.tag,
                {
                    ...root.attrs,
                    ...attrs,
                    ...varStyle(vars, props.vars),
                    ref: element,
                    class: uiClass(
                        parts.root,
                        optionClasses(options, { ...props, active: isActive }),
                        roleClass(props.color)
                    )
                },
                // Always both, the label first: css-ui counts them.
                [
                    h('span', [slots.default?.()]),
                    h('span', [
                        slotClass(icon, ({ type }) => (type === 'img' ? parts.image : parts.icon))
                    ])
                ]
            );
        };
    }
});

/** css-ui's button with a growing icon. A native `<button>`, or a link with `href` or `to`. */
export const UiButtonIconFocus = UiButtonIconFocusRaw as unknown as PublicComponent<
    typeof UiButtonIconFocusRaw,
    LinkRootAttributes
>;

/** What `UiButtonIconFocus` takes beside the native attributes of a button or a link. */
export type UiButtonIconFocusProps = OwnProps<typeof UiButtonIconFocusRaw>;
