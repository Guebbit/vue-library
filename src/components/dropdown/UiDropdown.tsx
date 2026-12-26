/**
 * @module
 * css-ui's dropdown: a list of links or actions beside the button it belongs to. A native popover
 * with real links and buttons in it, and arrow keys.
 */
import {
    defineComponent,
    h,
    type PropType,
    shallowRef,
    type SlotsType,
    type VNodeChild
} from 'vue';
import {
    type PopoverAttributes,
    type PopoverRule,
    useColorCheck,
    useDropdown
} from '../../composables/index';
import {
    type Color,
    optionClasses,
    type OptionValue,
    type Identified,
    type OwnProps,
    type PublicComponent,
    roleClass,
    uiClass,
    type Vars,
    varStyle
} from '../../internal/index';
import { options, parts, vars } from './UiDropdown.options';
import { parts as itemParts } from './UiDropdownItem.options';

/** The dropdown as declared: what the API tables read. */
export const UiDropdownRaw = defineComponent({
    name: 'UiDropdown',
    props: {
        /** The id its button names: `popovertarget="…"`. Needed, except with `inPage`. */
        id: { type: String, default: undefined },
        /**
         * Whether it is open, for `v-model:open`. Unset: closed at first, then it keeps its own
         * state.
         *
         * @docDefault closed
         */
        open: { type: Boolean, default: undefined },
        /** Always there, in its place in the page, as a menu at its side. It needs no button. */
        inPage: { type: Boolean, default: false },
        /** The element. A `ul` holds entries; a `div` or a `nav` holds `UiDropdownGroup`s. */
        as: { type: String as PropType<'ul' | 'div' | 'nav'>, default: 'ul' },
        /** The accessible name of the list. Give a `nav` one. Unset: none. */
        label: { type: String, default: undefined },
        /**
         * Where it stands: under its button, over it (`top`), or beside it, where the text starts
         * or ends. It turns over where there is no room. Unset: `bottom`.
         *
         * @docDefault bottom
         */
        placement: {
            type: String as PropType<OptionValue<typeof options, 'placement'>>,
            default: undefined
        },
        /**
         * Along its button: in the middle, or up to its end. Unset: the two start on one line.
         *
         * @docDefault start
         */
        align: {
            type: String as PropType<OptionValue<typeof options, 'align'>>,
            default: undefined
        },
        /** A line in the role colour, or a pale tint of it. Unset: the page's surface. */
        variant: {
            type: String as PropType<OptionValue<typeof options, 'variant'>>,
            default: undefined
        },
        /**
         * Colour role of the icons, the chosen entry and the one that reacts. Unset takes the
         * colours of the page.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * css-ui's variables of this component, without their prefix. Unset: css-ui's values. They
         * are written on the box itself.
         */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    emits: {
        /**
         * It was opened or closed by the user, by its button or by an entry. Not sent for a change
         * of your own.
         */
        'update:open': (_open: boolean) => true
    },
    slots: Object as SlotsType<{
        /** The `UiDropdownItem`s, or with `as="div"` or `"nav"` the `UiDropdownGroup`s. */
        default?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const root = shallowRef<HTMLElement | null>(null);

        const { tag, attrs } = useDropdown('UiDropdown', props, root, itemParts.item);

        useColorCheck('UiDropdown', root, () => props.color);

        return () =>
            h(
                tag(),
                {
                    ...attrs(),
                    ...varStyle(vars, props.vars),
                    ref: root,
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

/** css-ui's dropdown. The button that opens it is yours, and names its `id`. */
export const UiDropdown = UiDropdownRaw as unknown as PublicComponent<
    typeof UiDropdownRaw,
    PopoverAttributes,
    PopoverRule
>;

/** What `UiDropdown` takes beside the native attributes of a list. */
export type UiDropdownProps = Identified<OwnProps<typeof UiDropdownRaw>>;
