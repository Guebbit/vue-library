/**
 * @module
 * css-ui's panel with a title, a text and buttons on a picture: the hero of a page, or a banner.
 */
import {
    defineComponent,
    h,
    type HTMLAttributes,
    type PropType,
    shallowRef,
    type SlotsType,
    type VNodeChild
} from 'vue';
import { useColorCheck } from '../../composables/index';
import {
    inPlaces,
    type Color,
    hasContent,
    type HeadingLevel,
    headingTag,
    type ImageSource,
    optionClasses,
    type OptionValue,
    orText,
    type OwnProps,
    type PublicComponent,
    roleClass,
    uiClass,
    type Vars,
    varStyle
} from '../../internal/index';
import { drawLayers, overlayWord } from '../panel/draw-layers';
import { options, parts, vars } from './UiPanelAction.options';

/** The panel as declared: what the API tables read. */
export const UiPanelActionRaw = defineComponent({
    name: 'UiPanelAction',
    props: {
        /** The title, drawn as a heading. The slot `title` wins over it. Unset: no heading. */
        title: { type: String, default: undefined },
        /** Level of the heading, 1 to 6. It changes the tag, not the look. */
        headingLevel: { type: Number as PropType<HeadingLevel>, default: 3 },
        /**
         * The text under the title, as one paragraph. For more, use the default slot. Unset: no
         * paragraph.
         */
        text: { type: String, default: undefined },
        /**
         * The picture behind the text. `alt` is required: `''` when it only decorates. Unset: no
         * picture; the slot `media` takes a video or anything else.
         */
        image: { type: Object as PropType<ImageSource>, default: undefined },
        /**
         * Dark layer between picture and text. `gradient` darkens only the foot: use it with
         * `placement="bottom"`. Unset: the text has only its shadow, enough on a dark picture, not
         * on a light one.
         */
        overlay: {
            type: [Boolean, String] as PropType<boolean | OptionValue<typeof options, 'overlay'>>,
            default: false
        },
        /**
         * Where title, text and actions stand in a panel taller than they are. `center` also centres
         * the lines, unless the actions stand beside the text. Unset: at the top.
         *
         * @docDefault top
         */
        placement: {
            type: String as PropType<OptionValue<typeof options, 'placement'>>,
            default: undefined
        },
        /**
         * Where the actions stand. `left` and `right` put them beside the text while there is room,
         * else under it; on right-to-left pages the two sides change places. Unset: below.
         *
         * @docDefault below
         */
        actionsPlacement: {
            type: String as PropType<OptionValue<typeof options, 'actionsPlacement'>>,
            default: undefined
        },
        /**
         * The picture sets the height of the panel. Keep the text short: a longer one runs out at
         * the bottom. Unset: the content sets it, and `min-height` makes it taller.
         */
        sizeFromMedia: { type: Boolean, default: false },
        /**
         * Colour role of the buttons inside. It never colours the panel. Unset: the buttons keep the
         * colours around the panel.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /** Tag of the panel. */
        as: { type: String as PropType<'div' | 'section' | 'header' | 'article'>, default: 'div' },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /** What stands inside the heading, in place of `title`. */
        title?: () => VNodeChild;
        /**
         * More content after `text`. Give elements, not bare text: spacing and line length are set
         * on elements.
         */
        default?: () => VNodeChild;
        /** The buttons. The panel lays out their row; their look is the button's own. */
        actions?: () => VNodeChild;
        /**
         * A video, a `<div>` with a CSS picture, or an iframe inside a `<div>`. Each top element
         * becomes a layer behind the text, after `image`; the last one lies in front.
         */
        media?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        useColorCheck('UiPanelAction', element, () => props.color);

        /** Title, text and actions; nothing when there is none of them. */
        const drawContent = (): VNodeChild => {
            const title = orText(slots.title?.(), props.title);
            const text = [
                hasContent(title) &&
                    h(
                        headingTag(props.headingLevel, 'UiPanelAction'),
                        { class: uiClass(parts.title) },
                        [title]
                    ),
                props.text && <p>{props.text}</p>,
                slots.default?.()
            ];
            const actions = slots.actions?.();
            if (!hasContent([text, actions])) return undefined;
            // Beside the actions the text is one column, in css-ui's plain box.
            const isBeside =
                props.actionsPlacement === 'left' || props.actionsPlacement === 'right';
            return (
                <div class={uiClass(parts.content)}>
                    {isBeside && hasContent(text) ? h('div', inPlaces(text)) : inPlaces(text)}
                    {hasContent(actions) && <div class={uiClass(parts.actions)}>{actions}</div>}
                </div>
            );
        };

        return () =>
            h(
                (props.as as string | null) ?? 'div',
                {
                    ...varStyle(vars, props.vars),
                    ref: element,
                    class: uiClass(
                        parts.root,
                        optionClasses(options, {
                            ...props,
                            overlay: overlayWord(props.overlay)
                        }),
                        roleClass(props.color)
                    )
                },
                inPlaces([...drawLayers(props, slots.media?.()), drawContent()])
            );
    }
});

/** css-ui's panel with a title, a text and buttons. */
export const UiPanelAction = UiPanelActionRaw as unknown as PublicComponent<
    typeof UiPanelActionRaw,
    HTMLAttributes
>;

/** What `UiPanelAction` takes beside the native attributes of its root. */
export type UiPanelActionProps = OwnProps<typeof UiPanelActionRaw>;
