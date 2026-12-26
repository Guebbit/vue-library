/**
 * @module
 * css-ui's button, as a button, a link, a toggle, or one of a `UiButtonGroup`.
 */
import {
    computed,
    defineComponent,
    h,
    inject,
    type PropType,
    reactive,
    shallowRef,
    type SlotsType,
    toRefs,
    type VNodeChild
} from 'vue';
import { useButtonState, useColorCheck, useMisuseCheck } from '../../composables/index';
import {
    type ChoiceValue,
    type Color,
    drawButtonIcon,
    type LinkRootAttributes,
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicComponent,
    roleClass,
    takesWordsOf,
    type To,
    uiClass,
    type Vars,
    varStyle,
    warn
} from '../../internal/index';
import { buttonGroupKey } from './button-group-context';
import { options, parts, vars } from './UiButton.options';

/** The button as declared: what the API tables read. */
export const UiButtonRaw = defineComponent({
    name: 'UiButton',
    props: {
        /**
         * Fill and border. Unset draws the filled button. `outlined` and `plain` write in the role
         * colour: on a light page prefer `tonal`.
         *
         * @docDefault filled
         */
        variant: {
            type: String as PropType<OptionValue<typeof options, 'variant'>>,
            default: undefined
        },
        /**
         * Size. Unset is the medium size, `md`.
         *
         * @docDefault md
         */
        size: { type: String as PropType<OptionValue<typeof options, 'size'>>, default: undefined },
        /** Corners. Unset keeps css-ui's small corner. In a group set the corner on the group. */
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
         * What makes it react: hover and keyboard focus, being active, or always. Unset: it never
         * reacts.
         */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /** Colour role. Unset takes the colours of the surface. */
        color: { type: String as PropType<Color>, default: undefined },
        /** As wide as it is tall, for one icon. Needs `label`. */
        iconOnly: { type: Boolean, default: false },
        /**
         * A small button in the page's own case, for a tag or a filter. The icon gets its own box.
         */
        chip: { type: Boolean, default: false },
        /** Icon above the text. */
        column: { type: Boolean, default: false },
        /** The whole width of its container. */
        block: { type: Boolean, default: false },
        /**
         * Selected: writes the class `active`, which `animate="active"` answers to. Only a look. A
         * tonal or a grouped button shows it at once. For a toggle use `pressed`.
         */
        active: { type: Boolean, default: false },
        /**
         * Makes it a toggle and writes `aria-pressed`. Seen on a tonal button and with
         * `animate="active"`. Unset: a plain button. Not for links.
         */
        pressed: { type: Boolean, default: undefined },
        /**
         * The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset:
         * not marked.
         */
        current: { type: Boolean, default: undefined },
        /** Cannot be used. A link loses its address and is announced as disabled. */
        disabled: { type: Boolean, default: false },
        /**
         * Working: a ring in place of the content, `aria-busy="true"`, and it cannot be used. The
         * label stays its name.
         */
        loading: { type: Boolean, default: false },
        /** The accessible name, for a button without words. Unset: the text is the name. */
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
        /**
         * What the button is worth in a `UiButtonGroup`; elsewhere the native `value`. Unset in a
         * group: a plain action.
         */
        value: { type: [String, Number] as PropType<ChoiceValue>, default: undefined },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /** The label. */
        default?: () => VNodeChild;
        /**
         * An svg, a picture or an icon component, before the label. It gets css-ui's class by
         * itself. With `chip` it stands in the icon box.
         */
        icon?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        const group = inject(buttonGroupKey, undefined);

        /** The value it stands for in its group; `undefined` for a link, an action, or no group. */
        const memberValue = computed(() =>
            group && (props.href ?? props.to ?? undefined) === undefined
                ? (props.value ?? undefined)
                : undefined
        );

        /** The props, with what the group says where the button says nothing. */
        const own = reactive({
            ...toRefs(props),
            variant: computed(() => props.variant ?? group?.look.variant),
            size: computed(() => props.size ?? group?.look.size),
            animate: computed(() => props.animate ?? group?.look.animate),
            disabled: computed(() => props.disabled || group?.look.disabled === true),
            pressed: computed(() =>
                group && memberValue.value !== undefined
                    ? group.isPressed(memberValue.value)
                    : props.pressed
            )
        });

        const state = useButtonState(own, element, {
            name: 'UiButton',
            pressedIsActive: () => own.animate === 'active'
        });

        useColorCheck('UiButton', element, () => props.color);

        useMisuseCheck(() => {
            if (state.value.root.isLink && (props.value ?? undefined) !== undefined)
                warn(
                    'UiButton',
                    'a link has no `value`. For the link to where the user is, use `current`.'
                );
            if (memberValue.value !== undefined && (props.pressed ?? undefined) !== undefined)
                warn(
                    'UiButton',
                    'in a group the group decides what is pressed: leave out `pressed`, or `value`.'
                );
        });

        /** What it does with `value`: a member answers a press, any other button sends it in a form. */
        const valueAttributes = (isLink: boolean): Record<string, unknown> => {
            const { value } = memberValue;
            // No key without a value: `onClick: undefined` would take the root's own listener away.
            if (group && value !== undefined) return { onClick: () => group.press(value) };
            return isLink || props.value === undefined ? {} : { value: props.value };
        };

        return () => {
            const { root, attrs, isActive } = state.value;
            return h(
                root.tag,
                {
                    ...root.attrs,
                    ...attrs,
                    ...valueAttributes(root.isLink),
                    ...varStyle(vars, props.vars),
                    ref: element,
                    class: uiClass(
                        parts.root,
                        optionClasses(options, { ...own, active: isActive }),
                        roleClass(props.color)
                    )
                },
                [drawButtonIcon(slots.icon?.(), props.chip, parts), slots.default?.()]
            );
        };
    }
});

/** css-ui's button. A native `<button>`, or a link with `href` or `to`. */
export const UiButton = UiButtonRaw as unknown as PublicComponent<
    typeof UiButtonRaw,
    LinkRootAttributes
>;

/** What `UiButton` takes beside the native attributes of a button or a link. */
export type UiButtonProps = OwnProps<typeof UiButtonRaw>;
