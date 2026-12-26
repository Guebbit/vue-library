/**
 * @module
 * css-ui's envelope: a `UiDialogEnvelopeOpener` on the page flies up and opens, and a letter with the
 * message rises out of it. It opens, closes and holds the focus as `UiDialog` does; the flight is
 * css-ui's and needs no script, only the opener right before it.
 */
import {
    defineComponent,
    h,
    type HTMLAttributes,
    mergeProps,
    type PropType,
    shallowRef,
    type SlotsType,
    type VNodeChild
} from 'vue';
import {
    type DialogAttributes,
    useColorCheck,
    useDialogOpen,
    useDialogParts,
    useUiId
} from '../../composables/index';
import {
    inPlaces,
    type Color,
    hasContent,
    type HeadingLevel,
    type ImageSource,
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicComponent,
    roleClass,
    slotClass,
    uiClass,
    type Vars,
    varStyle
} from '../../internal/index';
import { sealText } from './seal-text';
import { options, ownVars, parts, vars } from './UiDialogEnvelope.options';

/** The envelope as declared: what the API tables read. */
export const UiDialogEnvelopeRaw = defineComponent({
    name: 'UiDialogEnvelope',
    props: {
        /**
         * Whether it is open, for `v-model:open`. Unset: closed at first, then it keeps its own
         * state.
         *
         * @docDefault closed
         */
        open: { type: Boolean, default: undefined },
        /** The id of the dialog, for a button's `commandfor`. Unset: one is made. */
        id: { type: String, default: undefined },
        /**
         * The heading, which also names the dialog. The slot `title` wins. Without one, set
         * `label`.
         */
        title: { type: String, default: undefined },
        /** Level of the heading, 1 to 6. */
        headingLevel: { type: Number as PropType<HeadingLevel>, default: 3 },
        /** The accessible name of a dialog without a title. Not used when there is one. */
        label: { type: String, default: undefined },
        /**
         * The page behind stays in use, and there is no dark layer. Escape does not close it,
         * unless `closedby` says so. Read when it opens.
         */
        nonModal: { type: Boolean, default: false },
        /**
         * What closes it besides its buttons: `closerequest` is Escape or the phone's back gesture,
         * `any` also a click outside, `none` nothing. Unset: `closerequest`, and `none` with
         * `nonModal`.
         *
         * @docDefault closerequest, and none with nonModal
         */
        closedby: {
            type: String as PropType<'any' | 'closerequest' | 'none'>,
            default: undefined
        },
        /** Leaves the close button out. Then give another way to close it. */
        noClose: { type: Boolean, default: false },
        /** The accessible name of the close button. */
        closeLabel: { type: String, default: 'Close' },
        /**
         * Width of the envelope: `sm` is 22em, `lg` 48em. Unset is `md`, 34em.
         *
         * @docDefault md
         */
        size: { type: String as PropType<OptionValue<typeof options, 'size'>>, default: undefined },
        /** Pale paper with a striped border. Set it on the opener too. */
        airmail: { type: Boolean, default: false },
        /** Bits of paper fly out with the letter. */
        confetti: { type: Boolean, default: false },
        /**
         * One to three letters on the seal, a drawing nobody hears. Set the same on the opener.
         * Unset: a plain seal.
         */
        seal: { type: String, default: undefined },
        /**
         * A picture along the top of the letter; `alt` is required. The slot `media` wins. Unset:
         * none.
         */
        image: { type: Object as PropType<ImageSource>, default: undefined },
        /**
         * Which part is a form that closes the dialog. `all`: the whole letter, so each
         * `type="submit"` button closes it and Enter in a field sends it. `actions`: the slot
         * `actions`. Unset: none.
         */
        formScope: { type: String as PropType<'actions' | 'all'>, default: undefined },
        /** Attributes, `class` and `style` for the element of the content. Unset: none. */
        contentAttrs: { type: Object as PropType<HTMLAttributes>, default: undefined },
        /**
         * Colour role of the paper, the seal and the line; the buttons inside take it too. Unset: a
         * dark envelope, in the colour of the text.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * css-ui's variables of this component, without their prefix. Unset: css-ui's values. They
         * are written on the dialog itself.
         */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    emits: {
        /**
         * It was opened or closed by the user or by a native command. Not sent for a change of your
         * own.
         */
        'update:open': (_open: boolean) => true,
        /**
         * It has closed. `value` is that of the button that did it, else an empty text. Comes after
         * `update:open`, also for a change of your own.
         */
        close: (_value: string) => true
    },
    slots: Object as SlotsType<{
        /**
         * A picture of your own along the top of the letter, such as an `<svg>`. It gets css-ui's
         * class by itself.
         */
        media?: () => VNodeChild;
        /** The heading, in place of the prop `title`. Text only. */
        title?: () => VNodeChild;
        /** The text of the letter. Only this part scrolls. */
        default?: () => VNodeChild;
        /** The buttons, in the last row. */
        actions?: () => VNodeChild;
    }>,
    setup(props, { emit, slots }) {
        const root = shallowRef<HTMLDialogElement | null>(null);

        const id = useUiId(() => props.id);

        const { attrs, close } = useDialogOpen(props, root, {
            onClose: (value) => {
                emit('close', value);
            }
        });

        const drawParts = useDialogParts('UiDialogEnvelope', props, slots, {
            parts,
            root,
            id,
            close
        });

        useColorCheck('UiDialogEnvelope', root, () => props.color);

        const drawPicture = (): VNodeChild => {
            const own = slots.media?.();
            if (hasContent(own)) return slotClass(own, parts.media);
            const { image } = props;
            // Null too: a picture that is not there yet.
            return (
                (image ?? undefined) && (
                    <img key="media" {...image} alt={image?.alt} class={uiClass(parts.media)} />
                )
            );
        };

        /** The paper in the envelope: always there, as the envelope draws only itself. */
        const drawLetter = (inside: VNodeChild[]): VNodeChild => {
            const isForm = props.formScope === 'all';
            return h(
                isForm ? 'form' : 'div',
                { ...(isForm && { method: 'dialog' }), class: uiClass(parts.letter) },
                inPlaces([drawPicture(), ...inside])
            );
        };

        return () => {
            const { naming, inside } = drawParts();
            // Spread, not written out: the types of the oldest Vue we take do not know it.
            const native = { closedby: props.closedby };
            return (
                <dialog
                    ref={root}
                    {...attrs}
                    {...mergeProps(
                        varStyle(ownVars, { seal: sealText(props.seal) }),
                        varStyle(vars, props.vars)
                    )}
                    id={id.value}
                    class={uiClass(
                        parts.root,
                        optionClasses(options, props),
                        roleClass(props.color)
                    )}
                    {...native}
                    {...naming}
                >
                    {drawLetter(inside)}
                </dialog>
            );
        };
    }
});

/** css-ui's envelope with a letter in it. Its `UiDialogEnvelopeOpener` stands right before it. */
export const UiDialogEnvelope = UiDialogEnvelopeRaw as unknown as PublicComponent<
    typeof UiDialogEnvelopeRaw,
    DialogAttributes
>;

/** What `UiDialogEnvelope` takes beside the native attributes of a `<dialog>`. */
export type UiDialogEnvelopeProps = OwnProps<typeof UiDialogEnvelopeRaw>;
