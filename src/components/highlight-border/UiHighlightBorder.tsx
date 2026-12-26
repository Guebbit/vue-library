/**
 * @module
 * css-ui's lines along the edges of a tag or of another component. Unlike the other effects, each
 * line is a `<span>` inside that element.
 */
import {
    defineComponent,
    getCurrentInstance,
    h,
    mergeProps,
    type PropType,
    shallowRef,
    type SlotsType,
    type VNode,
    type VNodeChild
} from 'vue';
import { useEffectHost, useMisuseCheck } from '../../composables/index';
import {
    type Color,
    type HostRuntime,
    type HostTarget,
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
import { options, parts, vars } from './UiHighlightBorder.options';

/** One edge. */
type Side = OptionValue<typeof options, 'lines'>;

/** Every edge, in the order css-ui draws them. */
const SIDES = Object.keys(options.lines) as Side[];

/** The lines as declared: what the API tables read. */
export const UiHighlightBorderRaw = defineComponent({
    name: 'UiHighlightBorder',
    props: {
        /**
         * The element or component that gets the lines. Unset: a `div`, or an `a` with `href` or
         * `to`. Not a tag without content, such as `img`: put the picture inside.
         *
         * @docType tag name | component
         */
        as: { type: [String, Object, Function] as PropType<HostRuntime>, default: 'div' },
        /**
         * The edges that get a line. Unset: all four. An empty list draws none.
         *
         * @docDefault all four
         */
        lines: { type: [String, Array] as PropType<Side | readonly Side[]>, default: undefined },
        /**
         * The lines that grow from the other end: top and bottom from the left, left and right from
         * the bottom. No effect with `reveal`. Unset: top and bottom grow from the right, left and
         * right from the top.
         */
        reverse: { type: [String, Array] as PropType<Side | readonly Side[]>, default: undefined },
        /** The lines are at full length and grow in thickness. */
        reveal: { type: Boolean, default: false },
        /** For an element filled in its colour role: the lines take the colour of its text. */
        invert: { type: Boolean, default: false },
        /**
         * Colour role of the lines, and of a component that has one. Unset: the role around it, or the
         * page's text colour.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * What draws the lines. `hover` answers to keyboard focus too, on the element or inside it;
         * `active` needs `active`. Unset: they never show.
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
         * No lines, and faded. A button gets the native attribute, a link loses its address, any
         * other tag only the look.
         */
        disabled: { type: Boolean, default: false },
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
        /** The content. A component in `as` keeps all its own slots; its `label` is not drawn. */
        default?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const instance = getCurrentInstance();
        const firstLine = shallowRef<HTMLElement | null>(null);

        const host = useEffectHost(props, {
            name: 'UiHighlightBorder',
            tag: 'div',
            animate: () => props.animate
        });

        /** One `<span>` per edge. The first tells after mount where the component in `as` put them. */
        const drawLines = (): VNode[] => {
            const { lines, reverse, reveal } = props;
            const reversed = new Set([reverse ?? []].flat());
            const drawn = new Set([lines ?? SIDES].flat());
            return SIDES.filter((side) => drawn.has(side)).map((side, index) => (
                <span
                    key={side}
                    ref={index === 0 ? firstLine : undefined}
                    class={uiClass(
                        optionClasses(options, {
                            lines: side,
                            reverse: reversed.has(side) ? side : undefined,
                            reveal
                        })
                    )}
                />
            ));
        };

        useMisuseCheck(() => {
            const parent = firstLine.value?.parentElement;
            if (parent && parent !== instance?.proxy?.$el)
                warn(
                    'UiHighlightBorder',
                    'the lines are in an inner box of the host, not at its edges. Put the effect on an element around it.'
                );
        });

        return () => {
            const { tag, attrs, words } = host.value;
            // A card draws its text in inner boxes; its slot `root` is directly under the card.
            const place = (tag as { name?: string }).name === 'UiCard' ? 'root' : 'default';
            const content = (
                slots as Record<string, ((...scope: unknown[]) => VNodeChild) | undefined>
            )[place];
            return h(
                tag,
                mergeProps(attrs, varStyle(vars, props.vars), {
                    class: uiClass(
                        parts.root,
                        optionClasses(options, { invert: props.invert, ...words }),
                        roleClass(words.color)
                    )
                }),
                {
                    ...slots,
                    [place]: (...scope: unknown[]) => [...drawLines(), content?.(...scope)]
                }
            );
        };
    }
});

/** css-ui's lines along the edges of a link, a button, or one of our components. */
export const UiHighlightBorder = UiHighlightBorderRaw as unknown as WrapperComponent<
    OwnProps<typeof UiHighlightBorderRaw>,
    'div'
>;

/** What `UiHighlightBorder` takes beside what its host takes. */
export type UiHighlightBorderProps = Omit<OwnProps<typeof UiHighlightBorderRaw>, 'as'> & {
    as?: HostTarget;
};
