/**
 * @module
 * css-ui's ticket: a main part, and a stub behind a perforation that comes away. A block, one link, or
 * one button; in the last two only text-level elements are drawn.
 */
import {
    defineComponent,
    h,
    type PropType,
    shallowRef,
    type SlotsType,
    type VNodeChild
} from 'vue';
import {
    useColorCheck,
    useNameCheck,
    useNestedControlCheck,
    useRoot
} from '../../composables/index';
import {
    inPlaces,
    classProp,
    type Color,
    hasContent,
    type HeadingLevel,
    headingTag,
    type LinkRootAttributes,
    optionClasses,
    type OptionValue,
    orText,
    type OwnProps,
    present,
    type PublicComponent,
    roleClass,
    takesWordsOf,
    type To,
    uiClass,
    type Vars,
    varStyle
} from '../../internal/index';
import { options, parts, vars } from './UiCardTicket.options';

/** One end of a route. */
export interface TicketPlace {
    code: string;
    name?: string;
}

/** From a place to a place. */
export interface TicketRoute {
    from: TicketPlace;
    to: TicketPlace;
}

/** A label over its value. */
export interface TicketDetail {
    label: string;
    value: string;
    large?: boolean;
}

/** The two parts of the ticket. */
export type TicketPart = 'main' | 'stub';

/** The tags of a ticket that is a block. */
const BLOCK = { box: 'div', line: 'p', list: 'dl', label: 'dt', value: 'dd' } as const;

/** Those of a link or a button: neither may hold a paragraph, and a button no list. */
const INLINE = { box: 'span', line: 'span', list: 'span', label: 'span', value: 'span' } as const;

/** The ticket as declared: what the API tables read. */
export const UiCardTicketRaw = defineComponent({
    name: 'UiCardTicket',
    props: {
        /** A small line in capitals above the title. Unset: none. */
        overline: { type: String, default: undefined },
        /** The heading. The slot `title` wins. Unset: no heading. */
        title: { type: String, default: undefined },
        /**
         * Level of the heading, 1 to 6. The size stays the same. No effect on a ticket that is a
         * link or a button: its title is plain text.
         */
        headingLevel: { type: Number as PropType<HeadingLevel>, default: 3 },
        /** A quiet line under the title. Unset: none. */
        subtitle: { type: String, default: undefined },
        /**
         * From a place to a place, a dotted line between them. `code` is drawn large, `name` small
         * under it. Unset: none.
         *
         * @docType { from: { code: string; name?: string }; to: { code: string; name?: string } }
         */
        route: { type: Object as PropType<TicketRoute>, default: undefined },
        /**
         * Pairs at the foot of the main part, each a label over its value. `large` draws the value
         * as the figure. Unset or empty: none.
         *
         * @docType readonly { label: string; value: string; large?: boolean }[]
         */
        details: { type: Array as PropType<readonly TicketDetail[]>, default: undefined },
        /**
         * The same pairs in the stub. Unset or empty: none.
         *
         * @docType readonly { label: string; value: string; large?: boolean }[]
         */
        stubDetails: { type: Array as PropType<readonly TicketDetail[]>, default: undefined },
        /** The one thing read first, large: a seat, a price, a place. Unset: none. */
        figure: { type: String, default: undefined },
        /**
         * The small name above the figure. Not drawn without `figure`. Unset: none.
         *
         * @docGroup content
         */
        figureLabel: { type: String, default: undefined },
        /**
         * Where the figure stands, with its label. Unset: in the stub.
         *
         * @docDefault stub
         */
        figurePart: { type: String as PropType<TicketPart>, default: undefined },
        /** An inked stamp, a little askew. Unset: none. */
        stamp: { type: String, default: undefined },
        /**
         * Where the stamp stands. Unset: in the main part.
         *
         * @docDefault main
         */
        stampPart: { type: String as PropType<TicketPart>, default: undefined },
        /**
         * A drawn barcode in the stub, the same on every ticket: no scanner reads it. `true` or a
         * blank `label`: hidden from screen readers. With `label`: a picture with that name. The
         * slot `barcode` wins. Unset: none.
         */
        barcode: {
            type: [Boolean, Object] as PropType<boolean | { label: string }>,
            default: undefined
        },
        /** The number under the barcode. Unset: none. */
        serial: { type: String, default: undefined },
        /**
         * `outlined`: the page's paper with a line in the role colour, no shadow. Unset: filled
         * with the role, or with the page's surface.
         *
         * @docDefault filled
         */
        variant: {
            type: String as PropType<OptionValue<typeof options, 'variant'>>,
            default: undefined
        },
        /**
         * The outer edge: round corners, corners bitten out, or teeth at the two far ends. Unset:
         * round.
         *
         * @docDefault round
         */
        edge: { type: String as PropType<OptionValue<typeof options, 'edge'>>, default: undefined },
        /** The stub below the main part, at any width. Without it only on a narrow ticket. */
        stacked: { type: Boolean, default: false },
        /**
         * Colour role of the paper; of the line with `outlined`. Unset: the page's surface and
         * text.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * When the stub comes away: on hover and keyboard focus, while `active`, or always. Unset:
         * never.
         */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /**
         * Selected: writes the class `active`, which `animate="active"` answers to. Only a look. On
         * a button add `aria-pressed`: this says nothing to screen readers.
         */
        active: { type: Boolean, default: false },
        /**
         * The ticket does not react and stays readable. A link loses its link, a button is
         * disabled; in any other ticket links and buttons inside still work.
         */
        disabled: { type: Boolean, default: false },
        /** Tag of the ticket. Ignored when it is a link. */
        as: { type: String as PropType<'article' | 'div' | 'button'>, default: 'article' },
        /** Makes the whole ticket one link. Put no other link or button in it. Unset: no link. */
        href: { type: String, default: undefined },
        /**
         * Router address: makes it a link. Wins over `href`.
         *
         * @docType string | RouteLocationRaw
         */
        to: { type: [String, Object] as PropType<To> },
        /**
         * The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset:
         * not marked.
         */
        current: { type: Boolean, default: undefined },
        /**
         * Only with `as="button"`. Unset: `button`.
         *
         * @docDefault button
         */
        type: { type: String as PropType<'button' | 'submit' | 'reset'>, default: undefined },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /** The small line above the title, in place of `overline`. */
        overline?: () => VNodeChild;
        /**
         * What stands inside the title, in place of `title`: here goes the link of a ticket that is
         * no link.
         */
        title?: () => VNodeChild;
        /** The quiet line under the title, in place of `subtitle`. */
        subtitle?: () => VNodeChild;
        /**
         * The end of the main part: a link, a button. In a link or button ticket only text and
         * `<span>`.
         */
        default?: () => VNodeChild;
        /** Your own code, on white, in place of the drawn one. Drawn as given. */
        barcode?: () => VNodeChild;
        /** The end of the stub. */
        stub?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        const root = useRoot(props, { name: 'UiCardTicket', tag: 'article' });

        useColorCheck('UiCardTicket', element, () => props.color);

        useNameCheck('UiCardTicket', element, root);

        useNestedControlCheck('UiCardTicket', element, root);

        /** The tags that may stand in this root. */
        const tags = () => (root.value.control ? INLINE : BLOCK);

        /** One line of text with a class of its own, or nothing without words. */
        const drawLine = (
            part: 'overline' | 'subtitle' | 'serial' | 'label' | 'figure',
            text: VNodeChild
        ): VNodeChild =>
            hasContent(text) && h(tags().line, { key: part, class: uiClass(parts[part]) }, [text]);

        const drawTitle = (): VNodeChild => {
            const title = orText(slots.title?.(), props.title);
            const tag = root.value.control
                ? 'span'
                : headingTag(props.headingLevel, 'UiCardTicket');
            return (
                hasContent(title) && h(tag, { key: 'title', class: uiClass(parts.title) }, [title])
            );
        };

        /** The figure, with its label right above it. */
        const drawFigure = (part: TicketPart): VNodeChild[] =>
            (props.figurePart ?? 'stub') === part && hasContent(props.figure)
                ? [drawLine('label', props.figureLabel), drawLine('figure', props.figure)]
                : [undefined, undefined];

        const drawStamp = (part: TicketPart): VNodeChild =>
            (props.stampPart ?? 'main') === part &&
            hasContent(props.stamp) && (
                <span key="stamp" class={uiClass(parts.stamp)}>
                    {props.stamp}
                </span>
            );

        const drawPlace = (place: TicketPlace | null | undefined): VNodeChild =>
            place &&
            h(tags().box, [
                <span class={uiClass(parts.figure)}>{place.code}</span>,
                hasContent(place.name) && <span class={uiClass(parts.label)}>{place.name}</span>
            ]);

        const drawRoute = (): VNodeChild =>
            props.route &&
            h(tags().box, { key: 'route', class: uiClass(parts.route) }, [
                drawPlace(props.route.from),
                drawPlace(props.route.to)
            ]);

        /**
         * The pairs. css-ui knows `<dt>` and `<dd>` by their tags, and a `<span>` only by a class.
         */
        const drawDetails = (details: readonly TicketDetail[] | null | undefined): VNodeChild => {
            const { box, list, label: labelTag, value: valueTag } = tags();
            const isInline = Boolean(root.value.control);
            const pairs = present(details);
            return (
                pairs.length > 0 &&
                h(
                    list,
                    { key: 'details', class: uiClass(parts.details) },
                    pairs.map(({ label, value, large }) =>
                        h(box, [
                            h(labelTag, classProp(isInline && parts.label), label),
                            h(
                                valueTag,
                                classProp(large ? parts.figure : isInline && parts.value),
                                value
                            )
                        ])
                    )
                )
            );
        };

        const drawBarcode = (): VNodeChild => {
            const own = slots.barcode?.();
            if (hasContent(own)) return own;
            if (!props.barcode) return undefined;
            const label = props.barcode === true ? undefined : props.barcode.label;
            return h(tags().box, {
                key: 'barcode',
                class: uiClass(parts.barcode),
                ...(label?.trim()
                    ? { role: 'img', 'aria-label': label }
                    : { 'aria-hidden': 'true' })
            });
        };

        const drawMain = (): VNodeChild =>
            h(
                tags().box,
                { key: 'main', class: uiClass(parts.main) },
                inPlaces([
                    drawLine('overline', orText(slots.overline?.(), props.overline)),
                    drawTitle(),
                    ...drawFigure('main'),
                    drawLine('subtitle', orText(slots.subtitle?.(), props.subtitle)),
                    drawRoute(),
                    drawStamp('main'),
                    drawDetails(props.details),
                    slots.default?.()
                ])
            );

        /**
         * The part that comes away. Without anything in it css-ui draws the main part as the whole
         * ticket.
         */
        const drawStub = (): VNodeChild => {
            const content = [
                ...drawFigure('stub'),
                drawDetails(props.stubDetails),
                drawStamp('stub'),
                drawBarcode(),
                drawLine('serial', props.serial),
                slots.stub?.()
            ];
            return (
                hasContent(content) &&
                h(tags().box, { key: 'stub', class: uiClass(parts.stub) }, inPlaces(content))
            );
        };

        return () => {
            const { tag, attrs, control, isActive } = root.value;
            return h(
                tag,
                {
                    ...attrs,
                    ...varStyle(vars, props.vars),
                    ref: element,
                    class: uiClass(
                        parts.root,
                        optionClasses(options, {
                            ...props,
                            active: isActive,
                            // A link says so by its ARIA state, a button by its attribute.
                            disabled: props.disabled && !control
                        }),
                        roleClass(props.color)
                    )
                },
                [drawMain(), drawStub()]
            );
        };
    }
});

/** css-ui's ticket. A block, one link with `href` or `to`, or one button with `as="button"`. */
export const UiCardTicket = UiCardTicketRaw as unknown as PublicComponent<
    typeof UiCardTicketRaw,
    LinkRootAttributes
>;

/** What `UiCardTicket` takes beside the native attributes of its root. */
export type UiCardTicketProps = OwnProps<typeof UiCardTicketRaw>;
