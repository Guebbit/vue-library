/**
 * @module
 * css-ui's button without a fill, and four lines of light that run round its edge.
 */
import {
    defineComponent,
    h,
    type PropType,
    shallowRef,
    type SlotsType,
    type VNodeChild
} from 'vue';
import { useButtonState, useColorCheck, useMisuseCheck } from '../../composables/index';
import {
    type Color,
    type LinkRootAttributes,
    neverShows,
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicComponent,
    roleClass,
    slotClass,
    takesWordsOf,
    type To,
    uiClass,
    type Vars,
    varStyle,
    warn
} from '../../internal/index';
import { options, parts, vars } from './UiButtonNeon.options';

/** How many lines run round the button: css-ui's first children. */
const LINES = 4;

/** The button as declared: what the API tables read. */
export const UiButtonNeonRaw = defineComponent({
    name: 'UiButtonNeon',
    props: {
        /**
         * Border and text. Unset is the neon button: text and lines in the colour, no fill.
         * `outlined` adds a border, `plain` looks as unset, `transparent` keeps the text in the
         * colour of its surroundings.
         */
        variant: {
            type: String as PropType<OptionValue<typeof options, 'variant'>>,
            default: undefined
        },
        /**
         * Size. Unset is the medium size, `md`.
         *
         * @docDefault md
         */
        size: { type: String as PropType<OptionValue<typeof options, 'size'>>, default: undefined },
        /**
         * Corners. With any of the three no line runs: a still frame is the whole drawing. Unset
         * keeps css-ui's small corner, with the lines.
         */
        shape: {
            type: String as PropType<OptionValue<typeof options, 'shape'>>,
            default: undefined
        },
        /**
         * Shadow. Unset casts none, `elevated` casts one. `flat` only takes away the shadow of an
         * engaged `outlined` button.
         */
        elevation: {
            type: String as PropType<OptionValue<typeof options, 'elevation'>>,
            default: undefined
        },
        /** While engaged it lights the page around it. Needs `animate`. Made for a dark page. */
        glow: { type: Boolean, default: false },
        /**
         * The lines rest as a frame and run only while the button is engaged. Unset: they never
         * stop.
         */
        calm: { type: Boolean, default: false },
        /**
         * When it is engaged: on hover and keyboard focus, while it is active, or always. Unset: it
         * never reacts, but the lines run all the same, unless `calm`.
         *
         * @docDefault runs
         */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /**
         * Colour role of the text and the lines, for a dark page only. Unset takes the text colour
         * of the page.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /** As wide as it is tall, for one icon. Needs `label`. */
        iconOnly: { type: Boolean, default: false },
        /** Icon above the text. */
        column: { type: Boolean, default: false },
        /**
         * Selected: writes the class `active`, which `animate="active"` answers to. Only a look.
         * For a toggle use `pressed`.
         */
        active: { type: Boolean, default: false },
        /**
         * Makes it a toggle and writes `aria-pressed`. Seen only with `animate="active"`. Unset: a
         * plain button. Not for links.
         */
        pressed: { type: Boolean, default: undefined },
        /**
         * The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset:
         * not marked.
         */
        current: { type: Boolean, default: undefined },
        /** Cannot be used, and the lines rest. A link loses its address and is announced as disabled. */
        disabled: { type: Boolean, default: false },
        /** The accessible name, for a button without words. Unset: the text is the name. */
        label: { type: String, default: undefined },
        /** Makes it a link. */
        href: { type: String, default: undefined },
        /**
         * Router address: makes it a link. Wins over `href`.
         *
         * @docType string | RouteLocationRaw
         */
        to: { type: [String, Object] as PropType<To> },
        /**
         * Unset is `button`, so in a form write `submit`. Not used on a link.
         *
         * @docDefault button
         */
        type: { type: String as PropType<'button' | 'submit' | 'reset'>, default: undefined },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /** The label. No `<span>` directly in it: css-ui takes that for a line. */
        default?: () => VNodeChild;
        /**
         * An svg, a picture or an icon component, before the label. It gets css-ui's class by
         * itself. Its own root must not be a `<span>`.
         */
        icon?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        const state = useButtonState(props, element, {
            name: 'UiButtonNeon',
            pressedIsActive: () => props.animate === 'active'
        });

        useColorCheck('UiButtonNeon', element, () => props.color);

        useMisuseCheck(() => {
            if (props.glow && !props.animate) warn('UiButtonNeon', neverShows('`glow`'));
            // css-ui moves every direct `<span>` out of the text, to an edge.
            const content = [...(element.value?.children ?? [])].slice(LINES);
            if (content.some(({ localName }) => localName === 'span'))
                warn(
                    'UiButtonNeon',
                    'css-ui takes a `<span>` directly in the button for one of its lines, and moves it out of the text. Use another element, as `<b>` or `<i>`.'
                );
        });

        return () => {
            const { root, attrs, isActive } = state.value;
            return h(
                root.tag,
                {
                    ...root.attrs,
                    ...attrs,
                    ...varStyle(vars, props.vars),
                    ref: element,
                    class: uiClass(
                        parts.root,
                        optionClasses(options, { ...props, active: isActive }),
                        roleClass(props.color)
                    )
                },
                [
                    // The lines, always the first children: css-ui counts them.
                    Array.from({ length: LINES }, () => h('span')),
                    slotClass(slots.icon?.(), ({ type }) =>
                        type === 'img' ? parts.image : parts.icon
                    ),
                    slots.default?.()
                ]
            );
        };
    }
});

/** css-ui's neon button. A native `<button>`, or a link with `href` or `to`. */
export const UiButtonNeon = UiButtonNeonRaw as unknown as PublicComponent<
    typeof UiButtonNeonRaw,
    LinkRootAttributes
>;

/** What `UiButtonNeon` takes beside the native attributes of a button or a link. */
export type UiButtonNeonProps = OwnProps<typeof UiButtonNeonRaw>;
