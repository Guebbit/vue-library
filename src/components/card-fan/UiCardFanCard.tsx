/**
 * @module
 * css-ui's own face of a card in the fan, for the slot `item` of `UiCardFan`: where the built-in one
 * needs something more, such as a badge or a price.
 */
import {
    type AnchorHTMLAttributes,
    defineComponent,
    type PropType,
    shallowRef,
    type SlotsType,
    type VNodeChild
} from 'vue';
import { useNameCheck, useNestedControlCheck, useRoot } from '../../composables/index';
import type { ImageSource, OwnProps, PublicComponent, To } from '../../internal/index';
import { fanFace } from './fan-face';

/** The card as declared: what the API tables read. */
export const UiCardFanCardRaw = defineComponent({
    name: 'UiCardFanCard',
    props: {
        /** The title. Unset: not drawn. */
        title: { type: String, default: undefined },
        /** Smaller text under the title. Unset: not drawn. */
        text: { type: String, default: undefined },
        /**
         * Picture at the top, from edge to edge; `alt` is required. The slot `media` wins. Unset:
         * no picture.
         */
        image: { type: Object as PropType<ImageSource>, default: undefined },
        /** Tag of the card. Ignored when it is a link. */
        as: { type: String as PropType<'div' | 'article'>, default: 'div' },
        /** Makes the whole card one link. Put no other link or button in it. Unset: no link. */
        href: { type: String, default: undefined },
        /**
         * Router address: makes it a link. Wins over `href`.
         *
         * @docType string | RouteLocationRaw
         */
        to: { type: [String, Object] as PropType<To> },
        /**
         * This card is the open page: writes `aria-current="page"`. Unset follows the router with
         * `to`; `false` never marks it.
         */
        current: { type: Boolean, default: undefined },
        /**
         * Turns the link off. Give it the slot's `disabled`. On a card that is no link it does
         * nothing.
         */
        disabled: { type: Boolean, default: false }
    },
    slots: Object as SlotsType<{
        /** A picture, svg or video in place of `image`. It gets css-ui's class by itself. */
        media?: () => VNodeChild;
        /** After the text: a badge, a price. In a card that is no link also a link or a button. */
        default?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        const root = useRoot(props, { name: 'UiCardFanCard', tag: 'div', autoCurrent: true });

        useNameCheck('UiCardFanCard', element, root);

        useNestedControlCheck('UiCardFanCard', element, root);

        return () =>
            fanFace(root.value, props, {
                element,
                media: slots.media?.(),
                rest: slots.default?.()
            });
    }
});

/** css-ui's own face of a card in the fan. It has a look only inside `UiCardFan`. */
export const UiCardFanCard = UiCardFanCardRaw as unknown as PublicComponent<
    typeof UiCardFanCardRaw,
    AnchorHTMLAttributes
>;

/** What `UiCardFanCard` takes beside the native attributes of its root. */
export type UiCardFanCardProps = OwnProps<typeof UiCardFanCardRaw>;
