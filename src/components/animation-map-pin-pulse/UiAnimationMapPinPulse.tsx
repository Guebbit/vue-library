/**
 * @module
 * css-ui's map pin on its shadow, with a ring that pulses around the place it marks. Decoration:
 * the place is named by the text beside it.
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
import { options, parts, vars } from './UiAnimationMapPinPulse.options';

/** The component as declared: what the API tables read. */
export const UiAnimationMapPinPulseRaw = defineComponent({
    name: 'UiAnimationMapPinPulse',
    props: {
        /**
         * How the pin arrives, from the top of the window: `drop` falls, `bounce` falls and bounces
         * once. Unset: it is there at once. With `animate` `hover` or `active` it arrives again
         * each time the motion starts.
         */
        entrance: {
            type: String as PropType<OptionValue<typeof options, 'entrance'>>,
            default: undefined
        },
        /**
         * Unset: the ring pulses without end. `hover`: only while the pointer is over the pin's
         * box, never on a touch screen. `active`: only while `active` is set. `once`: one pulse,
         * then the ring stays still.
         *
         * @docDefault runs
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
         * Colour role of the pin and its dot; ring and shadow keep their own colours. Unset: the
         * role of an element around it, else the page's text colour.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    setup(props) {
        const element = shallowRef<HTMLDivElement | null>(null);

        useColorCheck('UiAnimationMapPinPulse', element, () => props.color);

        return () => (
            <div
                {...varStyle(vars, props.vars)}
                ref={element}
                class={uiClass(parts.root, optionClasses(options, props), roleClass(props.color))}
                aria-hidden="true"
            >
                <span />
                <span />
            </div>
        );
    }
});

/** css-ui's map pin. */
export const UiAnimationMapPinPulse = UiAnimationMapPinPulseRaw as unknown as PublicComponent<
    typeof UiAnimationMapPinPulseRaw,
    HTMLAttributes
>;

/** What `UiAnimationMapPinPulse` takes beside the native attributes of its root. */
export type UiAnimationMapPinPulseProps = OwnProps<typeof UiAnimationMapPinPulseRaw>;
