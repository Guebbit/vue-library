/**
 * @module
 * css-ui's segmented control: one box of native radios, or of checkboxes with `multiple`.
 */
import {
    defineComponent,
    type HTMLAttributes,
    type PropType,
    type SlotsType,
    useModel,
    type VNodeChild
} from 'vue';
import type { UiInputChoiceSegmentedProps } from '../../generated/props';
import {
    type ChoiceOption,
    type ChoiceValue,
    type Color,
    type GenericInstance,
    type Held,
    type Listener,
    type Offered,
    optionClasses,
    type OptionValue,
    type OwnProps,
    present,
    type PublicProps,
    type Sent,
    slotClass,
    takesWordsOf,
    type Told,
    type Vars
} from '../../internal/index';
import { useChoiceBar } from './choice-bar';
import { options, parts, vars } from './UiInputChoiceSegmented.options';

/** One segment. css-ui draws no second line in it. */
export type ChoiceSegment<T extends ChoiceValue = ChoiceValue> = Omit<ChoiceOption<T>, 'note'>;

/** What an app may draw in it. */
export interface UiInputChoiceSegmentedSlots<T extends ChoiceValue = ChoiceValue> {
    /** An icon before the text of a segment. It gets css-ui's class by itself. */
    icon?: (scope: { option: ChoiceSegment<T> }) => VNodeChild;
}

/** The segmented control as declared: what the API tables read. */
export const UiInputChoiceSegmentedRaw = defineComponent({
    name: 'UiInputChoiceSegmented',
    props: {
        /**
         * The chosen value, `null` for none; with `multiple` a list. Unset: it keeps the value itself.
         *
         * @docType T | null, or T[] with multiple
         */
        modelValue: {
            type: [String, Number, Array] as PropType<ChoiceValue | readonly ChoiceValue[] | null>,
            default: undefined
        },
        /**
         * The segments, each value once.
         *
         * @docType readonly Omit<ChoiceOption<T>, 'note'>[]
         */
        options: { type: Array as PropType<readonly ChoiceSegment[]>, required: true },
        /**
         * Several can be chosen: `modelValue` is a list.
         *
         * @docType boolean
         */
        multiple: { type: Boolean, default: false },
        /**
         * The name for screen readers, not drawn. In a UiField leave it out: the name is the field's.
         */
        label: { type: String, default: undefined },
        /** Name in the form data. Unset: radios get a made one, checkboxes none. */
        name: { type: String, default: undefined },
        /** Id of a form elsewhere on the page. Unset: the form around it. */
        form: { type: String, default: undefined },
        /** An answer is needed. Unset: what the Field says. Does nothing with `multiple`. */
        required: { type: Boolean as PropType<boolean | undefined>, default: undefined },
        /**
         * Size. Unset is `md`.
         *
         * @docDefault md
         */
        size: {
            type: String as PropType<OptionValue<typeof options, 'size'>>,
            default: undefined
        },
        /** `outlined`: a line in place of the fill. Unset: the filled box. */
        variant: {
            type: String as PropType<OptionValue<typeof options, 'variant'>>,
            default: undefined
        },
        /**
         * `error` also writes `aria-invalid="true"` on the group; `success` is only a look. Unset: css-ui reads the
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
        /** None can be used, and nothing is sent with a form. */
        disabled: { type: Boolean, default: false },
        /** The choice cannot be changed. It keeps its focus stop and is sent with a form. */
        readonly: { type: Boolean, default: false },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    emits: {
        /**
         * The chosen value. With `multiple` a new list, the newest last. A form's reset sends the
         * first value again: `null` where there was none, which the type leaves out so that
         * `v-model` takes a plain `ref`.
         *
         * @docType [value: T], or [value: T[]] with multiple
         */
        'update:modelValue': (_value: ChoiceValue | ChoiceValue[]) => true
    },
    slots: Object as SlotsType<UiInputChoiceSegmentedSlots>,
    setup(props, { attrs, slots }) {
        const model = useModel(props, 'modelValue');

        const draw = useChoiceBar(props, attrs, {
            name: 'UiInputChoiceSegmented',
            parts: { root: parts.root, item: parts.segment },
            classes: (status) => optionClasses(options, { ...props, status }),
            vars,
            model,
            options: () => present(props.options)
        });

        return () =>
            draw((option) => [slotClass(slots.icon?.({ option }), parts.icon), ` ${option.label}`]);
    }
});

/** The props of `UiInputChoiceSegmented`. `T` is the type of the values. */
export type UiInputChoiceSegmentedOwnProps<
    T extends ChoiceValue = ChoiceValue,
    TMultiple extends boolean | undefined = false
> = Omit<
    OwnProps<typeof UiInputChoiceSegmentedRaw>,
    'modelValue' | 'options' | 'multiple' | 'onUpdate:modelValue'
> & {
    modelValue?: Held<T, TMultiple>;
    options: readonly ChoiceSegment<Offered<T>>[];
    multiple?: TMultiple;
    'onUpdate:modelValue'?: Listener<Sent<Told<T>, TMultiple>, undefined, TMultiple>;
};

/** Its event, with the app's own type. */
export type UiInputChoiceSegmentedEmit<
    T extends ChoiceValue,
    TMultiple extends boolean | undefined
> = (event: 'update:modelValue', value: Sent<Told<T>, TMultiple>) => void;

/** css-ui's segmented control, with one value, or a list with `multiple`. */
export const UiInputChoiceSegmented = UiInputChoiceSegmentedRaw as unknown as new <
    T extends ChoiceValue = ChoiceValue,
    TMultiple extends boolean | undefined = false
>(
    props: PublicProps<
        UiInputChoiceSegmentedProps<T, TMultiple>,
        UiInputChoiceSegmentedSlots<Offered<T>>,
        HTMLAttributes
    >
) => GenericInstance<
    UiInputChoiceSegmentedProps<T, TMultiple>,
    UiInputChoiceSegmentedSlots<Offered<T>>,
    UiInputChoiceSegmentedEmit<T, TMultiple>,
    HTMLAttributes
>;
