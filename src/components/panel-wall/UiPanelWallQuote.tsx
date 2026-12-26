/**
 * @module
 * css-ui's quote card for the wall: somebody's words, and who said them.
 */
import {
    defineComponent,
    h,
    type HTMLAttributes,
    mergeProps,
    normalizeClass,
    type PropType,
    type SlotsType,
    type VNodeChild
} from 'vue';
import {
    inPlaces,
    classProp,
    hasContent,
    type ImageSource,
    orText,
    type OwnProps,
    type PublicComponent
} from '../../internal/index';
import { parts } from './UiPanelWallQuote.options';

/** The card as declared: what the API tables read. */
export const UiPanelWallQuoteRaw = defineComponent({
    name: 'UiPanelWallQuote',
    inheritAttrs: false,
    props: {
        /** The words. The default slot wins. Unset: a card without words. */
        quote: { type: String, default: undefined },
        /** Who said it. Unset: none. */
        author: { type: String, default: undefined },
        /** A role or a place, after the author. Unset: none. */
        job: { type: String, default: undefined },
        /** Two letters drawn as an avatar, not read aloud. `avatar` wins. Unset: none. */
        initials: { type: String, default: undefined },
        /** A small round picture beside the author. Unset: none. */
        avatar: { type: Object as PropType<ImageSource>, default: undefined },
        /**
         * A picture at the head of the card, up to its edges. For a card without words: give it a
         * `author` and a `job`, not a `quote`. Unset: none.
         */
        image: { type: Object as PropType<ImageSource>, default: undefined },
        /** `blockquote`: a short press quote, the words directly in it. */
        as: { type: String as PropType<'figure' | 'blockquote'>, default: 'figure' }
    },
    slots: Object as SlotsType<{
        /** The words, with `<mark>` for a highlight. */
        default?: () => VNodeChild;
        /** In place of `author` and `job`, such as a link. The avatar stays. */
        caption?: () => VNodeChild;
    }>,
    setup(props, { attrs, slots }) {
        const isBlockquote = (): boolean => props.as === 'blockquote';

        /** Author and job, with the space css-ui's own text has between them. */
        const drawWho = (): VNodeChild => {
            const { author, job } = props;
            return [
                author && h(isBlockquote() ? 'cite' : 'b', author),
                job && (author ? ` ${job}` : job)
            ];
        };

        /** Who said it, with the avatar; nothing when nobody is named. */
        const drawCaption = (): VNodeChild => {
            const own = slots.caption?.();
            const { author, job, initials, avatar } = props;
            if (!hasContent(own) && !author && !job && !initials && !avatar) return undefined;
            return h(
                isBlockquote() ? 'footer' : 'figcaption',
                { key: 'caption', ...(initials && !avatar && { 'data-initials': initials }) },
                [
                    avatar && <img key="avatar" {...avatar} alt={avatar.alt} />,
                    hasContent(own) ? own : drawWho()
                ]
            );
        };

        return () => {
            const { class: className, ...rest } = attrs;
            const ownClass = normalizeClass(className);
            const { image } = props;
            const words = orText(slots.default?.(), props.quote);
            const picture = image && <img key="image" {...image} alt={image.alt} />;
            const quote = isBlockquote() ? words : <blockquote key="quote">{words}</blockquote>;
            return h(
                // `null` is unset, for every prop.
                (props.as as string | null) ?? 'figure',
                // css-ui gives the card its look while it has no class at all: with one of the app's
                // own it must ask for the look by name.
                mergeProps(rest, classProp(ownClass && [parts.root, ownClass])),
                inPlaces([picture, hasContent(words) && quote, drawCaption()])
            );
        };
    }
});

/** css-ui's quote card. It has its look only inside a `UiPanelWall`. */
export const UiPanelWallQuote = UiPanelWallQuoteRaw as unknown as PublicComponent<
    typeof UiPanelWallQuoteRaw,
    HTMLAttributes
>;

/** What `UiPanelWallQuote` takes beside the native attributes of its root. */
export type UiPanelWallQuoteProps = OwnProps<typeof UiPanelWallQuoteRaw>;
