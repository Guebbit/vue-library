/**
 * @module
 * The private fixture: one component that uses everything the base offers, before any real one
 * exists. The specs, the browser comparison and the docs site are tried on it. No entry exports it,
 * and nothing in `src` imports it. It draws css-ui's `button`.
 */
import {
    defineComponent,
    h,
    mergeProps,
    type PropType,
    shallowRef,
    type SlotsType,
    type VNodeChild
} from 'vue';
import { useColorCheck, useRoot } from '../../composables/index';
import {
    type Color,
    type LinkRootAttributes,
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
    varStyle
} from '../index';
import { options, parts, vars } from './UiFixture.options';

/** The fixture as declared: what the API tables read. */
export const UiFixtureRaw = defineComponent({
    name: 'UiFixture',
    props: {
        /**
         * Fill and border. Unset looks like `filled`.
         *
         * @docDefault filled
         */
        variant: {
            type: String as PropType<OptionValue<typeof options, 'variant'>>,
            default: undefined
        },
        /**
         * Size. Unset looks like `md`.
         *
         * @docDefault md
         */
        size: { type: String as PropType<OptionValue<typeof options, 'size'>>, default: undefined },
        /** Corners. Unset: css-ui's own, slightly rounded. */
        shape: {
            type: String as PropType<OptionValue<typeof options, 'shape'>>,
            default: undefined
        },
        /** Shadow. Unset: css-ui's own depth. */
        elevation: {
            type: String as PropType<OptionValue<typeof options, 'elevation'>>,
            default: undefined
        },
        /** What sets the motion off; `hover` answers to keyboard focus too. Unset: no motion. */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /**
         * Selected: writes the class `active`, which `animate="active"` answers to. Only a look.
         */
        active: { type: Boolean, default: false },
        /** Faded, and nothing can be pressed. A link loses its address. */
        disabled: { type: Boolean, default: false },
        /** Working: css-ui draws a ring in place of the content, and nothing can be pressed. */
        loading: { type: Boolean, default: false },
        /** As wide as the place it sits in. */
        block: { type: Boolean, default: false },
        /** Square, for a single icon. Give it a `label` too. */
        iconOnly: { type: Boolean, default: false },
        /** Colour role: one of the theme's, or your own. Unset: the colour of the place it sits in. */
        color: { type: String as PropType<Color>, default: undefined },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined },
        /** The accessible name, written as `aria-label` and never drawn. Unset: the visible text. */
        label: { type: String, default: undefined },
        /**
         * Button only: what it does in a form. Unset is `button`.
         *
         * @docDefault button
         */
        type: { type: String as PropType<'button' | 'submit' | 'reset'>, default: undefined },
        /** Makes it a link. */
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
        current: { type: Boolean, default: undefined }
    },
    emits: {
        /** It was pressed, by pointer or keyboard. Not sent while disabled or loading. */
        press: (event: MouseEvent) => event instanceof Event
    },
    slots: Object as SlotsType<{
        /** The label. */
        default?: () => VNodeChild;
        /** An icon before the label. css-ui's icon class is added to it. */
        icon?: () => VNodeChild;
    }>,
    setup(props, { slots, emit }) {
        const element = shallowRef<HTMLElement | null>(null);

        const root = useRoot(props, { name: 'UiFixture', tag: 'button' });

        useColorCheck('UiFixture', element, () => props.color);

        return () => {
            const { tag, isActive, attrs } = root.value;
            return h(
                tag,
                // The root's click listener comes first, so a link that is off sends nothing.
                mergeProps(
                    attrs,
                    {
                        ref: element,
                        class: uiClass(
                            parts.root,
                            optionClasses(options, { ...props, active: isActive }),
                            roleClass(props.color)
                        ),
                        onClick: (event: MouseEvent) => emit('press', event)
                    },
                    varStyle(vars, props.vars)
                ),
                [slotClass(slots.icon?.(), parts.icon), slots.default?.()]
            );
        };
    }
});

/** The fixture with its public types: what specs, examples and the docs use. */
export const UiFixture = UiFixtureRaw as unknown as PublicComponent<
    typeof UiFixtureRaw,
    LinkRootAttributes
>;

/** The fixture's own props. */
export type UiFixtureProps = OwnProps<typeof UiFixtureRaw>;
