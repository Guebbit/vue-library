/**
 * @module
 * css-ui's dialog: a box in the middle of the screen, a drawer or a sheet, over everything else. A
 * native `<dialog>`; `useDialogOpen` holds the little script it needs.
 */
import {
    defineComponent,
    type HTMLAttributes,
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
    type HeadingLevel,
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicComponent,
    roleClass,
    uiClass,
    type Vars,
    varStyle
} from '../../internal/index';
import { options, parts, vars } from './UiDialog.options';

/** The dialog as declared: what the API tables read. */
export const UiDialogRaw = defineComponent({
    name: 'UiDialog',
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
         * Where it stands. `start` and `end` are a drawer at the side where the text starts or
         * ends, `bottom` is a sheet from below. Unset: in the middle.
         *
         * @docDefault center
         */
        placement: {
            type: String as PropType<OptionValue<typeof options, 'placement'>>,
            default: undefined
        },
        /**
         * Width: `sm` is 22em, `lg` 48em. Unset is `md`, 32em.
         *
         * @docDefault md
         */
        size: { type: String as PropType<OptionValue<typeof options, 'size'>>, default: undefined },
        /**
         * Which part is a form that closes the dialog. `actions`: the slot `actions`, for a
         * question. `all`: title, content and actions, for fields: Enter sends them. Unset: none.
         * The buttons that close need `type="submit"`.
         */
        formScope: { type: String as PropType<'actions' | 'all'>, default: undefined },
        /** The element of the content. Give a `nav` its name through `contentAttrs`. */
        contentAs: { type: String as PropType<'div' | 'nav'>, default: 'div' },
        /** Attributes, `class` and `style` for the element of the content. Unset: none. */
        contentAttrs: { type: Object as PropType<HTMLAttributes>, default: undefined },
        /**
         * Colour role of the line; the buttons inside take it too. Unset: the line has the colour
         * of the text.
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
        /** The heading, in place of the prop `title`. Text only. */
        title?: () => VNodeChild;
        /** The content. Only this part scrolls. */
        default?: () => VNodeChild;
        /** The buttons, in the last row. They wrap on a narrow screen. */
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

        const drawParts = useDialogParts('UiDialog', props, slots, { parts, root, id, close });

        useColorCheck('UiDialog', root, () => props.color);

        return () => {
            const { naming, inside } = drawParts();
            // Spread, not written out: the types of the oldest Vue we take do not know it.
            const native = { closedby: props.closedby };
            return (
                <dialog
                    ref={root}
                    {...attrs}
                    {...varStyle(vars, props.vars)}
                    id={id.value}
                    class={uiClass(
                        parts.root,
                        optionClasses(options, props),
                        roleClass(props.color)
                    )}
                    {...native}
                    {...naming}
                >
                    {props.formScope === 'all' ? (
                        <form method="dialog">{inPlaces(inside)}</form>
                    ) : (
                        inPlaces(inside)
                    )}
                </dialog>
            );
        };
    }
});

/** css-ui's dialog. The button that opens it is yours: `@click`, or `commandfor` with its `id`. */
export const UiDialog = UiDialogRaw as unknown as PublicComponent<
    typeof UiDialogRaw,
    DialogAttributes
>;

/** What `UiDialog` takes beside the native attributes of a `<dialog>`. */
export type UiDialogProps = OwnProps<typeof UiDialogRaw>;
