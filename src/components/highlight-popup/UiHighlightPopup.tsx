/**
 * @module
 * css-ui's fill that arrives behind the content, drawn on a tag or on another component. Nothing
 * opens: a popover is another component.
 */
import {
    Comment,
    defineComponent,
    Fragment,
    h,
    isVNode,
    mergeProps,
    type PropType,
    type SlotsType,
    Text,
    type VNode,
    type VNodeChild
} from 'vue';
import { useEffectHost } from '../../composables/index';
import {
    type Color,
    hasContent,
    type HostRuntime,
    type HostTarget,
    optionClasses,
    type OptionValue,
    type OwnProps,
    roleClass,
    takesWordsOf,
    type To,
    uiClass,
    type Vars,
    varStyle,
    type WrapperComponent
} from '../../internal/index';
import { options, parts, vars } from './UiHighlightPopup.options';

/** Whether slot content has no element in it. */
const isWithoutElements = (content: VNodeChild | VNode[]): boolean => {
    if (Array.isArray(content)) return content.every((child) => isWithoutElements(child));
    if (!isVNode(content)) return true;
    return content.type === Fragment
        ? isWithoutElements(content.children as VNodeChild)
        : content.type === Text || content.type === Comment;
};

/** css-ui bounces a direct `<span>`, so a text alone gets one. Anything else is the app's to wrap. */
const wrapText = (content: VNodeChild | VNode[]): VNodeChild =>
    // A list, because `h` takes a single node of a tag's slot for an object of slots.
    [hasContent(content) && isWithoutElements(content) ? <span>{content}</span> : content];

/** The fill as declared: what the API tables read. */
export const UiHighlightPopupRaw = defineComponent({
    name: 'UiHighlightPopup',
    props: {
        /**
         * The element or component that gets the effect. Unset: a `div`, or an `a` with `href` or
         * `to`.
         *
         * @docType tag name | component
         */
        as: { type: [String, Object, Function] as PropType<HostRuntime>, default: 'div' },
        /**
         * How the fill arrives. `horizontal`, `vertical`: opens from the centre. `explosion`: grows
         * from the centre as the border closes into it. `fill`: grows as an ellipse. `drop`: starts
         * larger and settles. `bounce`: grows, then bounces once with its text. `slide`: from the
         * bottom left corner.
         */
        motion: {
            type: String as PropType<OptionValue<typeof options, 'motion'>>,
            required: true
        },
        /** A border in the fill's colour, until the fill arrives. */
        outlined: { type: Boolean, default: false },
        /**
         * Swaps fill and text colour, for an element already filled in its colour role. Without a role it
         * changes nothing.
         */
        invert: { type: Boolean, default: false },
        /** Colour role. Unset: the role around it, or the page's text colour. */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * What brings the fill; `hover` also answers to keyboard focus, `active` needs `active`.
         * Unset: it never comes.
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
        /** No reaction, faded. A button or a link is really disabled, any other tag only looks so. */
        disabled: { type: Boolean, default: false },
        /** Address: the element becomes a link. For `target` or `rel` write `as="a"` too. */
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
         * css-ui's variables of this component, without their prefix. Unset: css-ui's values. The
         * element's own go in `style`.
         */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /**
         * The content. A component in `as` keeps all its own slots. With `motion="bounce"` a text
         * alone is put in one `<span>`.
         */
        default?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const host = useEffectHost(props, {
            name: 'UiHighlightPopup',
            tag: 'div',
            animate: () => props.animate
        });

        return () => {
            const { tag, attrs, words } = host.value;
            const { motion, outlined, invert } = props;
            const content: ((...scope: unknown[]) => VNodeChild) | undefined = slots.default;
            return h(
                tag,
                mergeProps(attrs, varStyle(vars, props.vars), {
                    class: uiClass(
                        parts.root,
                        optionClasses(options, { motion, outlined, invert, ...words }),
                        roleClass(words.color)
                    )
                }),
                // Without a default slot none is made up: a component may have a text of its own.
                motion === 'bounce' && content
                    ? { ...slots, default: (...scope: unknown[]) => wrapText(content(...scope)) }
                    : slots
            );
        };
    }
});

/** css-ui's fill behind a link, a button, or one of our components. */
export const UiHighlightPopup = UiHighlightPopupRaw as unknown as WrapperComponent<
    OwnProps<typeof UiHighlightPopupRaw>,
    'div'
>;

/** What `UiHighlightPopup` takes beside what its host takes. */
export type UiHighlightPopupProps = Omit<OwnProps<typeof UiHighlightPopupRaw>, 'as'> & {
    as?: HostTarget;
};
