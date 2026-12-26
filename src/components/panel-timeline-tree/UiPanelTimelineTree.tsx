/**
 * @module
 * css-ui's timeline: a pillar with icons or dots, and a step at each of them.
 */
import {
    defineComponent,
    type OlHTMLAttributes,
    type PropType,
    provide,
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
import { panelTimelineTreeKey } from './panel-timeline-tree-context';
import { options, parts, vars } from './UiPanelTimelineTree.options';

/** The timeline as declared: what the API tables read. */
export const UiPanelTimelineTreeRaw = defineComponent({
    name: 'UiPanelTimelineTree',
    props: {
        /**
         * The pillar in the middle and the items on both sides in turn, where the timeline is at
         * least 600px wide. Unset: all items on one side.
         */
        alternate: { type: Boolean, default: false },
        /**
         * `sm` draws a dot, a thin pillar and closer steps, for short lines of text. Unset: `md`,
         * with icons.
         *
         * @docDefault md
         */
        size: { type: String as PropType<OptionValue<typeof options, 'size'>>, default: undefined },
        /**
         * What ties an item to the pillar: `balloon`, an arrow in the item's fill (set `slot-color`
         * in `vars`); `line`, a short line from the icon (give the item an edge or a fill);
         * `border`, the steps touch and a line closes each one. Unset: nothing.
         */
        decoration: {
            type: String as PropType<OptionValue<typeof options, 'decoration'>>,
            default: undefined
        },
        /**
         * Which steps are engaged: the one under the pointer or holding the keyboard focus, or those
         * with `active` or `current`. Unset: none, but for a step with its own `animate`.
         */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /**
         * Colour role of pillar, icons and lines. The items take no fill from it. Unset: the page's
         * text colour.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * Language of the dates, such as `it`. Unset: `en`.
         *
         * @docDefault en
         */
        locale: { type: String, default: undefined },
        /**
         * Time zone in which an instant is shown, such as `Europe/Rome`. A plain day or month never
         * moves. Unset: `UTC`.
         *
         * @docDefault UTC
         */
        timeZone: { type: String, default: undefined },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /** The `UiPanelTimelineTreeSlot`s, as direct children. */
        default?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        useColorCheck('UiPanelTimelineTree', element, () => props.color);

        provide(panelTimelineTreeKey, props);

        return () => (
            <ol
                ref={element}
                {...varStyle(vars, props.vars)}
                class={uiClass(parts.root, optionClasses(options, props), roleClass(props.color))}
            >
                {slots.default?.()}
            </ol>
        );
    }
});

/** css-ui's timeline. It holds `UiPanelTimelineTreeSlot`s and nothing else. */
export const UiPanelTimelineTree = UiPanelTimelineTreeRaw as unknown as PublicComponent<
    typeof UiPanelTimelineTreeRaw,
    OlHTMLAttributes
>;

/** What `UiPanelTimelineTree` takes beside the native attributes of its root. */
export type UiPanelTimelineTreeProps = OwnProps<typeof UiPanelTimelineTreeRaw>;
