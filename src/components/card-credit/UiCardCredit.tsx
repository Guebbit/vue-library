/**
 * @module
 * css-ui's credit card, drawn in svg with a front and a back. A picture of what the props say: it
 * keeps, checks and sends nothing.
 */
import {
    defineComponent,
    h,
    type PropType,
    shallowRef,
    type SlotsType,
    useModel,
    type VNodeChild
} from 'vue';
import {
    useColorCheck,
    useMisuseCheck,
    useNestedControlCheck,
    useRoot
} from '../../composables/index';
import {
    type Color,
    hasContent,
    type LinkRootAttributes,
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicComponent,
    roleClass,
    slotClass,
    takesWordsOf,
    type To,
    uiClass,
    type Vars,
    varStyle,
    warn
} from '../../internal/index';
import { type CardWords, drawBack, drawFront } from './CardCreditDrawing';
import { describeCard, drawnNumber, textOf } from './card-credit-text';
import { options, parts, vars } from './UiCardCredit.options';

/**
 * A text without a run-time type. Vue's own warning about a wrong type prints every prop of the
 * component, and with them the whole card number. TypeScript still checks it.
 */
const uncheckedText = null as PropType<string> | null;

/** The words css-ui prints. */
const ENGLISH: CardWords = {
    number: 'card number',
    email: 'email',
    holder: 'cardholder name',
    expiration: 'expiration',
    securityCode: 'security code',
    valid: 'VALID',
    thru: 'THRU'
};

/** Whether the app gave nothing. `''` is given: a form that is still empty. */
const isMissing = (value: unknown): boolean => value === undefined || value === null;

/** The app's words, each on its own: one that is missing stays English. */
const wordsOf = (own: Partial<CardWords> | null | undefined): CardWords => {
    const given = Object.entries<string | null | undefined>(own ?? {});
    return { ...ENGLISH, ...Object.fromEntries(given.filter(([, word]) => !isMissing(word))) };
};

/** The card as declared: what the API tables read. */
export const UiCardCreditRaw = defineComponent({
    name: 'UiCardCredit',
    props: {
        /**
         * `email` draws an address in place of number and date, and no security code. Unset: `card`.
         *
         * @docDefault card
         */
        mode: {
            type: String as PropType<OptionValue<typeof options, 'mode'>>,
            default: undefined
        },
        /**
         * The holder's name, on the front in capitals and on the back as the signature. `''` draws
         * nothing.
         */
        holder: { type: uncheckedText, required: true },
        /**
         * Card number. Required unless `mode="email"`. Only digits are grouped in fours, anything
         * else keeps its own spacing: `3782 822463 10005`. `''` draws nothing.
         */
        number: { type: uncheckedText, default: undefined },
        /**
         * Expiry date, drawn as given: `10/25`. Required unless `mode="email"`. `''` draws nothing.
         */
        expiration: { type: uncheckedText, default: undefined },
        /** Address, only with `mode="email"` and required there. */
        email: { type: uncheckedText, default: undefined },
        /**
         * Draws the whole number. Unset: the last four digits, and the others are not in the page's
         * HTML.
         */
        showNumber: { type: Boolean, default: false },
        /**
         * Shows the back; `v-model:flipped`. With `as="button"` a press changes it. `false` does not
         * stop `animate`. Unset: only `animate` turns the card.
         */
        flipped: { type: Boolean, default: undefined },
        /**
         * When the card turns by itself: on hover and keyboard focus, or `always` turned. Unset: it
         * does not.
         */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /**
         * Accessible name, all a screen reader hears of the card. Unset or blank: `Credit card ending
         * in 8210`, `Credit card`, or `Card of` and the address.
         *
         * @docDefault Credit card ending in …
         */
        label: { type: String, default: undefined },
        /**
         * The small words printed on the card, each on its own. Unset: English.
         *
         * @docType { number?: string; email?: string; holder?: string; expiration?: string; securityCode?: string; valid?: string; thru?: string }
         * @docDefault English
         */
        labels: { type: Object as PropType<Partial<CardWords>>, default: undefined },
        /** A shadow under both sides. Unset: none. */
        elevation: {
            type: String as PropType<OptionValue<typeof options, 'elevation'>>,
            default: undefined
        },
        /** Colour role of the card and its texts. Unset: the page's text colour. */
        color: { type: String as PropType<Color>, default: undefined },
        /** Tag of the card. Ignored when it is a link. */
        as: { type: String as PropType<'div' | 'button'>, default: 'div' },
        /** Makes the card a link. Unset: no link. */
        href: { type: String, default: undefined },
        /**
         * Router address: makes it a link. Wins over `href`.
         *
         * @docType string | RouteLocationRaw
         */
        to: { type: [String, Object] as PropType<To> },
        /**
         * The open page: writes `aria-current="page"`. Unset: not marked.
         */
        current: { type: Boolean, default: undefined },
        /** The card does not turn, and a link or button does nothing. */
        disabled: { type: Boolean, default: false },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    emits: {
        /** The other side was asked for: a press on `as="button"` while `flipped` is set. */
        'update:flipped': (_flipped: boolean) => true
    },
    slots: Object as SlotsType<{
        /**
         * An `<svg>` or `<img>`, top right of the front. It gets css-ui's class by itself. Unset: no
         * logo.
         */
        logo?: () => VNodeChild;
    }>,
    setup(props, { attrs, slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        const flipped = useModel(props, 'flipped');

        const root = useRoot(props, { name: 'UiCardCredit', tag: 'div' });

        useColorCheck('UiCardCredit', element, () => props.color);

        useNestedControlCheck('UiCardCredit', element, root);

        // The names of the props alone: a warning may never hold a card number.
        useMisuseCheck(() => {
            const isEmail = props.mode === 'email';
            for (const prop of ['number', 'expiration'] as const) {
                if (isEmail && !isMissing(props[prop]))
                    warn('UiCardCredit', `\`${prop}\` is not drawn with \`mode="email"\`.`);
                if (!isEmail && isMissing(props[prop]))
                    warn('UiCardCredit', `\`${prop}\` is missing. Give \`''\` to draw none.`);
            }
            if (isEmail && isMissing(props.email))
                warn('UiCardCredit', '`mode="email"` needs `email`.');
            if (!isEmail && !isMissing(props.email))
                warn('UiCardCredit', '`email` is drawn only with `mode="email"`.');
        });

        /** What a screen reader is told: one name, and nothing where the app hides the card. */
        const nameAttributes = (): Record<string, unknown> => {
            // Named, because the root writes a `label` by itself.
            if (String(attrs['aria-hidden']) === 'true') return { 'aria-label': undefined };
            const name = props.label?.trim()
                ? props.label
                : describeCard({
                      isEmail: props.mode === 'email',
                      number: props.number,
                      email: props.email
                  });
            if (root.value.control) return { 'aria-label': name };
            return {
                role: 'img',
                'aria-label': name,
                // css-ui turns the card on focus, too: without a stop only a pointer would see the back.
                ...(props.animate === 'hover' && !props.disabled && { tabindex: 0 })
            };
        };

        /** The state of a card that is turned by a press. */
        const pressAttributes = (): Record<string, unknown> => {
            const isFlipped = (flipped.value as boolean | null | undefined) ?? undefined;
            if (root.value.control !== 'button' || isFlipped === undefined) return {};
            return {
                'aria-pressed': isFlipped,
                onClick: () => {
                    flipped.value = !isFlipped;
                }
            };
        };

        /** The part that turns. Both sides are always there, so a screen reader may read neither. */
        const drawSides = (): VNodeChild => {
            const isEmail = props.mode === 'email';
            const texts = {
                isEmail,
                number: isEmail ? textOf(props.email) : drawnNumber(props.number, props.showNumber),
                holder: textOf(props.holder),
                expiration: isEmail ? '' : textOf(props.expiration)
            };
            const words = wordsOf(props.labels);
            const logo = slots.logo?.();
            return (
                <div class={uiClass(parts.turner)} aria-hidden="true">
                    <div class={uiClass(parts.frontSide)}>
                        {hasContent(logo) && slotClass(logo, parts.logo)}
                        {drawFront(texts, words)}
                    </div>
                    <div class={uiClass(parts.backSide)}>{drawBack(texts, words)}</div>
                </div>
            );
        };

        return () => {
            const { tag, attrs: rootAttributes, control } = root.value;
            return h(
                tag,
                {
                    ...rootAttributes,
                    ...nameAttributes(),
                    ...pressAttributes(),
                    ...varStyle(vars, props.vars),
                    ref: element,
                    class: uiClass(
                        parts.root,
                        optionClasses(options, {
                            ...props,
                            flipped: flipped.value,
                            // A link says it by its ARIA state and a button natively: css-ui reads both.
                            disabled: props.disabled && !control
                        }),
                        roleClass(props.color)
                    )
                },
                [drawSides()]
            );
        };
    }
});

/** Which texts belong to which mode. */
type CardCreditRules =
    | { mode?: 'card'; number: string; expiration: string; email?: undefined }
    | { mode: 'email'; email: string; number?: undefined; expiration?: undefined };

/** css-ui's credit card: a picture, a button that turns it, or a link. */
export const UiCardCredit = UiCardCreditRaw as unknown as PublicComponent<
    typeof UiCardCreditRaw,
    LinkRootAttributes,
    CardCreditRules
>;

/** What `UiCardCredit` takes beside the native attributes of its root. */
export type UiCardCreditProps = OwnProps<typeof UiCardCreditRaw> & CardCreditRules;
