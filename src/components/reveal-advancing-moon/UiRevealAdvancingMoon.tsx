/**
 * @module
 * css-ui's moon: a picture, or any block, that waits far away, dim and blurred, then comes forward
 * and sharpens. The picture itself is the root where nothing else is needed.
 */
import {
    type AnchorHTMLAttributes,
    defineComponent,
    h,
    mergeProps,
    type PropType,
    shallowRef,
    type SlotsType,
    type VNodeChild
} from 'vue';
import {
    useMisuseCheck,
    useNameCheck,
    useNestedControlCheck,
    useRoot
} from '../../composables/index';
import {
    hasContent,
    type ImageSource,
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicComponent,
    takesWordsOf,
    type To,
    uiClass,
    type Vars,
    type VarValues,
    varStyle,
    warn
} from '../../internal/index';
import { options, ownVars, parts, vars } from './UiRevealAdvancingMoon.options';

/** One end of the moon's journey. A key left out keeps css-ui's value. */
export interface MoonPose {
    /** Shift to the side. A percentage counts the moon's own width; negative is left. */
    'slide-x'?: VarValues['css'];
    /** Shift down. A percentage counts the moon's own height; negative is up. */
    'slide-y'?: VarValues['css'];
    /** Size, `1` is its own. */
    scale?: VarValues['number'];
    /** Blur, a length. */
    blur?: VarValues['css'];
    /** Opacity, from 0 to 1. */
    opacity?: VarValues['number'];
}

/** The variables of one end: `scale` of the pose `start` is `scale-start`. */
const poseVars = (pose: MoonPose | undefined, end: 'start' | 'end'): Vars<typeof ownVars> =>
    Object.fromEntries(Object.entries(pose ?? {}).map(([key, value]) => [`${key}-${end}`, value]));

/** The component as declared: what the API tables read. */
export const UiRevealAdvancingMoonRaw = defineComponent({
    name: 'UiRevealAdvancingMoon',
    props: {
        /**
         * The picture. Without a link it is the moon itself; in a link its `alt` is the link's name.
         * Slot content wins over it. Unset: fill the slot.
         */
        image: { type: Object as PropType<ImageSource>, default: undefined },
        /** Address: the moon is a link around its picture or its slot. Unset: no link. */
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
         * The box around slot content: `span` inside a button or a paragraph. No effect with a link,
         * or where `image` is the moon.
         */
        as: { type: String as PropType<'div' | 'span'>, default: 'div' },
        /**
         * The far pose, with the keys `slide-x`, `slide-y`, `scale`, `blur` and `opacity`. The moon
         * waits here; with `leaving` it goes here. A key left out keeps css-ui's value. Unset: 60% of
         * its width to the left, 0.6 of its size, dim and blurred.
         *
         * @docType MoonPose
         * @docGroup look
         */
        start: { type: Object as PropType<MoonPose>, default: undefined },
        /**
         * The near pose, with the same keys: where the moon arrives; with `leaving` it waits here.
         * Unset: in its place, full size, sharp.
         *
         * @docType MoonPose
         * @docGroup look
         */
        end: { type: Object as PropType<MoonPose>, default: undefined },
        /**
         * The moon goes away instead of coming. It stops half visible: give `start` an `opacity` of
         * `0` for a full fade.
         */
        leaving: { type: Boolean, default: false },
        /**
         * The slot holds two elements, and the second covers the first on the way. The first gives
         * the size.
         */
        swap: { type: Boolean, default: false },
        /**
         * The moon reacts by itself. `hover`: also on keyboard focus; it slides away from the
         * pointer, unless `start` has `'slide-x': '0'`. `active` needs `active`. Unset: it follows an
         * element around it that has `revealAdvancingMoonHostClass`; without one it stays far, dim
         * and blurred.
         */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /**
         * Selected: writes the class `active`, which `animate="active"` answers to. Only a look.
         */
        active: { type: Boolean, default: false },
        /**
         * The moon stays where it waits, also when an element around it moves the others. A link
         * loses its address.
         */
        disabled: { type: Boolean, default: false },
        /**
         * css-ui's variables of this component, without their prefix. Unset: css-ui's values. The
         * journey then takes ten seconds. The poses are `start` and `end`.
         */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /** The moon when it is not one picture, or the two elements of `swap`. */
        default?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const NAME = 'UiRevealAdvancingMoon';

        const element = shallowRef<HTMLElement | null>(null);

        const root = useRoot(props, { name: NAME, tag: 'div' });

        useNameCheck(NAME, element, root);
        useNestedControlCheck(NAME, element, root);

        useMisuseCheck(() => {
            const moon = element.value;
            if (!moon) return;
            if (props.swap && moon.children.length !== 2)
                warn(NAME, '`swap` needs exactly two elements in the slot.');
            const isEmpty = moon.children.length === 0 && !moon.textContent.trim();
            if (isEmpty && moon.localName !== 'img')
                warn(NAME, 'there is nothing to show: set `image`, or fill the slot.');
        });

        return () => {
            const { tag, isLink, isActive, attrs } = root.value;
            const content = slots.default?.();
            const picture = hasContent(content) ? undefined : props.image;
            const own = mergeProps(
                attrs,
                varStyle(vars, props.vars),
                varStyle(ownVars, {
                    ...poseVars(props.start, 'start'),
                    ...poseVars(props.end, 'end')
                }),
                {
                    ref: element,
                    class: uiClass(
                        parts.root,
                        optionClasses(options, {
                            ...props,
                            active: isActive,
                            // css-ui reads the `aria-disabled` of a link.
                            disabled: props.disabled && !isLink
                        })
                    )
                }
            );
            if (picture && !isLink) return h('img', mergeProps({ ...picture }, own));
            return h(tag, own, [picture ? h('img', { ...picture }) : content]);
        };
    }
});

/** css-ui's moon: a picture or a block that comes forward. */
export const UiRevealAdvancingMoon = UiRevealAdvancingMoonRaw as unknown as PublicComponent<
    typeof UiRevealAdvancingMoonRaw,
    AnchorHTMLAttributes
>;

/** What `UiRevealAdvancingMoon` takes beside the native attributes of its root. */
export type UiRevealAdvancingMoonProps = OwnProps<typeof UiRevealAdvancingMoonRaw>;
