/**
 * @module
 * css-ui's avatar: a picture to change, with one native `<input type="file">` over it.
 */
import { defineComponent, h, onMounted, type PropType, type VNode } from 'vue';
import {
    type Color,
    type OptionValue,
    type OwnProps,
    type PublicComponent,
    takesWordsOf,
    uiClass,
    type Vars
} from '../../internal/index';
import { filesOf, type RefusedFile, type UploadNative, useFileControl } from './file-control';
import { recheckPictures, usePreviews } from './previews';
import { options, parts, vars } from './UiInputUploadAvatar.options';

/** The avatar as declared: what the API tables read. */
export const UiInputUploadAvatarRaw = defineComponent({
    name: 'UiInputUploadAvatar',
    inheritAttrs: false,
    props: {
        /** The chosen picture, `null` when empty. The native input always holds the same file, so a plain form sends it. Unset: the control keeps it itself. */
        modelValue: { type: Object as PropType<File | null>, default: undefined },
        /**
         * What may be chosen: endings and types with commas, `.pdf,image/*`. Checked for dropped and
         * pasted files too. Write the ending beside the type: a browser does not know every type.
         * Unset: any picture.
         *
         * @docDefault image/*
         */
        accept: { type: String, default: undefined },
        /** The largest size of one file, in bytes: `4_000_000` is 4 MB. Unset: no limit. */
        maxSize: { type: Number, default: undefined },
        /**
         * The accessible name, written as `aria-label`. Unset: the name comes from UiField or a `<label>`. Inside a UiField leave it out.
         */
        label: { type: String, default: undefined },
        /** Address of the present picture, shown until a file is chosen. Unset or broken: the initials. */
        src: { type: String, default: undefined },
        /** Shown when there is no picture. Unset: a drawn person. */
        initials: { type: String, default: undefined },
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
        /** Corners. Unset is round; `rounded` makes it square. */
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
        /** The held picture, after a choice, a drop, a paste or a form reset. A refused file is not sent. */
        'update:modelValue': (_value: File | null) => true,
        /**
         * Files that were not taken, each with its reason: `type`, `size` or `count`. Sent after
         * `update:modelValue`.
         */
        refuse: (_files: readonly RefusedFile[]) => true
    },
    setup(props, { attrs, emit }) {
        const control = useFileControl(
            props,
            { attrs, emit },
            {
                name: 'UiInputUploadAvatar',
                classes: [parts.root, parts.avatar],
                options,
                vars,
                accept: 'image/*'
            }
        );

        const previews = usePreviews(() => filesOf(control.held.value));

        onMounted(() => {
            recheckPictures(control.box.value);
        });

        /** The chosen picture, else the present one, else the initials, else a person. */
        const drawFace = (): VNode => {
            const address =
                previews.of(filesOf(control.held.value).at(0)) ?? previews.good(props.src);
            if (address)
                return h('img', {
                    key: 'face',
                    src: address,
                    alt: '',
                    onError: () => {
                        previews.fail(address);
                    }
                });
            return props.initials
                ? h(
                      'span',
                      { key: 'face', class: uiClass(parts.initials), 'aria-hidden': 'true' },
                      props.initials
                  )
                : h('span', { key: 'person', class: uiClass(parts.icon), 'aria-hidden': 'true' });
        };

        return () =>
            control.draw((input) => [
                drawFace(),
                input,
                h('span', { key: 'edit', class: uiClass(parts.edit), 'aria-hidden': 'true' })
            ]);
    }
});

/** What `UiInputUploadAvatar` takes beside the native attributes of its input. */
export type UiInputUploadAvatarProps = OwnProps<typeof UiInputUploadAvatarRaw>;

/** css-ui's avatar with a file field over it. Nothing is sent: your app does that, or the form around it. */
export const UiInputUploadAvatar = UiInputUploadAvatarRaw as unknown as PublicComponent<
    typeof UiInputUploadAvatarRaw,
    Omit<UploadNative, 'multiple'>
>;
