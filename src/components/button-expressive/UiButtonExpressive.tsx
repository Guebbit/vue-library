/**
 * @module
 * css-ui's button with one strong effect: a solid drop, a sweep, two doors, or a second fill.
 */
import {
    computed,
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
    drawButtonIcon,
    type LinkRootAttributes,
    neverShows,
    OPEN_ON_WINS,
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicComponent,
    roleClass,
    takesWordsOf,
    type To,
    uiClass,
    type Vars,
    varStyle,
    warn
} from '../../internal/index';
import { options, parts, vars } from './UiButtonExpressive.options';

/** The button as declared: what the API tables read. */
export const UiButtonExpressiveRaw = defineComponent({
    name: 'UiButtonExpressive',
    props: {
        /**
         * Fill and border. Unset draws the filled button. There is no `tonal` here.
         *
         * @docDefault filled
         */
        variant: {
            type: String as PropType<OptionValue<typeof options, 'variant'>>,
            default: undefined
        },
        /**
         * Size. Unset is the medium size, `md`. Not `xs` together with `effect`: the area to tap
         * would be too small.
         *
         * @docDefault md
         */
        size: { type: String as PropType<OptionValue<typeof options, 'size'>>, default: undefined },
        /** Corners. Unset keeps css-ui's small corner. */
        shape: {
            type: String as PropType<OptionValue<typeof options, 'shape'>>,
            default: undefined
        },
        /** Shadow: none or stronger. Unset keeps the normal one. */
        elevation: {
            type: String as PropType<OptionValue<typeof options, 'elevation'>>,
            default: undefined
        },
        /**
         * A solid drop below the button, in its own colour made darker: give the button a `color`.
         * Drawn in place of `elevation`. Unset: no drop.
         */
        solid: { type: Boolean, default: false },
        /**
         * While engaged the button moves down. Needs `animate`; not together with `effect`. Unset: it
         * stays in place.
         */
        pushDown: { type: Boolean, default: false },
        /**
         * What crosses the button while it is engaged. The side in a rollup's name is where it comes
         * from; `rollup` alone comes from below. Needs `animate`, or `openOn` for the doors. Unset:
         * no effect.
         */
        effect: {
            type: String as PropType<OptionValue<typeof options, 'effect'>>,
            default: undefined
        },
        /**
         * Doors only: when they open. It takes the place of `animate`, which only tilts them.
         * `doors-vertical` differs from `doors` only when they open. Unset: they never open.
         */
        openOn: {
            type: String as PropType<OptionValue<typeof options, 'openOn'>>,
            default: undefined
        },
        /** The two colours of the effect swapped, so that it is seen on a filled button. */
        invert: { type: Boolean, default: false },
        /**
         * What makes it react: hover and keyboard focus, being active, or always. An effect and
         * `pushDown` show only with it. Unset: it never reacts.
         */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /** Colour role. Unset takes the colours of the surface. */
        color: { type: String as PropType<Color>, default: undefined },
        /** As wide as it is tall, for one icon. Needs `label`. */
        iconOnly: { type: Boolean, default: false },
        /**
         * A small button in the page's own case, for a tag or a filter. The icon gets its own box.
         */
        chip: { type: Boolean, default: false },
        /** Icon above the text. */
        column: { type: Boolean, default: false },
        /**
         * Selected: writes the class `active`, which `animate="active"` answers to. Only a look.
         * `openOn="active"` answers to it too. For a toggle use `pressed`.
         */
        active: { type: Boolean, default: false },
        /**
         * Makes it a toggle and writes `aria-pressed`. Seen with `animate="active"` or
         * `openOn="active"`. Unset: a plain button. Not for links.
         */
        pressed: { type: Boolean, default: undefined },
        /**
         * The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset:
         * not marked.
         */
        current: { type: Boolean, default: undefined },
        /** Cannot be used. A link loses its address and is announced as disabled. */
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
        /** The label. */
        default?: () => VNodeChild;
        /**
         * An svg, a picture or an icon component, before the label. It gets css-ui's class by
         * itself. With `chip` it stands in the icon box.
         */
        icon?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        /** Whether the effect is one of the two pairs of doors. */
        const hasDoors = computed(
            () => props.effect === 'doors' || props.effect === 'doors-vertical'
        );

        /** What opens the doors: `undefined` without doors. */
        const openOn = computed(() => (hasDoors.value ? (props.openOn ?? undefined) : undefined));

        /** `openOn` stands in place of `animate`: with both, css-ui draws the label for closed doors. */
        const animate = computed(() => (openOn.value ? undefined : (props.animate ?? undefined)));

        const state = useButtonState(props, element, {
            name: 'UiButtonExpressive',
            pressedIsActive: () => (openOn.value ?? animate.value) === 'active'
        });

        useColorCheck('UiButtonExpressive', element, () => props.color);

        useMisuseCheck(() => {
            const hasEffect = Boolean(props.effect);
            const isStill = !openOn.value && !animate.value;
            const problems = {
                '`size="xs"` with `effect` leaves too small an area to tap. The smallest is `sm`.':
                    hasEffect && props.size === 'xs',
                '`pushDown` does nothing together with `effect`. Give only one.':
                    hasEffect && props.pushDown,
                '`openOn` is only for the effects `doors` and `doors-vertical`.':
                    Boolean(props.openOn) && !hasDoors.value,
                [OPEN_ON_WINS]: Boolean(openOn.value && props.animate),
                '`invert` swaps the colours of an `effect`, and there is none.':
                    props.invert && !hasEffect,
                [neverShows('`effect`', hasDoors.value ? '`animate` or `openOn`' : undefined)]:
                    hasEffect && isStill,
                [neverShows('`pushDown`')]: props.pushDown && !hasEffect && isStill
            };
            for (const [message, isWrong] of Object.entries(problems))
                if (isWrong) warn('UiButtonExpressive', message);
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
                        optionClasses(options, {
                            ...props,
                            openOn: openOn.value,
                            animate: animate.value,
                            active: isActive
                        }),
                        roleClass(props.color)
                    )
                },
                [drawButtonIcon(slots.icon?.(), props.chip, parts), slots.default?.()]
            );
        };
    }
});

/**
 * With an effect the button is not `xs`, where the area to tap is lost, and it does not move down:
 * css-ui draws no push there. Two branches, so that a computed `effect` is accepted.
 */
type EffectRule =
    | { effect?: undefined }
    | {
          effect?: OptionValue<typeof options, 'effect'>;
          size?: Exclude<OptionValue<typeof options, 'size'>, 'xs'>;
          pushDown?: false;
      };

/** css-ui's button with an effect. A native `<button>`, or a link with `href` or `to`. */
export const UiButtonExpressive = UiButtonExpressiveRaw as unknown as PublicComponent<
    typeof UiButtonExpressiveRaw,
    LinkRootAttributes,
    EffectRule
>;

/** What `UiButtonExpressive` takes beside the native attributes of a button or a link. */
export type UiButtonExpressiveProps = OwnProps<typeof UiButtonExpressiveRaw> & EffectRule;
