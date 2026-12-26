/**
 * @module
 * css-ui's band of text across one corner of its host.
 */
import {
    defineComponent,
    type HTMLAttributes,
    type PropType,
    shallowRef,
    type SlotsType,
    type VNodeChild
} from 'vue';
import { useColorCheck } from '../../composables/index';
import {
    type Color,
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicComponent,
    roleClass,
    uiClass,
    type Vars,
    varStyle
} from '../../internal/index';
import { options, parts, vars } from './UiHighlightCornerRibbon.options';

/** The ribbon as declared: what the API tables read. */
export const UiHighlightCornerRibbonRaw = defineComponent({
    name: 'UiHighlightCornerRibbon',
    props: {
        /** The corner of the card the ribbon lies across. */
        corner: {
            type: String as PropType<OptionValue<typeof options, 'corner'>>,
            required: true
        },
        /**
         * `sm` is for a card of ordinary size. Unset: the large ribbon, `md`.
         *
         * @docDefault md
         */
        size: { type: String as PropType<OptionValue<typeof options, 'size'>>, default: undefined },
        /** Colour role of the band. Unset: the role around it, or the page's text colour. */
        color: { type: String as PropType<Color>, default: undefined },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /**
         * The text of the band, about 15 letters. Put a text mixed with elements in one element of
         * your own, or a top ribbon loses the spaces.
         */
        default?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const root = shallowRef<HTMLElement | null>(null);

        useColorCheck('UiHighlightCornerRibbon', root, () => props.color);

        return () => {
            const { corner, size } = props;
            const text = slots.default?.();
            // css-ui turns the inner element of a bottom ribbon upright.
            const isBottom = corner === 'bottom-left' || corner === 'bottom-right';
            return (
                <div
                    ref={root}
                    class={uiClass(
                        parts.root,
                        optionClasses(options, { corner, size }),
                        roleClass(props.color)
                    )}
                    {...varStyle(vars, props.vars)}
                >
                    <span>{isBottom ? <span>{text}</span> : text}</span>
                </div>
            );
        };
    }
});

/** css-ui's band across one corner of a card or a picture. */
export const UiHighlightCornerRibbon = UiHighlightCornerRibbonRaw as unknown as PublicComponent<
    typeof UiHighlightCornerRibbonRaw,
    HTMLAttributes
>;

/** What `UiHighlightCornerRibbon` takes beside the native attributes of its root. */
export type UiHighlightCornerRibbonProps = OwnProps<typeof UiHighlightCornerRibbonRaw>;
