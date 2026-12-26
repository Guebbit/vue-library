/**
 * @module
 * css-ui's dot with a halo that pulses. Decoration, hidden from screen readers: the status is
 * written beside it.
 */
import { defineComponent, type HTMLAttributes, type PropType, shallowRef } from 'vue';
import { useColorCheck } from '../../composables/index';
import {
    type Color,
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicComponent,
    roleClass,
    takesWordsOf,
    uiClass,
    type Vars,
    varStyle
} from '../../internal/index';
import { options, parts, vars } from './UiAnimationStatusCircle.options';

/** The component as declared: what the API tables read. */
export const UiAnimationStatusCircleRaw = defineComponent({
    name: 'UiAnimationStatusCircle',
    props: {
        /**
         * `outlined` is a hollow dot without a halo, for "offline" or "nobody": a sign that does
         * not need colour. Unset: the full dot, `filled`.
         *
         * @docDefault filled
         */
        variant: {
            type: String as PropType<OptionValue<typeof options, 'variant'>>,
            default: undefined
        },
        /**
         * Unset: stands still. `hover`: pulses while the pointer is on the dot itself, never on a
         * touch screen. `active`: only while `active` is set. `always`: without end. `once`: one
         * pulse, then it keeps the engaged colour.
         *
         * @docDefault still
         */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /**
         * Selected: writes the class `active`, which `animate="active"` answers to. Only a look.
         */
        active: { type: Boolean, default: false },
        /** Faded and still, whatever `animate` says. Unset: normal. */
        disabled: { type: Boolean, default: false },
        /**
         * Colour role of the dot and its halo. Unset: the role of an element around it, else the
         * page's text colour.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    setup(props) {
        const element = shallowRef<HTMLSpanElement | null>(null);

        useColorCheck('UiAnimationStatusCircle', element, () => props.color);

        return () => (
            <span
                aria-hidden="true"
                {...varStyle(vars, props.vars)}
                ref={element}
                class={uiClass(parts.root, optionClasses(options, props), roleClass(props.color))}
            />
        );
    }
});

/** css-ui's status dot. */
export const UiAnimationStatusCircle = UiAnimationStatusCircleRaw as unknown as PublicComponent<
    typeof UiAnimationStatusCircleRaw,
    HTMLAttributes
>;

/** What `UiAnimationStatusCircle` takes beside the native attributes of its root. */
export type UiAnimationStatusCircleProps = OwnProps<typeof UiAnimationStatusCircleRaw>;
