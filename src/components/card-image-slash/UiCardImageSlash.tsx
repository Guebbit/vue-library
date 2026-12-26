/**
 * @module
 * css-ui's card with a picture cut by a diagonal, the text beside it, and up to three actions along
 * the cut.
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
import { useColorCheck, useMisuseCheck } from '../../composables/index';
import {
    inPlaces,
    borderKeys,
    type CardBorder,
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
    slotClass,
    takesWordsOf,
    uiClass,
    type Vars,
    varStyle,
    warn
} from '../../internal/index';
import { options, parts, vars } from './UiCardImageSlash.options';

/** How many actions css-ui draws: it hides the rest. */
const MOST_ACTIONS = 3;

/** The card as declared: what the API tables read. */
export const UiCardImageSlashRaw = defineComponent({
    name: 'UiCardImageSlash',
    props: {
        /** The heading. The slot `title` wins. Unset: no heading. */
        title: { type: String, default: undefined },
        /** Level of the heading, 1 to 6. The size stays the same. */
        headingLevel: { type: Number as PropType<HeadingLevel>, default: 3 },
        /** A quiet line under the title, never a heading. The slot `subtitle` wins. Unset: none. */
        subtitle: { type: String, default: undefined },
        /**
         * The picture, cut by the diagonal. `alt` is required: `''` when it only decorates. The
         * slot `media` wins. Unset: none; with actions their half stays empty.
         */
        image: { type: Object as PropType<ImageSource>, default: undefined },
        /**
         * Side of the picture, the same on right-to-left pages. In a card up to 500px wide
         * `media-left` lies above the text and `media-right` below it. Unset: `media-left`.
         *
         * @docDefault media-left
         */
        direction: {
            type: String as PropType<OptionValue<typeof options, 'direction'>>,
            default: undefined
        },
        /**
         * Fill and border. Unset: filled with the role, or with the page's surface.
         *
         * @docDefault filled
         */
        variant: {
            type: String as PropType<OptionValue<typeof options, 'variant'>>,
            default: undefined
        },
        /** Depth. Unset: css-ui's shadow. */
        elevation: {
            type: String as PropType<OptionValue<typeof options, 'elevation'>>,
            default: undefined
        },
        /** Large corners. Unset: css-ui's small ones. */
        shape: {
            type: String as PropType<OptionValue<typeof options, 'shape'>>,
            default: undefined
        },
        /** Blurs what is behind the card. Only seen with `outlined`, `plain` or `transparent`. */
        blurred: { type: Boolean, default: false },
        /**
         * A line on one side or on all, always, while `active`, or on hover and keyboard focus.
         * Give a list for several sides. Unset: none.
         */
        border: {
            type: [Object, Array] as PropType<CardBorder | readonly CardBorder[]>,
            default: undefined
        },
        /**
         * Colour role of the card; the actions inside take it too. Unset: the page's surface and
         * text.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * When the card answers: on hover and on keyboard focus of an action inside, while
         * `active`, or always. Unset: it stays still.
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
        /** The card does not react. Only a look: its actions still work, disable each one. */
        disabled: { type: Boolean, default: false },
        /** Tag of the card. */
        as: { type: String as PropType<'div' | 'article'>, default: 'div' },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /**
         * A video, or a `<div>` with a CSS picture, in place of `image`. Each top element is cut by
         * the diagonal.
         */
        media?: () => VNodeChild;
        /**
         * Up to three icon buttons, which step along the cut. Each must be a top element of the
         * slot. A fourth is hidden, with a warning.
         */
        actions?: () => VNodeChild;
        /** What stands inside the heading, in place of `title`. */
        title?: () => VNodeChild;
        /**
         * What stands inside the quiet line, in place of `subtitle`. Text and inline elements only.
         */
        subtitle?: () => VNodeChild;
        /**
         * The text, after title and subtitle. Give elements such as `<p>`: css-ui spaces those, not
         * bare text.
         */
        default?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        const actionsRow = shallowRef<HTMLElement | null>(null);

        useColorCheck('UiCardImageSlash', element, () => props.color);

        useMisuseCheck(() => {
            if ((actionsRow.value?.childElementCount ?? 0) > MOST_ACTIONS)
                warn('UiCardImageSlash', 'only three actions are shown, the others are hidden.');
        });

        /** The picture and the actions, which css-ui places by it. */
        const drawPicture = (): VNodeChild => {
            const mediaSlot = slots.media?.();
            const media = hasContent(mediaSlot)
                ? slotClass(mediaSlot, parts.background)
                : props.image && (
                      <img
                          {...props.image}
                          alt={props.image.alt}
                          class={uiClass(parts.background)}
                      />
                  );
            const actions = slots.actions?.();
            const hasActions = hasContent(actions);
            return (
                (hasContent(media) || hasActions) && (
                    <div key="picture" class={uiClass(parts.mediaWrapper)}>
                        {media}
                        {hasActions && (
                            <div key="actions" ref={actionsRow} class={uiClass(parts.actions)}>
                                {actions}
                            </div>
                        )}
                    </div>
                )
            );
        };

        /** Title, subtitle and text. */
        const drawContent = (): VNodeChild => {
            const title = orText(slots.title?.(), props.title);
            const subtitle = orText(slots.subtitle?.(), props.subtitle);
            const content = [
                hasContent(title) &&
                    h(
                        headingTag(props.headingLevel, 'UiCardImageSlash'),
                        { class: uiClass(parts.title) },
                        [title]
                    ),
                hasContent(subtitle) && <p class={uiClass(parts.subtitle)}>{subtitle}</p>,
                slots.default?.()
            ];
            return (
                hasContent(content) &&
                h('div', { key: 'content', class: uiClass(parts.content) }, inPlaces(content))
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
                        optionClasses(options, { ...props, border: borderKeys(props.border) }),
                        roleClass(props.color)
                    )
                },
                [drawPicture(), drawContent()]
            );
    }
});

/** css-ui's card with a picture cut by a diagonal. */
export const UiCardImageSlash = UiCardImageSlashRaw as unknown as PublicComponent<
    typeof UiCardImageSlashRaw,
    HTMLAttributes
>;

/** What `UiCardImageSlash` takes beside the native attributes of its root. */
export type UiCardImageSlashProps = OwnProps<typeof UiCardImageSlashRaw>;
