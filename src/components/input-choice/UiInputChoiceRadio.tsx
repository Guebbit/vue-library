/**
 * @module
 * css-ui's input choice around one native radio, alone or inside a `UiInputChoiceRadioGroup`.
 */
import { defineComponent, type PropType, type SlotsType } from 'vue';
import type { UiInputChoiceRadioProps } from '../../generated/props';
import {
    type ChoiceValue,
    type Color,
    type GenericInstance,
    type Listener,
    type Offered,
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicProps,
    type Sent,
    takesWordsOf,
    type Told,
    type Vars
} from '../../internal/index';
import {
    type ChoiceInputAttributes,
    type ChoiceTextSlots,
    drawText,
    useChoiceLabel
} from './choice-label';
import { options, parts, vars } from './UiInputChoiceRadio.options';

/** The radio as declared: what the API tables read. */
export const UiInputChoiceRadioRaw = defineComponent({
    name: 'UiInputChoiceRadio',
    inheritAttrs: false,
    props: {
        /**
         * The chosen value; `null` for none. Inside a UiInputChoiceRadioGroup the group holds it.
         *
         * @docType T | null
         */
        modelValue: {
            type: [String, Number] as PropType<ChoiceValue | null>,
            default: undefined
        },
        /**
         * What it is worth as the choice; also the text a form sends.
         *
         * @docType T
         */
        value: { type: [String, Number] as PropType<ChoiceValue>, default: undefined },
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
        /**
         * The chosen value. A form's reset sends the first value again: `null` where there was
         * none, which the type leaves out so that `v-model` takes a plain `ref`.
         *
         * @docType [value: T]
         */
        'update:modelValue': (_value: ChoiceValue) => true
    },
    slots: Object as SlotsType<ChoiceTextSlots>,
    setup(props, { attrs, emit, slots }) {
        const draw = useChoiceLabel(
            props,
            { attrs, emit },
            {
                name: 'UiInputChoiceRadio',
                root: parts.root,
                classes: (looks) => optionClasses(options, looks),
                vars,
                isRadio: () => true
            }
        );
        return () => draw(drawText(slots, props, parts.note));
    }
});

/** The props of `UiInputChoiceRadio`. `T` is the type of the value. */
export type UiInputChoiceRadioOwnProps<T extends ChoiceValue = ChoiceValue> = Omit<
    OwnProps<typeof UiInputChoiceRadioRaw>,
    'modelValue' | 'value' | 'onUpdate:modelValue'
> & {
    modelValue?: T | null;
    value?: Offered<T>;
    'onUpdate:modelValue'?: Listener<Sent<Told<T>>, ChoiceValue, T>;
};

/** Its event, with the app's own type. */
export type UiInputChoiceRadioEmit<T extends ChoiceValue> = (
    event: 'update:modelValue',
    value: Sent<Told<T>>
) => void;

/** css-ui's radio in its label. */
export const UiInputChoiceRadio = UiInputChoiceRadioRaw as unknown as new <
    T extends ChoiceValue = ChoiceValue
>(
    props: PublicProps<UiInputChoiceRadioProps<T>, ChoiceTextSlots, ChoiceInputAttributes>
) => GenericInstance<
    UiInputChoiceRadioProps<T>,
    ChoiceTextSlots,
    UiInputChoiceRadioEmit<T>,
    ChoiceInputAttributes
>;
