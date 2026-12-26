/**
 * @module
 * css-ui's three chevrons that fall and fade under a short label: a hint that the page goes on below.
 */
import {
    type AnchorHTMLAttributes,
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
import { options, parts, vars } from './UiAnimationScrollDownArrow.options';

const NAME = 'UiAnimationScrollDownArrow';

/** The component as declared: what the API tables read. */
export const UiAnimationScrollDownArrowRaw = defineComponent({
    name: 'UiAnimationScrollDownArrow',
    props: {
        /**
         * Address of the next section, such as `#content`. Unset, and without `to`: a plain box,
         * only decoration.
         */
        href: { type: String, default: undefined },
        /**
         * Router address: makes it a link. Wins over `href`.
         *
         * @docType string | RouteLocationRaw
         */
        to: { type: [String, Object] as PropType<To> },
        /**
         * Accessible name of the link, written as `aria-label`. Needed when the slot has no words;
         * beside words it is what is read, so repeat them in it. Unset: the words are the name. Not
         * written on a plain box.
         */
        label: { type: String, default: undefined },
        /**
         * Unset: falls without end, in the resting colour. `always` is faster and in the active
         * colour. `hover` stands still until pointer or keyboard focus, `active` until `active`,
         * `once` runs one loop.
         *
         * @docDefault runs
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
        /** Faded and still; a link cannot be reached or followed. Unset: off. */
        disabled: { type: Boolean, default: false },
        /**
         * Colour role of the chevrons; the words keep the page's text colour. Unset: the page's
         * text colour.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /**
         * The visible words above the chevrons, drawn in capitals. Empty: no element for them, and a
         * link needs `label`.
         */
        default?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        const root = useRoot(props, { name: NAME, tag: 'div' });

        useColorCheck(NAME, element, () => props.color);

        useNameCheck(NAME, element, root, { label: () => props.label });

        useNestedControlCheck(NAME, element, root);

        return () => {
            const { tag, isLink, attrs } = root.value;
            const words = slots.default?.();
            return h(
                tag,
                {
                    ...attrs,
                    ...varStyle(vars, props.vars),
                    ref: element,
                    class: uiClass(
                        parts.root,
                        optionClasses(options, props),
                        roleClass(props.color)
                    ),
                    // Without words and without a link there is nothing to read.
                    ...(!isLink && !hasContent(words) && { 'aria-hidden': 'true' })
                },
                [
                    <div />,
                    <div />,
                    <div />,
                    hasContent(words) && <span class={uiClass(parts.text)}>{words}</span>
                ]
            );
        };
    }
});

/** css-ui's falling chevrons. A link with `href` or `to`, else a plain box. */
export const UiAnimationScrollDownArrow =
    UiAnimationScrollDownArrowRaw as unknown as PublicComponent<
        typeof UiAnimationScrollDownArrowRaw,
        AnchorHTMLAttributes
    >;

/** What `UiAnimationScrollDownArrow` takes beside the native attributes of its root. */
export type UiAnimationScrollDownArrowProps = OwnProps<typeof UiAnimationScrollDownArrowRaw>;
