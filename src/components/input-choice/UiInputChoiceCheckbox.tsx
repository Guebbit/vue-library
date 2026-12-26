/**
 * @module
 * css-ui's input choice around one native checkbox: ticked or not, or one of several in a list.
 */
import { defineComponent, type PropType, type SlotsType } from 'vue';
import type { UiInputChoiceCheckboxProps } from '../../generated/props';
import {
    type ChoiceValue,
    type Color,
    type GenericInstance,
    type Listener,
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicProps,
    takesWordsOf,
    type Vars
} from '../../internal/index';
import {
    type ChoiceInputAttributes,
    type ChoiceTextSlots,
    drawText,
    useChoiceLabel
} from './choice-label';
import { options, parts, vars } from './UiInputChoiceCheckbox.options';

/** The checkbox as declared: what the API tables read. */
export const UiInputChoiceCheckboxRaw = defineComponent({
    name: 'UiInputChoiceCheckbox',
    inheritAttrs: false,
    props: {
        /**
         * Ticked or not; or a list, in which the box puts its `value`. Unset: the box keeps it itself.
         *
         * @docType boolean, or T[]
         */
        modelValue: {
            type: [Boolean, Array] as PropType<boolean | readonly ChoiceValue[]>,
            default: undefined
        },
        /**
         * What it is worth in the list, or as the choice; also the text a form sends.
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
        /**
         * Some of what it stands for is ticked. It looks and reads as mixed until you set it back; a
         * press still sends true or false.
         */
        indeterminate: { type: Boolean, default: false },
        /** Cannot be used and is not sent with a form. */
        disabled: { type: Boolean, default: false },
        /** Cannot be changed. It keeps its focus stop and is sent with a form. */
        readonly: { type: Boolean, default: false },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    emits: {
        /**
         * The new tick, or a new list with the newest value last.
         *
         * @docType [value: boolean], or [value: T[]] with a list
         */
        'update:modelValue': (_value: boolean | ChoiceValue[]) => true
    },
    slots: Object as SlotsType<ChoiceTextSlots>,
    setup(props, { attrs, emit, slots }) {
        const draw = useChoiceLabel(
            props,
            { attrs, emit },
            {
                name: 'UiInputChoiceCheckbox',
                root: parts.root,
                classes: (looks) => optionClasses(options, looks),
                vars
            }
        );
        return () => draw(drawText(slots, props, parts.note));
    }
});

/** What a box holds: its own tick, or the list it shares. */
export type ChoiceTicks = boolean | readonly ChoiceValue[];

/** What a box sends for what it holds: a list is a new one that the app may change. */
export type SentTicks<TModel> = [TModel] extends [boolean | undefined]
    ? boolean
    : TModel extends readonly (infer T)[]
      ? T[]
      : TModel extends null
        ? never
        : TModel;

/** The props of `UiInputChoiceCheckbox`. `TModel` is what it holds: yes or no, or a list. */
export type UiInputChoiceCheckboxOwnProps<TModel extends ChoiceTicks = boolean> = Omit<
    OwnProps<typeof UiInputChoiceCheckboxRaw>,
    'modelValue' | 'value' | 'onUpdate:modelValue'
> & {
    modelValue?: TModel;
    value?: NoInfer<TModel extends readonly (infer T)[] ? T : ChoiceValue>;
    'onUpdate:modelValue'?: Listener<NoInfer<SentTicks<TModel>>, ChoiceTicks, TModel>;
};

/** Its event, with the type of what it holds. */
export type UiInputChoiceCheckboxEmit<TModel extends ChoiceTicks> = (
    event: 'update:modelValue',
    value: SentTicks<TModel>
) => void;

/** css-ui's checkbox in its label. Several that share a list hold the values that are ticked. */
export const UiInputChoiceCheckbox = UiInputChoiceCheckboxRaw as unknown as new <
    TModel extends ChoiceTicks = boolean
>(
    props: PublicProps<UiInputChoiceCheckboxProps<TModel>, ChoiceTextSlots, ChoiceInputAttributes>
) => GenericInstance<
    UiInputChoiceCheckboxProps<TModel>,
    ChoiceTextSlots,
    UiInputChoiceCheckboxEmit<TModel>,
    ChoiceInputAttributes
>;
