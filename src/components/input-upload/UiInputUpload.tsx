/**
 * @module
 * css-ui's file field of one line: its box around one native `<input type="file">`.
 */
import { defineComponent, type PropType } from 'vue';
import type { UiInputUploadProps } from '../../generated/props';
import {
    type Color,
    type GenericInstance,
    type OptionValue,
    type OwnProps,
    type PublicProps,
    takesWordsOf,
    type Vars
} from '../../internal/index';
import {
    type Chosen,
    type FileEmit,
    type RefusedFile,
    type UploadNative,
    useFileControl
} from './file-control';
import { options, parts, vars } from './UiInputUpload.options';

/** The file field as declared: what the API tables read. */
export const UiInputUploadRaw = defineComponent({
    name: 'UiInputUpload',
    inheritAttrs: false,
    props: {
        /**
         * The held file, or a list with `multiple`; `null` or `[]` when empty. The native input always
         * holds the same files, so a plain form sends them. Unset: the control keeps them itself.
         *
         * @docType File | null, or File[] with multiple
         */
        modelValue: {
            type: [Object, Array] as PropType<File | readonly File[] | null>,
            default: undefined
        },
        /**
         * Several files. A new choice replaces the old one. Unset: one file.
         *
         * @docType boolean
         */
        multiple: { type: Boolean, default: false },
        /**
         * What may be chosen: endings and types with commas, `.pdf,image/*`. Checked for dropped and
         * pasted files too. Write the ending beside the type: a browser does not know every type.
         * Unset: any file.
         */
        accept: { type: String, default: undefined },
        /** The largest size of one file, in bytes: `4_000_000` is 4 MB. Unset: no limit. */
        maxSize: { type: Number, default: undefined },
        /**
         * The accessible name, written as `aria-label`. Unset: the name comes from UiField or a `<label>`. Inside a UiField leave it out.
         */
        label: { type: String, default: undefined },
        /**
         * The look of a file held over the box. Unset: the component sees it by itself. `true` or `false`
         * forces it, for an app that takes drops on the whole page. A `disabled` or `loading` box never
         * has it.
         */
        over: { type: Boolean as PropType<boolean | undefined>, default: undefined },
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
         * As tall as a button of the same size. Unset is `md`.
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
         * `error` draws the mark and writes `aria-invalid="true"`; `success` is only a look. Unset: css-ui
         * shows an error by itself when the control is invalid. Say in a text what is wrong: `error` of
         * UiField.
         */
        status: {
            type: String as PropType<OptionValue<typeof options, 'status'>>,
            default: undefined
        },
        /**
         * A turning ring and `aria-busy="true"`. Nothing can be chosen, dropped or pasted; focus and files
         * stay, and a form still sends them.
         */
        loading: { type: Boolean, default: false },
        /** Cannot be used and is not sent with a form. */
        disabled: { type: Boolean, default: false },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    emits: {
        /**
         * The held files, after a choice, a drop, a paste or a form reset. Files that were refused are
         * not in it.
         *
         * @docType [value: File | null], or [value: File[]] with multiple
         */
        'update:modelValue': (_value: File | readonly File[] | null) => true,
        /**
         * Files that were not taken, each with its reason: `type`, `size` or `count`. Sent after
         * `update:modelValue`.
         */
        refuse: (_files: readonly RefusedFile[]) => true
    },
    setup(props, context) {
        const control = useFileControl(props, context, {
            name: 'UiInputUpload',
            classes: [parts.root],
            options,
            vars
        });
        return () => control.draw((input) => [input]);
    }
});

/** What `UiInputUpload` takes beside the native attributes of its input. `TMultiple` decides the type of the value. */
export type UiInputUploadOwnProps<TMultiple extends boolean | undefined = false> = Chosen<
    OwnProps<typeof UiInputUploadRaw>,
    TMultiple
>;

/** css-ui's file field of one line. Nothing is sent: your app does that, or the form around it. */
export const UiInputUpload = UiInputUploadRaw as unknown as new <
    TMultiple extends boolean | undefined = false
>(
    props: PublicProps<UiInputUploadProps<TMultiple>, object, UploadNative>
) => GenericInstance<UiInputUploadProps<TMultiple>, object, FileEmit<TMultiple>, UploadNative>;
