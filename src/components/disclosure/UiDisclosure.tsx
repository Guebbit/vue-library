/**
 * @module
 * css-ui's disclosure: a title row that opens the text under it, alone or in a `UiDisclosureGroup`.
 * A native `<details>`, so the browser does the keys, the page search and "one at a time".
 */
import {
    computed,
    defineComponent,
    inject,
    type PropType,
    provide,
    shallowRef,
    type SlotsType,
    type VNodeChild
} from 'vue';
import {
    type DetailsAttributes,
    useColorCheck,
    useDetailsOpen,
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
    takesWordsOf,
    uiClass,
    type Vars,
    varStyle
} from '../../internal/index';
import { disclosureGroupKey } from './disclosure-group-context';
import { options, parts, vars } from './UiDisclosure.options';

/** The disclosure as declared: what the API tables read. */
export const UiDisclosureRaw = defineComponent({
    name: 'UiDisclosure',
    props: {
        /**
         * Whether the content shows, for `v-model:open`. Unset: closed at first, then it keeps its
         * own state.
         *
         * @docDefault closed
         */
        open: { type: Boolean, default: undefined },
        /**
         * The words of the title row. The slot `label` wins. One of the two is needed: it is the
         * name of the row.
         */
        label: { type: String, default: undefined },
        /**
         * Fill and border. Unset draws the filled one: a coloured title row over a content in the
         * page's colours. `transparent` writes in the colour of the place it sits in. In a group,
         * unset takes the group's.
         *
         * @docDefault filled
         */
        variant: {
            type: String as PropType<OptionValue<typeof options, 'variant'>>,
            default: undefined
        },
        /**
         * The sign at the end of the title row. `plus` turns into a cross. Unset draws the chevron.
         * In a group, unset takes the group's.
         *
         * @docDefault chevron
         */
        sign: { type: String as PropType<OptionValue<typeof options, 'sign'>>, default: undefined },
        /**
         * What the title row answers to: `hover` is the pointer and the keyboard focus, `active`
         * keeps the active colour while the content is open. One or a list. Unset: the row does not
         * react. In a group, unset takes the group's.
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
         * Colour role of the title row. Unset takes the colours of the surface. In a group, unset
         * takes the group's.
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
         * It was opened or closed by the user, the page search, or another row of its group. Not
         * sent for a change of your own.
         */
        'update:open': (_open: boolean) => true
    },
    slots: Object as SlotsType<{
        /**
         * The title row, in place of the prop `label`: an icon and words, or a heading. No button
         * or link in it.
         */
        label?: () => VNodeChild;
        /** What opens. It stands in one element of css-ui's. */
        default?: () => VNodeChild;
    }>,
    setup(props, { attrs, slots }) {
        const root = shallowRef<HTMLDetailsElement | null>(null);

        const group = inject(disclosureGroupKey, undefined);
        provide(disclosureGroupKey, undefined);

        const toggle = useDetailsOpen(props, root);
        if (toggle.open && attrs.name === undefined) group?.startedOpen();

        /** Its own words, and the group's where it says nothing. */
        const look = computed(() => ({
            variant: props.variant ?? group?.look.variant,
            sign: props.sign ?? group?.look.sign,
            animate: props.animate ?? group?.look.animate,
            color: props.color ?? group?.look.color
        }));

        useColorCheck('UiDisclosure', root, () => look.value.color);

        const drawSummary = useSummaryRow('UiDisclosure', props, slots, parts.header);

        return () => {
            const content = slots.default?.();
            const { color, ...words } = look.value;
            const name = group?.name.value;
            return (
                <details
                    ref={root}
                    class={uiClass(
                        parts.root,
                        optionClasses(options, { ...words, disabled: props.disabled }),
                        roleClass(color)
                    )}
                    {...(name !== undefined && { name })}
                    {...toggle}
                    {...varStyle(vars, props.vars)}
                >
                    {drawSummary()}
                    {hasContent(content) && <div class={uiClass(parts.content)}>{content}</div>}
                </details>
            );
        };
    }
});

/** css-ui's disclosure. A native `name` joins it to others that stand elsewhere. */
export const UiDisclosure = UiDisclosureRaw as unknown as PublicComponent<
    typeof UiDisclosureRaw,
    DetailsAttributes
>;

/** What `UiDisclosure` takes beside the native attributes of a `<details>`. */
export type UiDisclosureProps = OwnProps<typeof UiDisclosureRaw>;
