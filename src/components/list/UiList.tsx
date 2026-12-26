/**
 * @module
 * css-ui's list, for menus, settings and simple rows. Each row is a `UiListItem`.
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
    takesWordsOf,
    uiClass,
    type Vars,
    varStyle
} from '../../internal/index';
import { options, parts, vars } from './UiList.options';

/** What makes a row react. */
type ListAnimate = OptionValue<typeof options, 'animate'>;

/** The list as declared: what the API tables read. */
export const UiListRaw = defineComponent({
    name: 'UiList',
    props: {
        /**
         * Which rows react: `hover` the one under the pointer or the keyboard, `active` the chosen
         * one. Unset, no row reacts and a chosen row looks like the others. An inner list needs its
         * own.
         */
        animate: {
            type: [String, Array] as PropType<ListAnimate | readonly ListAnimate[]>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /** A thin line between two rows. */
        divided: { type: Boolean, default: false },
        /** Rows side by side. */
        horizontal: { type: Boolean, default: false },
        /** `elevated`: a shadow under each row. Set the variable `margin` too. Unset casts none. */
        elevation: {
            type: String as PropType<OptionValue<typeof options, 'elevation'>>,
            default: undefined
        },
        /** Rows as wide as their content, 55% at least; the row that reacts stretches. */
        spring: { type: Boolean, default: false },
        /**
         * Colour role of icons and tints. Unset takes the role around it, or the page's text colour.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /** The rows, each a `UiListItem`. */
        default?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const root = shallowRef<HTMLElement | null>(null);

        useColorCheck('UiList', root, () => props.color);

        return () => (
            <ul
                ref={root}
                class={uiClass(parts.root, optionClasses(options, props), roleClass(props.color))}
                {...varStyle(vars, props.vars)}
            >
                {slots.default?.()}
            </ul>
        );
    }
});

/** css-ui's list, on a `<ul>`. */
export const UiList = UiListRaw as unknown as PublicComponent<typeof UiListRaw, HTMLAttributes>;

/** What `UiList` takes beside the native attributes of a list. */
export type UiListProps = OwnProps<typeof UiListRaw>;
