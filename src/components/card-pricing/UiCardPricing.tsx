/**
 * @module
 * css-ui's card for one plan of a price page: name, price, features and buttons, written from props
 * in the order css-ui lines up.
 */
import {
    computed,
    defineComponent,
    h,
    type HTMLAttributes,
    type PropType,
    shallowRef,
    type SlotsType,
    type VNodeChild
} from 'vue';
import { useColorCheck, useMisuseCheck } from '../../composables/index';
import {
    inPlaces,
    borderKeys,
    type CardBorder,
    type Color,
    hasContent,
    type HeadingLevel,
    headingTag,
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
import { type CurrencyPlacement, pricePieces } from './price-pieces';
import { options, parts, vars } from './UiCardPricing.options';

/** A quiet line: under the title, or under the buttons. */
const drawQuiet = (words: VNodeChild): VNodeChild =>
    hasContent(words) && <p class={uiClass(parts.subtitle)}>{words}</p>;

const drawBlock = (key: string, content: VNodeChild[]): VNodeChild =>
    hasContent(content) && h('div', { key, class: uiClass(parts.content) }, inPlaces(content));

/** The plan as declared: what the API tables read. */
export const UiCardPricingRaw = defineComponent({
    name: 'UiCardPricing',
    props: {
        /** Name of the plan, its heading. The slot `title` wins. Unset: no heading. */
        title: { type: String, default: undefined },
        /** Level of the heading, 1 to 6. The size stays the same. */
        headingLevel: { type: Number as PropType<HeadingLevel>, default: 3 },
        /**
         * `header`: the title is a coloured band on top. Not with `layout="wide"`. Unset: in the
         * first block.
         *
         * @docDefault content
         */
        titlePlacement: { type: String as PropType<'content' | 'header'>, default: undefined },
        /** A quiet line under the title; with a band, first under the band. Unset: not drawn. */
        subtitle: { type: String, default: undefined },
        /**
         * A word on the upper edge, such as "Most popular". It stands half out of the plan: leave
         * room above. Unset: none.
         */
        badge: { type: String, default: undefined },
        /**
         * A number is written the way `locale` writes it; a text, such as "Ask us", is drawn as it
         * is. In a template write `:price="29"` for a number. Unset: no price; `0` is a price.
         */
        price: { type: [Number, String], default: undefined },
        /**
         * A code of three capital letters (`EUR`) becomes the sign of the language beside a number.
         * Anything else (`€`, `Fr.`), and any currency beside a text, is drawn as given. Unset: the
         * figure alone.
         */
        currency: { type: String, default: undefined },
        /**
         * Side of the currency: `start` is before the figure. Unset: the language decides for a number
         * with a code, else `start`.
         *
         * @docDefault the language's side
         */
        currencyPlacement: { type: String as PropType<CurrencyPlacement>, default: undefined },
        /**
         * Language of the price, such as `it`. Unset: `en`.
         *
         * @docDefault en
         */
        locale: { type: String, default: undefined },
        /** A small text beside the figure, such as "/ month". Unset: none. */
        period: { type: String, default: undefined },
        /** One line about the plan. Unset: none. */
        text: { type: String, default: undefined },
        /** What is included, each with a tick. Unset or empty: no list. */
        features: { type: Array as PropType<readonly string[]>, default: undefined },
        /** A quiet line under the buttons, such as "No card needed". Unset: none. */
        note: { type: String, default: undefined },
        /**
         * The plan to point out: filled with the role and raised. Not with `outlined` or `plain`.
         */
        featured: { type: Boolean, default: false },
        /**
         * `wide`: one offer lying down, its price in a tinted box. Unset: a column.
         *
         * @docDefault column
         */
        layout: {
            type: String as PropType<OptionValue<typeof options, 'layout'>>,
            default: undefined
        },
        /**
         * `outlined`: a line in the role. `plain`: no fill. `transparent`: a centred poster in large
         * type, for a place with a picture. Unset: the page's surface inside a thin line.
         *
         * @docDefault filled
         */
        variant: {
            type: String as PropType<OptionValue<typeof options, 'variant'>>,
            default: undefined
        },
        /** A shadow for a quiet plan; a `featured` one has its own. Unset: css-ui's own. */
        elevation: {
            type: String as PropType<OptionValue<typeof options, 'elevation'>>,
            default: undefined
        },
        /** Large corners. Unset: css-ui's small ones. */
        shape: {
            type: String as PropType<OptionValue<typeof options, 'shape'>>,
            default: undefined
        },
        /** Blurs what is behind the plan. Only seen with `outlined`, `plain` or `transparent`. */
        blurred: { type: Boolean, default: false },
        /**
         * A thicker line on one side or on all, always, while `active`, or on hover. It has the
         * colour of the plan's line, not the role; `vars` with `border-color` changes it. Not seen on
         * a `featured` plan. Unset: none.
         */
        border: {
            type: [Object, Array] as PropType<CardBorder | readonly CardBorder[]>,
            default: undefined
        },
        /**
         * Colour role: the accent of a quiet plan, the fill of a `featured` one. The buttons take it
         * by themselves. Unset: the page's text colour.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * When the plan answers: on hover and while a button in it has keyboard focus, while
         * `active`, or always. Unset: it does not react.
         */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /**
         * Selected: writes the class `active`, which `animate="active"` answers to. Only a look.
         * Borders with `when: 'active'` answer to it too.
         */
        active: { type: Boolean, default: false },
        /** The plan does not react. Its buttons still work: disable them too. */
        disabled: { type: Boolean, default: false },
        /** Tag of the plan. */
        as: { type: String as PropType<'div' | 'article'>, default: 'div' },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /** What stands inside the heading. Wins over the prop. */
        title?: () => VNodeChild;
        /** The quiet line under the title, in place of `subtitle`. */
        subtitle?: () => VNodeChild;
        /**
         * In place of the figure; currency and period stay. `figure` is the written price,
         * `undefined` without one.
         */
        price?: (scope: { figure: string | undefined }) => VNodeChild;
        /** After `text`, in the same block. */
        default?: () => VNodeChild;
        /** What stands in one line of the list. Drawing nothing gives the plain text back. */
        feature?: (scope: { feature: string; index: number }) => VNodeChild;
        /** The buttons, as wide as the plan. One without `color` takes the plan's accent. */
        actions?: () => VNodeChild;
        /**
         * A small section at the bottom. In a wide plan it comes after the price box, beside it where
         * there is room.
         */
        footer?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        useColorCheck('UiCardPricing', element, () => props.color);

        const price = computed(() =>
            pricePieces(props.price, props.currency, props.currencyPlacement, props.locale)
        );

        const isWide = computed(() => props.layout === 'wide');

        useMisuseCheck(() => {
            if (typeof props.price === 'number' && !Number.isFinite(props.price))
                warn('UiCardPricing', '`price` is not a finite number: no price is drawn.');
            if (isWide.value && props.titlePlacement === 'header')
                warn(
                    'UiCardPricing',
                    'the title stays in the first block: a wide plan has no band.'
                );
            if (props.featured && (props.variant === 'outlined' || props.variant === 'plain'))
                warn(
                    'UiCardPricing',
                    '`variant="outlined"` and `"plain"` have no use on a `featured` plan, and with a colour role its title cannot be read.'
                );
        });

        /** Currency, figure and period in the order drawn. */
        const drawPrice = (): VNodeChild => {
            const { currency, figure, isCurrencyAfter } = price.value;
            const shown = orText(slots.price?.({ figure }), figure);
            if (!hasContent(shown)) return undefined;
            const sign = hasContent(currency) && (
                <span class={uiClass(parts.currency)}>{currency}</span>
            );
            return (
                // css-ui draws no space between the pieces: these are for copied and raw text.
                h(
                    'div',
                    { key: 'price', class: uiClass(parts.price) },
                    inPlaces([
                        !isCurrencyAfter && sign && [sign, ' '],
                        shown,
                        isCurrencyAfter && sign && [' ', sign],
                        hasContent(props.period) && [
                            ' ',
                            <span class={uiClass(parts.period)}>{props.period}</span>
                        ]
                    ])
                )
            );
        };

        const drawFeatures = (): VNodeChild => {
            // A line without words would be a lonely tick.
            const features = (props.features ?? []).filter((feature) => hasContent(feature));
            return (
                features.length > 0 && (
                    <ul key="features" class={uiClass(parts.features)}>
                        {features.map((feature, index) => (
                            <li key={index}>
                                {orText(slots.feature?.({ feature, index }), feature)}
                            </li>
                        ))}
                    </ul>
                )
            );
        };

        const drawTitle = (title: VNodeChild, isBand: boolean): VNodeChild =>
            h(
                headingTag(props.headingLevel, 'UiCardPricing'),
                { key: 'title', class: uiClass(isBand && parts.header, parts.title) },
                [title]
            );

        /** The parts in css-ui's order. Each has a key, so what an app puts in one keeps its state. */
        const drawParts = (): VNodeChild[] => {
            const title = orText(slots.title?.(), props.title);
            const isBand = hasContent(title) && props.titlePlacement === 'header' && !isWide.value;

            const head = [
                hasContent(props.badge) && <span class={uiClass(parts.badge)}>{props.badge}</span>,
                hasContent(title) && !isBand && drawTitle(title, false),
                drawQuiet(orText(slots.subtitle?.(), props.subtitle)),
                !isWide.value && drawPrice()
            ];
            const body = [hasContent(props.text) && <p>{props.text}</p>, slots.default?.()];
            const actions = slots.actions?.();
            const note = drawQuiet(props.note);
            const row = isWide.value ? [actions] : [actions, note];
            const buttons = hasContent(row) && (
                <div key="actions" class={uiClass(parts.actions)}>
                    {row}
                </div>
            );
            const aside = isWide.value && [drawPrice(), buttons, note];
            const footer = slots.footer?.();

            return [
                isBand && drawTitle(title, true),
                // Two blocks in a plain column, or the texts of a row would not be level.
                ...(isBand || isWide.value
                    ? [drawBlock('text', [...head, ...body])]
                    : [
                          drawBlock('head', head),
                          drawBlock('text', [...head.map(() => undefined), ...body])
                      ]),
                drawFeatures(),
                aside
                    ? hasContent(aside) &&
                      h('div', { key: 'aside', class: uiClass(parts.aside) }, inPlaces(aside))
                    : buttons,
                hasContent(footer) && (
                    <div key="footer" class={uiClass(parts.footer)}>
                        {footer}
                    </div>
                )
            ];
        };

        return () =>
            h(
                (props.as as typeof props.as | null) ?? 'div',
                {
                    ...varStyle(vars, props.vars),
                    ref: element,
                    class: uiClass(
                        parts.root,
                        optionClasses(options, { ...props, border: borderKeys(props.border) }),
                        roleClass(props.color)
                    )
                },
                inPlaces(drawParts())
            );
    }
});

/** css-ui's card for one plan. Never a link or a button: its buttons are. */
export const UiCardPricing = UiCardPricingRaw as unknown as PublicComponent<
    typeof UiCardPricingRaw,
    HTMLAttributes
>;

/** What `UiCardPricing` takes beside the native attributes of its root. */
export type UiCardPricingProps = OwnProps<typeof UiCardPricingRaw>;
