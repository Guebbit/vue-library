/**
 * @module
 * css-ui's quotation: a native `<blockquote>`, and who said it in a `<cite>`.
 */
import {
    type BlockquoteHTMLAttributes,
    defineComponent,
    type PropType,
    shallowRef,
    type SlotsType,
    type VNodeChild
} from 'vue';
import { useColorCheck, useMisuseCheck } from '../../composables/index';
import {
    type Color,
    hasContent,
    optionClasses,
    type OptionValue,
    orText,
    type OwnProps,
    type PublicComponent,
    roleClass,
    takesWordsOf,
    uiClass,
    type Vars,
    varStyle,
    warn
} from '../../internal/index';
import { options, parts, vars } from './UiBlockquote.options';

/** One side of the block. */
type Side = OptionValue<typeof options, 'border'>;

/** The quotation as declared: what the API tables read. */
export const UiBlockquoteRaw = defineComponent({
    name: 'UiBlockquote',
    props: {
        /**
         * A border on one side, or on a list of sides. Left and right are those of the screen. Unset
         * draws none.
         */
        border: { type: [String, Array] as PropType<Side | readonly Side[]>, default: undefined },
        /**
         * Which quote marks are drawn: the opening one at the left, the closing one at the right, or
         * both. Unset draws none.
         */
        quotes: {
            type: String as PropType<OptionValue<typeof options, 'quotes'>>,
            default: undefined
        },
        /**
         * `sides` puts the marks at mid-height, `center` above and below the text, which it centres.
         * Use it with `quotes`. Unset: at the first and the last line.
         *
         * @docDefault first and last line
         */
        quotePlacement: {
            type: String as PropType<OptionValue<typeof options, 'quotePlacement'>>,
            default: undefined
        },
        /**
         * Who said it, in a `<cite>` under the text. The slot `cite` wins. Unset draws no cite.
         */
        cite: { type: String, default: undefined },
        /**
         * Where the cite stands. Unset: at the start of the line.
         *
         * @docDefault start of the line
         */
        citeAlign: {
            type: String as PropType<OptionValue<typeof options, 'citeAlign'>>,
            default: undefined
        },
        /** Draws the cite as a badge, without the dash. */
        citeTag: { type: Boolean, default: false },
        /**
         * Address of the source, written as the native `cite` attribute. Browsers do not show it:
         * for a visible link use the slot `cite`. Unset writes none.
         */
        citeUrl: { type: String, default: undefined },
        /**
         * When the block fills with its colour: on hover and keyboard focus, while `active`, or
         * always. It needs a `color` to be seen. Unset: never.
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
        /**
         * Colour role of cite, marks, badge, borders and fill. Unset takes the role around it, else
         * the page's text colour.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /**
         * The quotation: text, or `<p>` elements. Write no `<cite>` in it: css-ui draws each one as
         * a signature.
         */
        default?: () => VNodeChild;
        /**
         * Who said it, when it is more than text, such as a link. It stands inside the `<cite>`, so
         * write none yourself.
         */
        cite?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const root = shallowRef<HTMLElement | null>(null);

        useColorCheck('UiBlockquote', root, () => props.color);

        useMisuseCheck(() => {
            if (props.quotePlacement && !props.quotes)
                warn(
                    'UiBlockquote',
                    '`quotePlacement` moves the quote marks, but `quotes` is not set, so there are none.'
                );
        });

        /** Who said it, as the last element. The badge needs a line of its own at the start. */
        const drawCite = (): VNodeChild => {
            const cite = orText(slots.cite?.(), props.cite);
            if (!hasContent(cite)) return undefined;
            return [props.citeTag && !props.citeAlign && <br />, <cite>{cite}</cite>];
        };

        return () => (
            <blockquote
                ref={root}
                cite={props.citeUrl}
                class={uiClass(parts.root, optionClasses(options, props), roleClass(props.color))}
                {...varStyle(vars, props.vars)}
            >
                {slots.default?.()}
                {drawCite()}
            </blockquote>
        );
    }
});

/** css-ui's quotation, on a `<blockquote>`. */
export const UiBlockquote = UiBlockquoteRaw as unknown as PublicComponent<
    typeof UiBlockquoteRaw,
    BlockquoteHTMLAttributes
>;

/** What `UiBlockquote` takes beside the native attributes of a quotation. */
export type UiBlockquoteProps = OwnProps<typeof UiBlockquoteRaw>;
