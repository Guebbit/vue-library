/**
 * @module
 * One row of a `UiList`: a text, a link or a button. The link or the button is alone in its row, so
 * css-ui lets it fill the whole of it.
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
import {
    refuseClick,
    useMisuseCheck,
    useNameCheck,
    useNestedControlCheck,
    useRoot
} from '../../composables/index';
import {
    classProp,
    hasContent,
    type IconPlacement,
    type LinkRootAttributes,
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicComponent,
    slotClass,
    splitAttrs,
    takesWordsOf,
    type To,
    warn
} from '../../internal/index';
import { options, parts } from './UiListItem.options';

/** The row as declared: what the API tables read. */
export const UiListItemRaw = defineComponent({
    name: 'UiListItem',
    inheritAttrs: false,
    props: {
        /** Makes the row a link. Unset, and without `to`, it is no link. */
        href: { type: String, default: undefined },
        /**
         * Router address: makes it a link. Wins over `href`. The row of the open page is marked by
         * itself.
         *
         * @docType string | RouteLocationRaw
         */
        to: { type: [String, Object] as PropType<To> },
        /**
         * Makes the row a button. A link wins over it.
         *
         * @docGroup behaviour
         */
        button: { type: Boolean, default: false },
        /**
         * The open page: writes `aria-current="page"`, and `animate="active"` answers to it. The
         * `animate` is that of the list. Unset follows the router with `to`; `false` never marks
         * it.
         */
        current: { type: Boolean, default: undefined },
        /**
         * Selected: writes the class `active`, which `animate="active"` answers to. Only a look.
         * The `animate` is that of the list.
         */
        active: { type: Boolean, default: false },
        /**
         * `always`: the row always looks chosen, whatever the list's `animate`. Unset follows the
         * list.
         */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /** Dimmed; it does not react and cannot be followed or pressed. */
        disabled: { type: Boolean, default: false },
        /**
         * The icon before or after the label. Unset is `start`.
         *
         * @docDefault start
         */
        iconPlacement: { type: String as PropType<IconPlacement>, default: undefined },
        /**
         * The accessible name of a link or a button without words. Unset: the text is the name. Not
         * written on a plain row.
         */
        label: { type: String, default: undefined }
    },
    slots: Object as SlotsType<{
        /**
         * The label. Each element in it stands apart from the text beside it: wrap text mixed with
         * elements in one `<span>`.
         */
        default?: () => VNodeChild;
        /**
         * An svg, an `<img>`, or a short text in a `<span>`. Its css-ui class is added for you; an
         * `<img>` needs none.
         */
        icon?: () => VNodeChild;
        /** An inner `UiList`. Give it a row of its own, under the row it belongs to. */
        nested?: () => VNodeChild;
    }>,
    setup(props, { attrs, slots }) {
        /** The link or the button in the row; empty in a plain one. */
        const element = shallowRef<HTMLElement | null>(null);

        /** Whether the row asks for a link, which wins over `button`. */
        const wantsLink = (): boolean => (props.href ?? props.to ?? undefined) !== undefined;

        // `useRoot` reads its tag once and `button` may change, so the tag goes in as `as`.
        const root = useRoot(
            {
                get as() {
                    return props.button && !wantsLink() ? 'button' : 'li';
                },
                get href() {
                    return props.href;
                },
                get to() {
                    return props.to;
                },
                get current() {
                    return props.current;
                },
                get disabled() {
                    return props.disabled;
                },
                get active() {
                    return props.active;
                },
                get label() {
                    return props.label;
                }
            },
            // Whether a chosen row is seen is the list's to say.
            { name: 'UiListItem', tag: 'li', autoCurrent: true, answersToActive: () => true }
        );

        useNameCheck('UiListItem', element, root, { label: () => props.label });

        useNestedControlCheck('UiListItem', element, root);

        useMisuseCheck(() => {
            if (props.button && wantsLink())
                warn(
                    'UiListItem',
                    '`button` does nothing on a row with `href` or `to`: it is a link.'
                );
        });

        /** Icon and label, in the order asked for. */
        const drawContent = (): VNodeChild[] => {
            const icon = slotClass(slots.icon?.(), ({ type }) =>
                type === 'img' ? undefined : parts.icon
            );
            const label = slots.default?.();
            return props.iconPlacement === 'end' ? [label, icon] : [icon, label];
        };

        /** The inner list in the `<span>` css-ui asks for. */
        const drawNested = (): VNodeChild => {
            const nested = slots.nested?.();
            return hasContent(nested) && h('span', [nested]);
        };

        /** A disabled plain row says so, and no click runs on it or inside it: `useRoot` guards links only. */
        const plainGuard = (): Record<string, unknown> =>
            props.disabled ? { 'aria-disabled': 'true', onClickCapture: refuseClick } : {};

        return () => {
            const { tag, attrs: own, isActive } = root.value;
            const { wrapper, control } = splitAttrs(attrs);
            const row = mergeProps(
                classProp(optionClasses(options, { ...props, active: isActive })),
                wrapper
            );
            return tag === 'li' ? (
                <li {...mergeProps(row, own, plainGuard(), control)}>
                    {drawContent()}
                    {drawNested()}
                </li>
            ) : (
                <li {...row}>
                    {/* `own` first, or the app's click would run on a disabled link. */}
                    {h(tag, { ...mergeProps(own, control), ref: element }, drawContent())}
                    {drawNested()}
                </li>
            );
        };
    }
});

/**
 * A row of a list. `class` and `style` go on the `<li>`, every other attribute and listener on its
 * link or button, or on the `<li>` of a plain row.
 */
export const UiListItem = UiListItemRaw as unknown as PublicComponent<
    typeof UiListItemRaw,
    LinkRootAttributes
>;

/** What `UiListItem` takes beside the native attributes of its link or button. */
export type UiListItemProps = OwnProps<typeof UiListItemRaw>;
