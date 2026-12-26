/**
 * @module
 * css-ui's disclosure whose content is a sheet of thick paper: it unfolds panel by panel. A native
 * `<details>`, as `UiDisclosure` is; the unfolding is css-ui's and needs no script.
 */
import {
    defineComponent,
    inject,
    type PropType,
    shallowRef,
    type SlotsType,
    type VNodeChild
} from 'vue';
import {
    type DetailsAttributes,
    useColorCheck,
    useDetailsOpen,
    useMisuseCheck,
    useSummaryRow
} from '../../composables/index';
import {
    type Color,
    hasContent,
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicComponent,
    roleClass,
    slotClass,
    takesWordsOf,
    uiClass,
    type Vars,
    varStyle,
    warn
} from '../../internal/index';
import { disclosureGroupKey } from '../disclosure/disclosure-group-context';
import { options, parts, vars } from './UiDisclosureFold.options';

/** The folded sheet as declared: what the API tables read. */
export const UiDisclosureFoldRaw = defineComponent({
    name: 'UiDisclosureFold',
    props: {
        /**
         * Whether the sheet is unfolded, for `v-model:open`. Unset: folded at first, then it keeps
         * its own state.
         *
         * @docDefault folded
         */
        open: { type: Boolean, default: undefined },
        /**
         * The words of the title. The slot `label` wins. One of the two is needed: it is the name of
         * the row.
         */
        label: { type: String, default: undefined },
        /**
         * The paper. `tonal` is pale, `outlined` has the page's colour and drawn edges, `plain` is
         * only the lines of the folds, `transparent` too, in the text colour of the place it sits
         * in. Unset is `filled`: paper in the colour of the role.
         *
         * @docDefault filled
         */
        variant: {
            type: String as PropType<OptionValue<typeof options, 'variant'>>,
            default: undefined
        },
        /**
         * The sign at the end of the title. `plus` turns into a cross. Unset draws the chevron.
         *
         * @docDefault chevron
         */
        sign: { type: String as PropType<OptionValue<typeof options, 'sign'>>, default: undefined },
        /**
         * What the title answers to: `hover` is the pointer and the keyboard focus, and the folded
         * edges loosen; `active` keeps the active colour while the sheet is open. One or a list.
         * Unset: it does not react. The unfolding is always there.
         */
        animate: {
            type: [String, Array] as PropType<
                | OptionValue<typeof options, 'animate'>
                | readonly OptionValue<typeof options, 'animate'>[]
            >,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /** The user cannot open or close it, and Tab goes past it. `open` still does. */
        disabled: { type: Boolean, default: false },
        /**
         * Colour role of the paper; the panels take their colours from it. Unset takes the colours
         * of the surface.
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
         * It was opened or closed by the user, the page search, or another one with the same `name`.
         * Not sent for a change of your own.
         */
        'update:open': (_open: boolean) => true
    },
    slots: Object as SlotsType<{
        /**
         * The title, in place of the prop `label`: an icon and words, or a heading. No button or
         * link in it.
         */
        label?: () => VNodeChild;
        /**
         * The sheet in parts: each top element is one panel, and gets css-ui's class. Elements only,
         * no loose text between them. Two to six of about the same height unfold best. Wins over the
         * default slot.
         */
        panels?: () => VNodeChild;
        /** The sheet in one piece, without folds. It glides down. */
        default?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const root = shallowRef<HTMLDetailsElement | null>(null);

        const toggle = useDetailsOpen(props, root);

        useColorCheck('UiDisclosureFold', root, () => props.color);

        const isInGroup = inject(disclosureGroupKey, undefined) !== undefined;

        const drawSummary = useSummaryRow('UiDisclosureFold', props, slots, parts.header);

        useMisuseCheck(() => {
            if (isInGroup)
                warn(
                    'UiDisclosureFold',
                    'does not fit in a `UiDisclosureGroup`, whose box is straight: leave a gap between the sheets and give them the same `name`.'
                );
        });

        return () => {
            const panels = slots.panels?.();
            const sheet = hasContent(panels) ? slotClass(panels, parts.panel) : slots.default?.();
            return (
                <details
                    ref={root}
                    class={uiClass(
                        parts.root,
                        optionClasses(options, props),
                        roleClass(props.color)
                    )}
                    {...toggle}
                    {...varStyle(vars, props.vars)}
                >
                    {drawSummary()}
                    {hasContent(sheet) && <div class={uiClass(parts.content)}>{sheet}</div>}
                </details>
            );
        };
    }
});

/** css-ui's sheet of paper under a title. A native `name` lets one of several be open at a time. */
export const UiDisclosureFold = UiDisclosureFoldRaw as unknown as PublicComponent<
    typeof UiDisclosureFoldRaw,
    DetailsAttributes
>;

/** What `UiDisclosureFold` takes beside the native attributes of a `<details>`. */
export type UiDisclosureFoldProps = OwnProps<typeof UiDisclosureFoldRaw>;
