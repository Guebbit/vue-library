/**
 * @module
 * css-ui's fill that rolls in behind the content, its doors, and its mirror's sweep, drawn on a tag
 * or on another component.
 */
import {
    computed,
    defineComponent,
    h,
    mergeProps,
    type PropType,
    type SlotsType,
    type VNodeChild
} from 'vue';
import { useEffectHost, useMisuseCheck } from '../../composables/index';
import {
    type Color,
    type HostRuntime,
    type HostTarget,
    OPEN_ON_WINS,
    optionClasses,
    type OptionValue,
    type OwnProps,
    roleClass,
    takesWordsOf,
    type To,
    uiClass,
    type Vars,
    varStyle,
    warn,
    type WrapperComponent
} from '../../internal/index';
import { options, parts, vars } from './UiHighlightRollup.options';

/** The rollup as declared: what the API tables read. */
export const UiHighlightRollupRaw = defineComponent({
    name: 'UiHighlightRollup',
    props: {
        /**
         * The element or component that gets the effect. Unset: a `div`, or an `a` with `href` or
         * `to`.
         *
         * @docType tag name | component
         */
        as: { type: [String, Object, Function] as PropType<HostRuntime>, default: 'div' },
        /**
         * What moves: a fill behind the content, two doors behind it, or a mirror's sweep over it.
         * Unset: `fill`.
         *
         * @docDefault fill
         */
        kind: { type: String as PropType<OptionValue<typeof options, 'kind'>>, default: undefined },
        /**
         * Where the fill comes from; the four corners come slanted. `fill` only. Unset: `bottom`.
         *
         * @docDefault bottom
         */
        from: { type: String as PropType<OptionValue<typeof options, 'from'>>, default: undefined },
        /**
         * Swaps the fill's two colours, for an element already filled in its role. `fill` only.
         */
        invert: { type: Boolean, default: false },
        /**
         * The doors open sideways and nothing of them stays. `doors` only; seen when they open.
         */
        vertical: { type: Boolean, default: false },
        /**
         * Opens the doors, in place of `animate`, which tilts them. `active` needs `active`. `doors`
         * only. Unset: they never open.
         */
        openOn: {
            type: String as PropType<OptionValue<typeof options, 'openOn'>>,
            default: undefined
        },
        /**
         * What sets it off; `hover` also answers to keyboard focus, `active` needs `active`. Unset:
         * it never moves, unless an element around it has `highlightRollupHostClass`.
         */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /**
         * Selected: writes the class `active`, which `animate="active"` answers to. Only a look.
         * `openOn="active"` answers to it too.
         */
        active: { type: Boolean, default: false },
        /**
         * No reaction. A button gets the native attribute, a link loses its address, any other tag is
         * only faded.
         */
        disabled: { type: Boolean, default: false },
        /** Colour role. Unset: the role around it, or the page's text colour. */
        color: { type: String as PropType<Color>, default: undefined },
        /** Address: the element becomes a link. For `target` or `rel` write `as="a"` too. */
        href: { type: String, default: undefined },
        /**
         * Router address: makes it a link. Wins over `href`.
         *
         * @docType string | RouteLocationRaw
         */
        to: { type: [String, Object] as PropType<To> },
        /**
         * The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset:
         * not marked.
         */
        current: { type: Boolean, default: undefined },
        /**
         * css-ui's variables of this component, without their prefix. Unset: css-ui's values. The
         * element's own go in `style`.
         */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /** The content. A component in `as` keeps all its own slots. */
        default?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const kind = computed(() => props.kind ?? 'fill');

        /** The options that count for this kind. */
        const inUse = computed(() => ({
            kind: kind.value,
            ...(kind.value === 'fill' && { from: props.from, invert: props.invert }),
            ...(kind.value === 'doors' && { vertical: props.vertical, openOn: props.openOn })
        }));

        const host = useEffectHost(props, {
            name: 'UiHighlightRollup',
            tag: 'div',
            animate: () => (inUse.value.openOn ? undefined : props.animate),
            answersToActive: () => inUse.value.openOn === 'active',
            // Doors and mirrors may be moved by an element around them.
            needsAnimate: () => kind.value === 'fill'
        });

        useMisuseCheck(() => {
            const set = {
                from: Boolean(props.from),
                invert: props.invert,
                vertical: props.vertical,
                openOn: Boolean(props.openOn)
            };
            for (const [option, isSet] of Object.entries(set))
                if (isSet && !(option in inUse.value))
                    warn(
                        'UiHighlightRollup',
                        `\`${option}\` has no effect with kind="${kind.value}".`
                    );
            if (inUse.value.openOn && props.animate) warn('UiHighlightRollup', OPEN_ON_WINS);
        });

        return () => {
            const { tag, attrs, words } = host.value;
            return h(
                tag,
                mergeProps(attrs, varStyle(vars, props.vars), {
                    class: uiClass(
                        parts.root,
                        optionClasses(options, { ...inUse.value, ...words }),
                        roleClass(words.color)
                    )
                }),
                slots
            );
        };
    }
});

/** css-ui's rolling fill, doors or mirror on a link, a button, or one of our components. */
export const UiHighlightRollup = UiHighlightRollupRaw as unknown as WrapperComponent<
    OwnProps<typeof UiHighlightRollupRaw>,
    'div'
>;

/** What `UiHighlightRollup` takes beside what its host takes. */
export type UiHighlightRollupProps = Omit<OwnProps<typeof UiHighlightRollupRaw>, 'as'> & {
    as?: HostTarget;
};
