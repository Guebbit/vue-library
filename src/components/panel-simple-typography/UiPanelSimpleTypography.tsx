/**
 * @module
 * css-ui's head of an article: a small overline, a title and a few paragraphs, as a block or as one
 * link.
 */
import {
    type AnchorHTMLAttributes,
    defineComponent,
    h,
    type PropType,
    shallowRef,
    type SlotsType,
    type VNode,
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
    slotClass,
    takesWordsOf,
    type To,
    uiClass,
    type Vars,
    varStyle
} from '../../internal/index';
import { options, parts, vars } from './UiPanelSimpleTypography.options';

/** css-ui's class for a paragraph; nothing for any other element of the app. */
const textClass = ({ type }: VNode): string | undefined => (type === 'p' ? parts.text : undefined);

/** The panel as declared: what the API tables read. */
export const UiPanelSimpleTypographyRaw = defineComponent({
    name: 'UiPanelSimpleTypography',
    props: {
        /**
         * Small text above the title, with a short line before it. The slot `overline` wins. Unset:
         * not drawn.
         */
        overline: { type: String, default: undefined },
        /** The heading. The slot `title` wins. Unset: no heading. */
        title: { type: String, default: undefined },
        /** Level of the heading, 1 to 6. The size stays the same. */
        headingLevel: { type: Number as PropType<HeadingLevel>, default: 3 },
        /**
         * One paragraph, or a list with one paragraph for each text. An empty text draws none. For
         * bold words or links use the default slot. Unset: no paragraph.
         */
        text: { type: [String, Array] as PropType<string | readonly string[]>, default: undefined },
        /**
         * Colour role of overline and title; the panel paints no background. Unset: both take the
         * text colour around them.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * What engages the panel: its colours change and the title gets a line. `hover` also answers
         * to keyboard focus, `active` needs `active` or `current`. Unset: it does not react.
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
        /** Tag of the root. Ignored when the panel is a link. */
        as: { type: String as PropType<'div' | 'article'>, default: 'div' },
        /** Makes the whole panel one link. */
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
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /** Content of the small text above the title. Wins over the prop. */
        overline?: () => VNodeChild;
        /** Content of the heading, inside its tag. Wins over the prop. */
        title?: () => VNodeChild;
        /**
         * More text, after `text`. Each `<p>` at the top gets css-ui's paragraph class; anything else
         * is left as it is.
         */
        default?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        const root = useRoot(props, { name: 'UiPanelSimpleTypography', tag: 'div' });

        useColorCheck('UiPanelSimpleTypography', element, () => props.color);

        useNameCheck('UiPanelSimpleTypography', element, root);

        useNestedControlCheck('UiPanelSimpleTypography', element, root);

        return () => {
            const { tag, attrs, isActive } = root.value;
            const overline = orText(slots.overline?.(), props.overline);
            const title = orText(slots.title?.(), props.title);
            return h(
                tag,
                {
                    ...attrs,
                    ...varStyle(vars, props.vars),
                    ref: element,
                    class: uiClass(
                        parts.root,
                        optionClasses(options, {
                            animate: props.animate,
                            active: isActive
                        }),
                        roleClass(props.color)
                    )
                },
                inPlaces([
                    hasContent(overline) && <div class={uiClass(parts.overline)}>{overline}</div>,
                    hasContent(title) &&
                        h(
                            headingTag(props.headingLevel, 'UiPanelSimpleTypography'),
                            { class: uiClass(parts.title) },
                            [title]
                        ),
                    [props.text ?? []]
                        .flat()
                        .filter(Boolean)
                        .map((text) => <p class={uiClass(parts.text)}>{text}</p>),
                    slotClass(slots.default?.(), textClass)
                ])
            );
        };
    }
});

/** css-ui's overline, title and paragraphs. A block, or one link with `href` or `to`. */
export const UiPanelSimpleTypography = UiPanelSimpleTypographyRaw as unknown as PublicComponent<
    typeof UiPanelSimpleTypographyRaw,
    AnchorHTMLAttributes
>;

/** What `UiPanelSimpleTypography` takes beside the native attributes of its root. */
export type UiPanelSimpleTypographyProps = OwnProps<typeof UiPanelSimpleTypographyRaw>;
