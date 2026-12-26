/**
 * @module
 * css-ui's input box around one native `<input>`: text, numbers, dates and a colour.
 */
import { defineComponent, type PropType, type SlotsType, type InputHTMLAttributes } from 'vue';
import type { UiInputProps } from '../../generated/props';
import {
    type Color,
    type GenericInstance,
    type InputType,
    type InputValue,
    type Listener,
    type OptionValue,
    type OwnProps,
    type PublicProps,
    takesWordsOf,
    type Vars
} from '../../internal/index';
import { type TextControlSlots, useTextControl } from './text-control';
import { options, vars } from './UiInput.options';

/** The input as declared: what the API tables read. */
export const UiInputRaw = defineComponent({
    name: 'UiInput',
    inheritAttrs: false,
    props: {
        /**
         * The text, or for `type="number"` a number, `null` when empty. Unset: the box keeps its value
         * itself.
         *
         * @docType string, or number | null with type="number"
         */
        modelValue: {
            type: [String, Number] as PropType<string | number | null>,
            default: undefined
        },
        /** Set by `v-model.trim` and `v-model.lazy`. Unset: every change is sent as typed. */
        modelModifiers: {
            type: Object as PropType<{ trim?: boolean; lazy?: boolean }>,
            default: undefined
        },
        /**
         * The native type. A checkbox, a radio and a file are other components.
         *
         * @docType 'text' | 'email' | 'password' | 'search' | 'tel' | 'url' | 'number' | 'date' | 'datetime-local' | 'month' | 'week' | 'time' | 'color'
         */
        type: { type: String as PropType<InputType>, default: 'text' },
        /**
         * The accessible name, written as `aria-label`. Unset: the name comes from UiField or a `<label>`;
         * inside a UiField leave it out.
         */
        label: { type: String, default: undefined },
        /**
         * Fill and line. Unset draws the filled box; `outlined` and `tonal` are the everyday ones.
         *
         * @docDefault filled
         */
        variant: {
            type: String as PropType<OptionValue<typeof options, 'variant'>>,
            default: undefined
        },
        /**
         * As tall as a button of the same size. Unset is `md`. `xs` and `sm` are for screens with a mouse: a
         * phone zooms the page on focus.
         *
         * @docDefault md
         */
        size: { type: String as PropType<OptionValue<typeof options, 'size'>>, default: undefined },
        /** Corners. Unset keeps css-ui's small corner. */
        shape: {
            type: String as PropType<OptionValue<typeof options, 'shape'>>,
            default: undefined
        },
        /** Shadow of a filled box: none or stronger. Unset keeps the normal one. */
        elevation: {
            type: String as PropType<OptionValue<typeof options, 'elevation'>>,
            default: undefined
        },
        /**
         * What makes it react: hover and keyboard focus, being active, or always. Unset: it reacts to the
         * focus alone.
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
        /** Colour role. Unset takes the colours of the surface. */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * `error` draws the mark and writes `aria-invalid="true"`; `success` is only a look. Unset: css-ui shows
         * an error by itself when the control is invalid. Say in a text what is wrong.
         */
        status: {
            type: String as PropType<OptionValue<typeof options, 'status'>>,
            default: undefined
        },
        /**
         * A turning ring and `aria-busy="true"` on the box. The control stays in use: add `readonly` to stop
         * typing.
         */
        loading: { type: Boolean, default: false },
        /** Cannot be used and is not sent with a form. */
        disabled: { type: Boolean, default: false },
        /** Can be read, focused and copied, not changed. A dashed line shows it. */
        readonly: { type: Boolean, default: false },
        /**
         * A short text before the value: `€`. Hidden from screen readers: say the unit in the label. Unset draws
         * none.
         */
        prefix: { type: String, default: undefined },
        /**
         * A short text after the value: `kg`. Hidden from screen readers: say the unit in the label. Unset draws
         * none.
         */
        suffix: { type: String, default: undefined },
        /**
         * The native `size`: width in characters. Chromium ignores it on numbers. Unset: the browser's own width.
         */
        htmlSize: { type: Number, default: undefined },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    emits: {
        /**
         * The new value, at each key, or on leaving the box with `.lazy`.
         *
         * @docType [value: string], or [value: number | null] with type="number"
         */
        'update:modelValue': (_value: string | number | null) => true
    },
    slots: Object as SlotsType<TextControlSlots>,
    setup(props, context) {
        return useTextControl(props, context, {
            name: 'UiInput',
            tag: 'input',
            vars,
            type: () => {
                // Data that is not there yet may give `null`.
                const type = props.type as InputType | null;
                return type ?? 'text';
            },
            htmlSize: () => props.htmlSize
        });
    }
});

/** What `UiInput` takes beside the native attributes of its control. `TType` decides the type of the value. */
export type UiInputOwnProps<TType extends InputType = 'text'> = Omit<
    OwnProps<typeof UiInputRaw>,
    'type' | 'modelValue' | 'onUpdate:modelValue'
> & {
    type?: TType;
    modelValue?: InputValue<TType>;
    'onUpdate:modelValue'?: Listener<InputValue<TType>, InputType, TType>;
};

/** The native attributes that reach the control. */
type InputNative = Omit<InputHTMLAttributes, 'value' | 'checked' | 'type' | 'size'>;

/** Its event, with the type of the value. */
export type UiInputEmit<TType extends InputType> = (
    event: 'update:modelValue',
    value: InputValue<TType>
) => void;

/** css-ui's input box around an `<input>`. A number is held as a number, `null` when empty. */
export const UiInput = UiInputRaw as unknown as new <TType extends InputType = 'text'>(
    props: PublicProps<UiInputProps<TType>, TextControlSlots, InputNative>
) => GenericInstance<UiInputProps<TType>, TextControlSlots, UiInputEmit<TType>, InputNative>;
