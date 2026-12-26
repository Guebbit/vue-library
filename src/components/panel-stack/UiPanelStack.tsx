/**
 * @module
 * css-ui's deck of large slabs that pile up while the page, or a box of its own, scrolls. All of it
 * is css: here is no script but the warnings.
 */
import {
    computed,
    defineComponent,
    h,
    type HTMLAttributes,
    mergeProps,
    type PropType,
    provide,
    shallowRef,
    type SlotsType,
    type VNodeChild
} from 'vue';
import { useColorCheck, useMisuseCheck } from '../../composables/index';
import {
    type Color,
    optionClasses,
    type OwnProps,
    type PublicComponent,
    roleClass,
    uiClass,
    type Vars,
    varStyle,
    warn
} from '../../internal/index';
import { slabTagKey } from './panel-stack-context';
import { options, ownVars, parts, vars } from './UiPanelStack.options';

/** The deck as declared: what the API tables read. */
export const UiPanelStackRaw = defineComponent({
    name: 'UiPanelStack',
    inheritAttrs: false,
    props: {
        /**
         * Tag of the deck. `ol`: the order means something. `ul`: it does not. `div`: no list for a
         * screen reader. The slabs follow with `li` or `div`.
         */
        as: { type: String as PropType<'ol' | 'ul' | 'div'>, default: 'ol' },
        /**
         * Each slab starts with its number: 01, 02, … A slab with a `number` shows that instead.
         */
        numbered: { type: Boolean, default: false },
        /** A plain list: nothing sticks. */
        loose: { type: Boolean, default: false },
        /**
         * The deck scrolls in a box of its own, not with the page. `label` is the name of the box for
         * screen readers, not drawn. `height` is any CSS height; left out, it is 32em. Your
         * attributes, `class` and `style` stay on the deck. Decide it once: a change draws the slabs anew.
         * Unset: no box.
         *
         * @docType { label: string; height?: string }
         * @docGroup look
         */
        boxed: {
            type: Object as PropType<{ label: string; height?: string }>,
            default: undefined
        },
        /**
         * Colour role: four tones made from it, in turn. Unset: tones of the page's own colours.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /** The slabs, and nothing else: css-ui counts them. `v-for` and `v-if` are fine. */
        default?: () => VNodeChild;
    }>,
    setup(props, { attrs, slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        provide(
            slabTagKey,
            computed(() => (props.as === 'div' ? 'div' : 'li'))
        );

        useColorCheck('UiPanelStack', element, () => props.color);

        /** The name of the box; `undefined` where it is missing or blank. */
        const boxName = (): string | undefined => {
            const label = props.boxed?.label;
            return label?.trim() ? label : undefined;
        };

        useMisuseCheck(() => {
            // `null` is unset, for every prop.
            if ((props.boxed ?? undefined) !== undefined && !boxName())
                warn(
                    'UiPanelStack',
                    '`boxed` needs a `label`: the name of the scroll box for screen readers.'
                );
        });

        return () => {
            const deck = h(
                (props.as as string | null) ?? 'ol',
                mergeProps(
                    {
                        ref: element,
                        class: uiClass(
                            parts.root,
                            optionClasses(options, props),
                            roleClass(props.color)
                        )
                    },
                    varStyle(vars, props.vars),
                    attrs
                ),
                [slots.default?.()]
            );
            // The deck is the direct child of its box: css-ui looks for it there.
            return props.boxed ? (
                <div
                    class={uiClass(parts.box)}
                    // eslint-disable-next-line jsx-a11y-x/no-noninteractive-tabindex -- css-ui's own markup: a box that scrolls needs the focus, or the arrow keys cannot scroll it (WCAG 2.1.1).
                    tabindex={0}
                    role="group"
                    aria-label={boxName()}
                    {...varStyle(ownVars, { 'box-height': props.boxed.height })}
                >
                    {deck}
                </div>
            ) : (
                deck
            );
        };
    }
});

/** css-ui's deck of slabs. It holds `UiPanelStackSlab`s and nothing else. */
export const UiPanelStack = UiPanelStackRaw as unknown as PublicComponent<
    typeof UiPanelStackRaw,
    HTMLAttributes
>;

/** What `UiPanelStack` takes beside the native attributes of the deck. */
export type UiPanelStackProps = OwnProps<typeof UiPanelStackRaw>;
