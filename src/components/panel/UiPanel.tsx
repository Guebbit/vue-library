/**
 * @module
 * css-ui's panel: content on a picture, a video or a page, with a scrim between them.
 */
import {
    defineComponent,
    h,
    type HTMLAttributes,
    type IframeHTMLAttributes,
    type PropType,
    type SlotsType,
    type VNodeChild
} from 'vue';
import {
    inPlaces,
    hasContent,
    type ImageSource,
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicComponent,
    uiClass,
    type Vars,
    varStyle
} from '../../internal/index';
import { drawLayers, overlayWord } from './draw-layers';
import { options, parts, vars } from './UiPanel.options';

/** A page behind the content: the attributes of an `<iframe>`, two of them required. */
export interface PanelIframe extends IframeHTMLAttributes {
    src: string;
    /** What the page is, for a screen reader. */
    title: string;
}

/** The page in css-ui's box. The browser's own border goes, unless the app asks for one. */
const drawIframe = (iframe: PanelIframe): VNodeChild => (
    <div class={uiClass(parts.background)}>
        <iframe style="border: none" {...iframe} title={iframe.title} />
    </div>
);

/** The panel as declared: what the API tables read. */
export const UiPanelRaw = defineComponent({
    name: 'UiPanel',
    props: {
        /**
         * The picture behind the content, cropped to cover. `alt` is required: `''` when it only
         * decorates. Unset: no picture; the slot `media` takes a video or anything else.
         */
        image: { type: Object as PropType<ImageSource>, default: undefined },
        /**
         * A page behind the content: the attributes of an `<iframe>`. `src` and `title` are
         * required. With `sizeFromMedia` it needs the variable `aspect-ratio`. Unset: none.
         */
        iframe: { type: Object as PropType<PanelIframe>, default: undefined },
        /**
         * Dark layer between media and content. `gradient` darkens only the foot: use it with
         * `placement="bottom"` and keep the text in the lower 40 %. Unset: over media the text has
         * only a shadow, enough on a dark picture, not on a light one.
         */
        overlay: {
            type: [Boolean, String] as PropType<boolean | OptionValue<typeof options, 'overlay'>>,
            default: false
        },
        /**
         * Where the content stands in the panel. With `center` and `bottom` put one element around
         * the content: several would stand side by side. Unset: at the top.
         *
         * @docDefault top
         */
        placement: {
            type: String as PropType<OptionValue<typeof options, 'placement'>>,
            default: undefined
        },
        /**
         * The media sets the height of the panel. Use one picture, video or iframe, and a short
         * text: a longer one runs out at the bottom. Unset: the content sets the height; give a
         * `min-height`.
         */
        sizeFromMedia: { type: Boolean, default: false },
        /**
         * A shadow on the text, also over a plain scrim. Unset: css-ui draws it by itself over media
         * without a scrim and with `gradient`.
         */
        textShadow: { type: Boolean, default: false },
        /** Tag of the panel. */
        as: { type: String as PropType<'div' | 'section' | 'header' | 'article'>, default: 'div' },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /** The content, above media and scrim. */
        default?: () => VNodeChild;
        /**
         * Videos, pictures, or `<div>`s with a CSS picture. Each top element becomes a layer behind
         * the content, after `image` and `iframe`; the last one lies in front.
         */
        media?: () => VNodeChild;
    }>,
    setup:
        (props, { slots }) =>
        () => {
            const content = slots.default?.();
            return h(
                (props.as as string | null) ?? 'div',
                {
                    ...varStyle(vars, props.vars),
                    class: uiClass(
                        parts.root,
                        optionClasses(options, {
                            ...props,
                            overlay: overlayWord(props.overlay)
                        })
                    )
                },
                inPlaces([
                    ...drawLayers(props, slots.media?.(), props.iframe && drawIframe(props.iframe)),
                    hasContent(content) && <div class={uiClass(parts.content)}>{content}</div>
                ])
            );
        }
});

/** css-ui's panel: content on top of a picture, a video or a page. */
export const UiPanel = UiPanelRaw as unknown as PublicComponent<typeof UiPanelRaw, HTMLAttributes>;

/** What `UiPanel` takes beside the native attributes of its root. */
export type UiPanelProps = OwnProps<typeof UiPanelRaw>;
