/**
 * @module
 * css-ui's tilted shape, one empty element. It stands behind the content of an element of the app,
 * and that element moves it: `animationTrapezoidHostClass`.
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
import { options, parts, vars } from './UiAnimationTrapezoid.options';

/** The component as declared: what the API tables read. */
export const UiAnimationTrapezoidRaw = defineComponent({
    name: 'UiAnimationTrapezoid',
    props: {
        /**
         * A fill, or only a line. Unset: `filled`.
         *
         * @docDefault filled
         */
        variant: {
            type: String as PropType<OptionValue<typeof options, 'variant'>>,
            default: undefined
        },
        /**
         * The shape reacts by itself, also in a disabled element. `hover`: only while the pointer is
         * on a free part of the shape, never on keyboard focus. `active` needs `active`. Unset, the
         * usual case: it follows the element that holds it and has `animationTrapezoidHostClass`.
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
        /** Stays at rest, also when the element that holds it moves the other shapes. */
        disabled: { type: Boolean, default: false },
        /**
         * Colour role of this shape alone. Unset: the role of the element that holds it, else the
         * page's text colour.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    setup(props) {
        const element = shallowRef<HTMLSpanElement | null>(null);

        useColorCheck('UiAnimationTrapezoid', element, () => props.color);

        return () => (
            <span
                {...varStyle(vars, props.vars)}
                ref={element}
                class={uiClass(parts.root, optionClasses(options, props), roleClass(props.color))}
            />
        );
    }
});

/** css-ui's tilted shape, for the inside of a button, a card or any other element. */
export const UiAnimationTrapezoid = UiAnimationTrapezoidRaw as unknown as PublicComponent<
    typeof UiAnimationTrapezoidRaw,
    HTMLAttributes
>;

/** What `UiAnimationTrapezoid` takes beside the native attributes of its root. */
export type UiAnimationTrapezoidProps = OwnProps<typeof UiAnimationTrapezoidRaw>;
