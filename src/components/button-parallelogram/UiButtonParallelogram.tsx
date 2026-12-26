/**
 * @module
 * css-ui's button on a skewed shape, which tilts the other way while engaged.
 */
import {
    defineComponent,
    h,
    type PropType,
    shallowRef,
    type SlotsType,
    type VNodeChild
} from 'vue';
import { useButtonState, useColorCheck } from '../../composables/index';
import {
    type Color,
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
    varStyle
} from '../../internal/index';
import { options, parts, vars } from './UiButtonParallelogram.options';

/** The button as declared: what the API tables read. */
export const UiButtonParallelogramRaw = defineComponent({
    name: 'UiButtonParallelogram',
    props: {
        /**
         * When the shape tilts to the other side and takes the second colour: on hover and keyboard
         * focus, while it is active, or always. Unset: it does not move.
         */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /**
         * When the two ends of the shape differ in colour from its middle: the same three words, on
         * their own or beside `animate`. With a `color`, that role needs an active colour, or
         * nothing shows. Unset: one colour.
         */
        ends: {
            type: String as PropType<OptionValue<typeof options, 'ends'>>,
            default: undefined
        },
        /**
         * Colour role of the shape. The label keeps the colour of the text around it. Unset: a light
         * tint of that text colour.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * Selected: writes the class `active`, which `animate="active"` answers to. Only a look.
         * `ends="active"` answers to it too. For a toggle use `pressed`.
         */
        active: { type: Boolean, default: false },
        /**
         * Makes it a toggle and writes `aria-pressed`. Seen only with `animate="active"` or
         * `ends="active"`. Unset: a plain button. Not for links.
         */
        pressed: { type: Boolean, default: undefined },
        /**
         * The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset:
         * not marked.
         */
        current: { type: Boolean, default: undefined },
        /** Cannot be used. A link loses its address and is announced as disabled. */
        disabled: { type: Boolean, default: false },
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
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /** The label. */
        default?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        const state = useButtonState(props, element, {
            name: 'UiButtonParallelogram',
            pressedIsActive: () => props.animate === 'active' || props.ends === 'active'
        });

        useColorCheck('UiButtonParallelogram', element, () => props.color);

        return () => {
            const { root, attrs, isActive } = state.value;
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
                [slots.default?.()]
            );
        };
    }
});

/** css-ui's parallelogram button. A native `<button>`, or a link with `href` or `to`. */
export const UiButtonParallelogram = UiButtonParallelogramRaw as unknown as PublicComponent<
    typeof UiButtonParallelogramRaw,
    LinkRootAttributes
>;

/** What `UiButtonParallelogram` takes beside the native attributes of a button or a link. */
export type UiButtonParallelogramProps = OwnProps<typeof UiButtonParallelogramRaw>;
