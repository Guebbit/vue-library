/**
 * @module
 * css-ui's drop zone: a large area around one native `<input type="file">`, which covers it.
 */
import { computed, defineComponent, h, type PropType, type SlotsType, type VNodeChild } from 'vue';
import type { UiInputUploadZoneProps } from '../../generated/props';
import { useMisuseCheck, useUiId } from '../../composables/index';
import {
    type Color,
    type GenericInstance,
    hasContent,
    type OptionValue,
    orText,
    type OwnProps,
    type PublicProps,
    takesWordsOf,
    uiClass,
    type Vars,
    warn
} from '../../internal/index';
import {
    type Chosen,
    type FileEmit,
    type RefusedFile,
    type UploadNative,
    useFileControl
} from './file-control';
import { options, parts, vars } from './UiInputUploadZone.options';

/** What an app may draw in it. */
export interface UiInputUploadZoneSlots {
    /** Replaces the line of text. `over` is true while a file is held over the zone. No link or button: it lies under the input. */
    default?: (scope: { over: boolean }) => VNodeChild;
    /** Replaces the text of `hint`. No link or button here either. */
    hint?: () => VNodeChild;
}

/** The zone as declared: what the API tables read. */
export const UiInputUploadZoneRaw = defineComponent({
    name: 'UiInputUploadZone',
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
         * The accessible name, written as `aria-label`. Unset: the name comes from UiField or from
         * the zone's own text. Inside a UiField leave it out.
         */
        label: { type: String, default: undefined },
        /**
         * The line of text. Unset: "Drop a file here, or browse", with "files" for `multiple`.
         *
         * @docDefault Drop a file here, or
         */
        text: { type: String, default: undefined },
        /**
         * The word after `text`, with the look of a link. Unset: "browse" after the default text, none
         * after your own.
         */
        browse: { type: String, default: undefined },
        /** A small line under the text: formats, size. Unset: none. */
        hint: { type: String, default: undefined },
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
         * Size of the text, and of what derives from it. Unset is `md`.
         *
         * @docDefault md
         */
        size: { type: String as PropType<OptionValue<typeof options, 'size'>>, default: undefined },
        /** Corners. Unset keeps css-ui's own; `rounded` is rounder. */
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
    slots: Object as SlotsType<UiInputUploadZoneSlots>,
    setup(props, { attrs, emit, slots }) {
        const control = useFileControl(
            props,
            { attrs, emit },
            {
                name: 'UiInputUploadZone',
                classes: [parts.root, parts.zone],
                options,
                vars,
                isNamedByText: true
            }
        );

        const hintId = useUiId();

        /** Whether something else names the input: then the hint has to be its description. */
        const isNamed = computed(() => control.isInField.value || Boolean(props.label));

        useMisuseCheck(() => {
            const words = [parts.text, parts.hint]
                .map((name) => `.${name} :is(a[href], button)`)
                .join(',');
            if (control.box.value?.querySelector(words))
                warn(
                    'UiInputUploadZone',
                    'a link or a button in its text lies under the input and cannot be pressed. Put it beside the zone.'
                );
        });

        /** The app's words, or the default sentence. */
        const drawWords = (): VNodeChild[] => {
            const text =
                (props.text as string | null) ??
                (props.multiple ? 'Drop files here, or' : 'Drop a file here, or');
            const word = props.browse ?? (typeof props.text === 'string' ? '' : 'browse');
            if (!word) return [text];
            return [text && `${text} `, h('span', { class: uiClass(parts.browse) }, word)];
        };

        return () => {
            const own = slots.default?.({ over: control.isOver.value });
            const words = hasContent(own) ? own : drawWords();
            const hint = orText(slots.hint?.(), props.hint);
            const isDescribed =
                hasContent(hint) &&
                (isNamed.value || Boolean(attrs['aria-label'] ?? attrs['aria-labelledby']));
            const describedBy = [
                isDescribed && hintId.value,
                control.field.value['aria-describedby']
            ]
                .filter(Boolean)
                .join(' ');
            return control.draw(
                (input) => [
                    h('span', { key: 'icon', class: uiClass(parts.icon), 'aria-hidden': 'true' }),
                    hasContent(words) &&
                        h('span', { key: 'text', class: uiClass(parts.text) }, [words]),
                    hasContent(hint) &&
                        h(
                            'span',
                            {
                                key: 'hint',
                                class: uiClass(parts.hint),
                                ...(isDescribed && { id: hintId.value })
                            },
                            [hint]
                        ),
                    input
                ],
                describedBy ? { 'aria-describedby': describedBy } : {}
            );
        };
    }
});

/** What `UiInputUploadZone` takes beside the native attributes of its input. `TMultiple` decides the type of the value. */
export type UiInputUploadZoneOwnProps<TMultiple extends boolean | undefined = false> = Chosen<
    OwnProps<typeof UiInputUploadZoneRaw>,
    TMultiple
>;

/** css-ui's drop zone for files. Nothing is sent: your app does that, or the form around it. */
export const UiInputUploadZone = UiInputUploadZoneRaw as unknown as new <
    TMultiple extends boolean | undefined = false
>(
    props: PublicProps<UiInputUploadZoneProps<TMultiple>, UiInputUploadZoneSlots, UploadNative>
) => GenericInstance<
    UiInputUploadZoneProps<TMultiple>,
    UiInputUploadZoneSlots,
    FileEmit<TMultiple>,
    UploadNative
>;
