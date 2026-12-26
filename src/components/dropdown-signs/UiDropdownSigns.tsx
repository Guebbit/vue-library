/**
 * @module
 * css-ui's dropdown whose entries are sign boards: they fall from behind a rail, hang on links and
 * swing to rest. It opens, closes and is walked through as `UiDropdown` is, with the same entries.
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
    useDropdown,
    useMisuseCheck
} from '../../composables/index';
import {
    type Color,
    optionClasses,
    type OptionValue,
    type Identified,
    type OwnProps,
    type PublicComponent,
    roleClass,
    takesWordsOf,
    uiClass,
    type Vars,
    varStyle,
    warn
} from '../../internal/index';
import { options, parts, vars } from './UiDropdownSigns.options';

/** How css-ui's names for the two motions of a board end: it falls, then it swings to rest. */
const LANDS = /(?:fall|settle)$/;

/**
 * A board that got the focus on its way down has landed. In a list that scrolls the browser went to
 * where the board was then, and it would come to rest out of sight. After the fall it still jumps by
 * a few pixels: at rest it is put right once more.
 */
const showLanded = ({ target, animationName }: AnimationEvent): void => {
    const focused = document.activeElement;
    if (LANDS.test(animationName) && target instanceof Element && target.contains(focused))
        focused?.scrollIntoView({ block: 'nearest' });
};

/** The boards as declared: what the API tables read. */
export const UiDropdownSignsRaw = defineComponent({
    name: 'UiDropdownSigns',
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
        /** Always there, in its place in the page, as a menu. It needs no button. */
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
        /**
         * Boards in the page's colour with a line in their own, or in a pale tint of it. Unset:
         * boards in full colour.
         */
        variant: {
            type: String as PropType<OptionValue<typeof options, 'variant'>>,
            default: undefined
        },
        /** Every board points to the end of the line. */
        arrows: { type: Boolean, default: false },
        /** Hung by hand: no two boards are level. */
        crooked: { type: Boolean, default: false },
        /**
         * `once`: with `inPage`, the boards fall one time when they come into the page. Unset: they
         * are simply there. Behind a button they always fall, without this.
         */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /**
         * Colour role of the first board; each one below turns its hue a little further. Unset takes
         * the page's text colour.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * css-ui's variables of this component, without their prefix. Unset: css-ui's values. They
         * are written on the list itself.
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
        /**
         * The `UiDropdownItem`s, or with `as="div"` or `"nav"` the `UiDropdownGroup`s. Four to eight
         * boards look best.
         */
        default?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const root = shallowRef<HTMLElement | null>(null);

        const { tag, attrs } = useDropdown('UiDropdownSigns', props, root, parts.item);

        useColorCheck('UiDropdownSigns', root, () => props.color);

        useMisuseCheck(() => {
            if (props.animate && !props.inPage)
                warn(
                    'UiDropdownSigns',
                    '`animate="once"` is for boards `inPage`. Behind a button they always fall: leave it out.'
                );
        });

        return () =>
            h(
                tag(),
                {
                    ...attrs(),
                    ...(!props.inPage && { onAnimationend: showLanded }),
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

/** css-ui's sign boards. The button that opens it is yours, and names its `id`. */
export const UiDropdownSigns = UiDropdownSignsRaw as unknown as PublicComponent<
    typeof UiDropdownSignsRaw,
    PopoverAttributes,
    PopoverRule
>;

/** What `UiDropdownSigns` takes beside the native attributes of a list. */
export type UiDropdownSignsProps = Identified<OwnProps<typeof UiDropdownSignsRaw>>;
