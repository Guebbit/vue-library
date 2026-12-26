/**
 * @module
 * css-ui's grid of feature tiles that arranges itself by how many there are.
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
    type Color,
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicComponent,
    roleClass,
    takesWordsOf,
    uiClass,
    type Vars,
    varStyle
} from '../../internal/index';
import { options, parts, vars } from './UiPanelBento.options';

/** The grid as declared: what the API tables read. */
export const UiPanelBentoRaw = defineComponent({
    name: 'UiPanelBento',
    props: {
        /**
         * Fill of the tiles: `tonal` tints them with the colour role, `outlined` leaves only a line.
         * Unset: `surface`, a quiet fill.
         *
         * @docDefault surface
         */
        variant: {
            type: String as PropType<OptionValue<typeof options, 'variant'>>,
            default: undefined
        },
        /**
         * Colour role of scenes, tint, light and filled tile. Unset: the page's text colour.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * Which tile is engaged, lights up and plays its scene once: the one under the pointer or
         * with the keyboard focus, the one that is `active` or `current`, or all of them. Only
         * `hover` makes the others step back. Unset: no tile reacts.
         */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /** Tag of the grid. With `ul` every tile takes `as="li"`. */
        as: { type: String as PropType<'div' | 'ul'>, default: 'div' },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /** The tiles, `UiPanelBentoTile`, as direct children: css-ui counts them. */
        default?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        useColorCheck('UiPanelBento', element, () => props.color);

        return () =>
            h(
                // `null` is unset, for every prop.
                (props.as as string | null) ?? 'div',
                {
                    ...varStyle(vars, props.vars),
                    ref: element,
                    class: uiClass(
                        parts.root,
                        optionClasses(options, props),
                        roleClass(props.color)
                    )
                },
                [slots.default?.()]
            );
    }
});

/** css-ui's grid of feature tiles. It holds `UiPanelBentoTile`s and nothing else. */
export const UiPanelBento = UiPanelBentoRaw as unknown as PublicComponent<
    typeof UiPanelBentoRaw,
    HTMLAttributes
>;

/** What `UiPanelBento` takes beside the native attributes of its root. */
export type UiPanelBentoProps = OwnProps<typeof UiPanelBentoRaw>;
