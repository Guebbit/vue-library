/**
 * @module
 * css-ui's switch: a native checkbox with the role of a switch, on or off.
 */
import { defineComponent, type PropType, type SlotsType } from 'vue';
import {
    type Color,
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicComponent,
    takesWordsOf,
    type Vars
} from '../../internal/index';
import {
    type ChoiceInputAttributes,
    type ChoiceTextSlots,
    drawText,
    useChoiceLabel
} from './choice-label';
import { options, parts, vars } from './UiInputChoiceSwitch.options';

/** The switch as declared: what the API tables read. */
export const UiInputChoiceSwitchRaw = defineComponent({
    name: 'UiInputChoiceSwitch',
    inheritAttrs: false,
    props: {
        /** On or off. Unset: the switch keeps it itself. */
        modelValue: { type: Boolean as PropType<boolean | undefined>, default: undefined },
        /**
         * The text a form sends while it is on. Unset: `on`.
         *
         * @docDefault on
         */
        value: { type: String, default: undefined },
        /** The visible text. The slot wins. */
        label: { type: String, default: undefined },
        /** A second, quieter line. Unset: none. */
        note: { type: String, default: undefined },
        /**
         * Size. Unset is `md`.
         *
         * @docDefault md
         */
        size: {
            type: String as PropType<OptionValue<typeof options, 'size'>>,
            default: undefined
        },
        /** `tonal`: a pale fill before the choice. Unset: only the line. */
        variant: {
            type: String as PropType<OptionValue<typeof options, 'variant'>>,
            default: undefined
        },
        /**
         * `error` also writes `aria-invalid="true"`; `success` is only a look. Unset: css-ui reads the
         * control. Say in a text what is wrong.
         */
        status: {
            type: String as PropType<OptionValue<typeof options, 'status'>>,
            default: undefined
        },
        /** Answers to the pointer and to keyboard focus. Unset: no answer. */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /** Colour role: the theme's, or your own. Unset: the page's text colour. */
        color: { type: String as PropType<Color>, default: undefined },
        /** The text first and the mark at the end of the row, at full width. */
        reverse: { type: Boolean, default: false },
        /** Cannot be used and is not sent with a form. */
        disabled: { type: Boolean, default: false },
        /** Cannot be changed. It keeps its focus stop and is sent with a form. */
        readonly: { type: Boolean, default: false },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    emits: {
        /** The new state. */
        'update:modelValue': (_value: boolean) => true
    },
    slots: Object as SlotsType<ChoiceTextSlots>,
    setup(props, { attrs, emit, slots }) {
        const draw = useChoiceLabel(
            props,
            { attrs, emit },
            {
                name: 'UiInputChoiceSwitch',
                root: parts.root,
                classes: (looks) => optionClasses(options, looks),
                vars,
                role: 'switch'
            }
        );
        return () => draw(drawText(slots, props, parts.note));
    }
});

/** css-ui's switch in its label. */
export const UiInputChoiceSwitch = UiInputChoiceSwitchRaw as unknown as PublicComponent<
    typeof UiInputChoiceSwitchRaw,
    ChoiceInputAttributes
>;

/** What `UiInputChoiceSwitch` takes beside the native attributes of its control. */
export type UiInputChoiceSwitchProps = OwnProps<typeof UiInputChoiceSwitchRaw>;
