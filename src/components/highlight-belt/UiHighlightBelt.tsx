/**
 * @module
 * css-ui's band across its host, a little wider than it, with folds that seem to go behind.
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
import { options, parts, vars } from './UiHighlightBelt.options';

/** One fold, or the pair at both ends. */
type Bend = OptionValue<typeof options, 'bend'>;

/** The belt as declared: what the API tables read. */
export const UiHighlightBeltRaw = defineComponent({
    name: 'UiHighlightBelt',
    props: {
        /**
         * Where the belt folds behind its card: one end, both ends, or a list. Left and right are
         * those of the screen, in right-to-left pages too. An upper and a lower fold at the same end
         * both hang below the belt, as a notched tail: `['top', 'bottom']`. Unset: a flat band.
         */
        bend: { type: [String, Array] as PropType<Bend | readonly Bend[]>, default: undefined },
        /**
         * Colour role of the belt. Unset: the role of the element it lies on, else the page's text
         * colour.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /**
         * The label: a few words. It is drawn bold, inside a `<b>`, so give it text or inline
         * elements, not headings or paragraphs.
         */
        default?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const root = shallowRef<HTMLElement | null>(null);

        useColorCheck('UiHighlightBelt', root, () => props.color);

        return () => (
            <div
                ref={root}
                class={uiClass(
                    parts.root,
                    optionClasses(options, { bend: props.bend }),
                    roleClass(props.color)
                )}
                {...varStyle(vars, props.vars)}
            >
                <b>{slots.default?.()}</b>
            </div>
        );
    }
});

/** css-ui's band across a card or a picture, folded behind it. */
export const UiHighlightBelt = UiHighlightBeltRaw as unknown as PublicComponent<
    typeof UiHighlightBeltRaw,
    HTMLAttributes
>;

/** What `UiHighlightBelt` takes beside the native attributes of its root. */
export type UiHighlightBeltProps = OwnProps<typeof UiHighlightBeltRaw>;
