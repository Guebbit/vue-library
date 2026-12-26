/**
 * @module
 * css-ui's text: an icon beside a short label, or above it, as a text, a link or a button.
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
    type Color,
    hasContent,
    type IconPlacement,
    type LinkRootAttributes,
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicComponent,
    roleClass,
    takesWordsOf,
    type To,
    uiClass,
    type Vars,
    varStyle
} from '../../internal/index';
import { options, parts, vars } from './UiText.options';

/** The text as declared: what the API tables read. */
export const UiTextRaw = defineComponent({
    name: 'UiText',
    props: {
        /**
         * The root element when there is no link. Unset is `span`. A `button` does not send a form
         * unless you write `type="submit"`.
         */
        as: { type: String as PropType<'span' | 'button'>, default: 'span' },
        /** Makes it a link. */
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
         * What engages the icon: `hover` (keyboard focus too), `active` (while `active` or
         * `current`) or `always`. Unset: it never moves.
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
        /** Faded, no reaction. A button cannot be pressed, a link loses its address. */
        disabled: { type: Boolean, default: false },
        /**
         * The accessible name of a link or a button without words. Unset: the text is the name. Not
         * written on a plain text.
         */
        label: { type: String, default: undefined },
        /**
         * The icon before or after the label. Unset is `start`.
         *
         * @docDefault start
         */
        iconPlacement: { type: String as PropType<IconPlacement>, default: undefined },
        /** Icon above the label, both centred. With `iconPlacement="end"`, below it. */
        column: { type: Boolean, default: false },
        /** Engaged, the icon flattens instead of turning. */
        squeeze: { type: Boolean, default: false },
        /**
         * Colour role of the icon; the label keeps the colour of its place. Unset takes the role
         * around it, or the page's text colour.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /**
         * The label. Put text mixed with elements in one `<span>`, or the spaces between them are
         * lost.
         */
        default?: () => VNodeChild;
        /**
         * An svg, an `<img>` with `width` and `height`, or a character. Its box is written for you,
         * so give it no css-ui class. Hide it from screen readers when it is decoration.
         */
        icon?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        const root = useRoot(props, { name: 'UiText', tag: 'span' });

        useColorCheck('UiText', element, () => props.color);

        useNameCheck('UiText', element, root, { label: () => props.label });

        useNestedControlCheck('UiText', element, root);

        return () => {
            const { tag, attrs, isActive } = root.value;
            const icon = slots.icon?.();
            const box = hasContent(icon) && h('span', { class: uiClass(parts.icon) }, [icon]);
            const isEnd = props.iconPlacement === 'end';
            const classes = optionClasses(options, {
                ...props,
                active: isActive,
                // A button has the attribute, which css-ui draws the same.
                disabled: props.disabled && tag !== 'button'
            });
            return h(
                tag,
                {
                    ...attrs,
                    ...varStyle(vars, props.vars),
                    ref: element,
                    class: uiClass(parts.root, classes, roleClass(props.color))
                },
                // Three places, always: the label keeps its state when the icon comes and goes.
                [!isEnd && box, slots.default?.(), isEnd && box]
            );
        };
    }
});

/** css-ui's icon with a label. A `<span>`, a link with `href` or `to`, or a `<button>`. */
export const UiText = UiTextRaw as unknown as PublicComponent<typeof UiTextRaw, LinkRootAttributes>;

/** What `UiText` takes beside the native attributes of a button or a link. */
export type UiTextProps = OwnProps<typeof UiTextRaw>;
