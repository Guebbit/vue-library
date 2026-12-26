/**
 * @module
 * css-ui's input box around a native `<textarea>`, which grows with its text.
 */
import { defineComponent, type PropType, type SlotsType, type TextareaHTMLAttributes } from 'vue';
import {
    type Color,
    type OptionValue,
    type OwnProps,
    type PublicComponent,
    takesWordsOf,
    type Vars
} from '../../internal/index';
import { type TextControlSlots, useTextControl } from './text-control';
import { options, vars } from './UiInputTextarea.options';

/** The textarea as declared: what the API tables read. */
export const UiInputTextareaRaw = defineComponent({
    name: 'UiInputTextarea',
    inheritAttrs: false,
    props: {
        /** The text. Unset: the box keeps its value itself. */
        modelValue: { type: String, default: undefined },
        /** Set by `v-model.trim` and `v-model.lazy`. Unset: every change is sent as typed. */
        modelModifiers: {
            type: Object as PropType<{ trim?: boolean; lazy?: boolean }>,
            default: undefined
        },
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
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    emits: {
        /** The new value, at each key, or on leaving the box with `.lazy`. */
        'update:modelValue': (_value: string) => true
    },
    slots: Object as SlotsType<TextControlSlots>,
    setup(props, context) {
        return useTextControl(props, context, { name: 'UiInputTextarea', tag: 'textarea', vars });
    }
});

/** css-ui's input box around a `<textarea>`. Its height is set by `vars`, so `rows` and `cols` are not offered. */
export const UiInputTextarea = UiInputTextareaRaw as unknown as PublicComponent<
    typeof UiInputTextareaRaw,
    Omit<TextareaHTMLAttributes, 'value' | 'rows' | 'cols'>
>;

/** What `UiInputTextarea` takes beside the native attributes of its control. */
export type UiInputTextareaProps = OwnProps<typeof UiInputTextareaRaw>;
