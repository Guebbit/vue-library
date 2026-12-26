/**
 * @module
 * One slab of css-ui's deck: a text column and a picture. Its tone and its place in the pile come
 * from where it stands among its brothers.
 */
import {
    defineComponent,
    h,
    type HTMLAttributes,
    inject,
    type PropType,
    shallowRef,
    type SlotsType,
    type VNode,
    type VNodeChild
} from 'vue';
import { useColorCheck, useMisuseCheck } from '../../composables/index';
import {
    inPlaces,
    type Color,
    hasContent,
    type HeadingLevel,
    headingTag,
    type ImageSource,
    optionClasses,
    orText,
    type OwnProps,
    type PublicComponent,
    roleClass,
    slotClass,
    uiClass,
    type Vars,
    varStyle,
    warn
} from '../../internal/index';
import { slabTagKey } from './panel-stack-context';
import { options, parts, vars } from './UiPanelStackSlab.options';

/** css-ui's class for a paragraph; nothing for any other element of the app. */
const textClass = ({ type }: VNode): string | undefined => (type === 'p' ? parts.text : undefined);

/** css-ui's class for a plain link. A component may be a button of its own look. */
const linkClass = ({ type }: VNode): string | undefined => (type === 'a' ? parts.link : undefined);

/** The slab as declared: what the API tables read. */
export const UiPanelStackSlabRaw = defineComponent({
    name: 'UiPanelStackSlab',
    props: {
        /**
         * A big figure or short word at the head: `24/7`. Unset: none, or the deck's own with
         * `numbered`.
         */
        number: { type: String, default: undefined },
        /**
         * Small line in capitals above the title. Without a number it stands at the head of the slab.
         * The slot `overline` wins. Unset: not drawn.
         */
        overline: { type: String, default: undefined },
        /** The heading. The slot `title` wins. Unset: no heading. */
        title: { type: String, default: undefined },
        /** Level of the heading, 1 to 6. The size stays the same. */
        headingLevel: { type: Number as PropType<HeadingLevel>, default: 3 },
        /** The running text. For more, use the default slot. Unset: none. */
        text: { type: String, default: undefined },
        /**
         * The picture: under the text, beside it on a wide deck. Always cropped to fit. The slot
         * `media` wins. Unset: the text takes the whole slab.
         */
        image: { type: Object as PropType<ImageSource>, default: undefined },
        /** This slab does not stick. For one that is taller than the screen. */
        loose: { type: Boolean, default: false },
        /** Fills the slab with the role. Unset: the tone of its place in the deck. */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * css-ui's variables of this component, without their prefix. Unset: css-ui's values. The two
         * colours of this slab; all others go on the deck.
         */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /** Content of the small line above the title. Wins over the prop. */
        overline?: () => VNodeChild;
        /** Content of the heading, inside its tag. Wins over the prop. */
        title?: () => VNodeChild;
        /**
         * More content, after `text`. Each `<p>` at the top gets css-ui's paragraph class; anything
         * else is left as it is.
         */
        default?: () => VNodeChild;
        /**
         * Links and buttons in a row. A plain `<a>` gets css-ui's link look by itself. Only words,
         * links and buttons: the row is a `<p>`.
         */
        actions?: () => VNodeChild;
        /**
         * Your own picture, drawing or video in place of `image`. One element; it gets css-ui's class
         * by itself.
         */
        media?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        const tag = inject(slabTagKey, undefined);

        useColorCheck('UiPanelStackSlab', element, () => props.color);

        useMisuseCheck(() => {
            if (!tag)
                warn('UiPanelStackSlab', 'it stands outside a UiPanelStack, so nothing piles up.');
        });

        return () => {
            const overline = orText(slots.overline?.(), props.overline);
            const title = orText(slots.title?.(), props.title);
            const actions = slots.actions?.();
            const media = slots.media?.();
            const { image } = props;
            return h(
                tag?.value ?? 'div',
                {
                    ...varStyle(vars, props.vars),
                    ref: element,
                    class: uiClass(
                        parts.root,
                        optionClasses(options, props),
                        roleClass(props.color)
                    )
                },
                [
                    h(
                        'div',
                        { class: uiClass(parts.body) },
                        inPlaces([
                            props.number && (
                                <span key="number" class={uiClass(parts.number)}>
                                    {props.number}
                                </span>
                            ),
                            hasContent(overline) && (
                                <p key="overline" class={uiClass(parts.overline)}>
                                    {overline}
                                </p>
                            ),
                            hasContent(title) &&
                                h(
                                    headingTag(props.headingLevel, 'UiPanelStackSlab'),
                                    { key: 'title', class: uiClass(parts.title) },
                                    [title]
                                ),
                            props.text && (
                                <p key="text" class={uiClass(parts.text)}>
                                    {props.text}
                                </p>
                            ),
                            slotClass(slots.default?.(), textClass),
                            hasContent(actions) && (
                                <p key="actions" class={uiClass(parts.actions)}>
                                    {slotClass(actions, linkClass)}
                                </p>
                            )
                        ])
                    ),
                    hasContent(media)
                        ? slotClass(media, parts.media)
                        : image && <img {...image} alt={image.alt} class={uiClass(parts.media)} />
                ]
            );
        };
    }
});

/** One slab of `UiPanelStack`. Its tag follows the deck: `li` in a list, else `div`. */
export const UiPanelStackSlab = UiPanelStackSlabRaw as unknown as PublicComponent<
    typeof UiPanelStackSlabRaw,
    HTMLAttributes
>;

/** What `UiPanelStackSlab` takes beside the native attributes of its root. */
export type UiPanelStackSlabProps = OwnProps<typeof UiPanelStackSlabRaw>;
