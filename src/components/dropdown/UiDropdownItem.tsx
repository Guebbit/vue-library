/**
 * @module
 * One entry of a `UiDropdown`: a link or a button in its row. Using it closes the list.
 */
import {
    defineComponent,
    h,
    inject,
    mergeProps,
    type PropType,
    shallowRef,
    type SlotsType,
    type VNodeChild
} from 'vue';
import {
    dropdownKey,
    useColorCheck,
    useMisuseCheck,
    useNameCheck,
    useNestedControlCheck,
    useRoot
} from '../../composables/index';
import {
    LINK_NOT_PRESSED,
    inPlaces,
    type Color,
    hasContent,
    type LinkRootAttributes,
    optionClasses,
    type OwnProps,
    type PublicComponent,
    roleClass,
    slotClass,
    type To,
    uiClass,
    warn
} from '../../internal/index';
import { options, parts } from './UiDropdownItem.options';

/** A press that opens a link in another tab or window, and leaves this page as it is. */
const opensElsewhere = (event: MouseEvent): boolean =>
    event.ctrlKey || event.metaKey || event.shiftKey;

/** The entry as declared: what the API tables read. */
export const UiDropdownItemRaw = defineComponent({
    name: 'UiDropdownItem',
    inheritAttrs: false,
    props: {
        /** Makes the entry a link. Unset, and without `to`, it is a button. */
        href: { type: String, default: undefined },
        /**
         * Router address: makes it a link. Wins over `href`. The entry of the open page is marked
         * by itself.
         *
         * @docType string | RouteLocationRaw
         */
        to: { type: [String, Object] as PropType<To> },
        /**
         * The open page: writes `aria-current="page"` and looks chosen. Unset follows the router
         * with `to`; `false` never marks it.
         */
        current: { type: Boolean, default: undefined },
        /**
         * Makes a button one that is on or off: chosen look and `aria-pressed`. The list then stays
         * open. Unset: a plain action. Not for links.
         */
        pressed: { type: Boolean, default: undefined },
        /** Selected: writes the class `active`. Only a look. */
        active: { type: Boolean, default: false },
        /** Something that cannot be taken back: red, or the theme's `error`. */
        danger: { type: Boolean, default: false },
        /**
         * Cannot be used, and Tab goes past it. A link loses its address and is announced as
         * disabled.
         */
        disabled: { type: Boolean, default: false },
        /**
         * Whether the list stays open when the entry is used. Unset: it closes, except by an entry
         * with `pressed`.
         */
        keepOpen: { type: Boolean, default: undefined },
        /** A few words at the end of the entry. The slot `note` wins. */
        note: { type: String, default: undefined },
        /** Colour role of this entry alone. Unset takes the list's. */
        color: { type: String as PropType<Color>, default: undefined }
    },
    slots: Object as SlotsType<{
        /** The words. */
        default?: () => VNodeChild;
        /**
         * An svg, a picture or an icon component, before the words. It gets css-ui's class by
         * itself.
         */
        icon?: () => VNodeChild;
        /**
         * One element at the end in place of the prop `note`, such as a `<kbd>` with the shortcut.
         */
        note?: () => VNodeChild;
        /**
         * A second `UiDropdown`, which this entry opens. Give the entry `popovertarget` with its
         * `id`.
         */
        nested?: () => VNodeChild;
    }>,
    setup(props, { attrs, slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        const list = inject(dropdownKey, undefined);

        const root = useRoot(props, { name: 'UiDropdownItem', tag: 'button', autoCurrent: true });

        useColorCheck('UiDropdownItem', element, () => props.color);

        useNameCheck('UiDropdownItem', element, root);

        useNestedControlCheck('UiDropdownItem', element, root);

        /** On or off, or `undefined` for a plain action. */
        const pressedState = (): boolean | undefined => props.pressed ?? undefined;

        useMisuseCheck(() => {
            if (root.value.isLink && pressedState() !== undefined)
                warn('UiDropdownItem', LINK_NOT_PRESSED);
            if (list && list.tag() !== 'ul')
                warn('UiDropdownItem', 'an entry stands in a `ul`: put it in a `UiDropdownGroup`.');
        });

        /** The entry was used: closes the list, unless it should stay. */
        const onUse = (event: MouseEvent): void => {
            const { isLink } = root.value;
            if (isLink && opensElsewhere(event)) return;
            if (props.keepOpen ?? (!isLink && pressedState() !== undefined)) return;
            list?.close();
        };

        const drawNote = (): VNodeChild => {
            const own = slots.note?.();
            if (hasContent(own)) return slotClass(own, parts.note);
            return hasContent(props.note) && h('span', { class: uiClass(parts.note) }, props.note);
        };

        return () => {
            const { tag, attrs: own, isLink, isActive } = root.value;
            const nested = slots.nested?.();
            const control = mergeProps(
                // First, or the app's click would run on a disabled link.
                own,
                {
                    class: uiClass(
                        parts.item,
                        optionClasses(options, { ...props, active: isActive }),
                        roleClass(props.color)
                    ),
                    ...(!isLink &&
                        pressedState() !== undefined && { 'aria-pressed': String(props.pressed) })
                },
                attrs,
                // Last, after the app's. With `popovertarget` the browser does what that says.
                attrs.popovertarget === undefined ? { onClick: onUse } : {}
            );
            return (
                <li>
                    {h(
                        tag,
                        { ...control, ref: element },
                        inPlaces([
                            slotClass(slots.icon?.(), parts.icon),
                            slots.default?.(),
                            drawNote()
                        ])
                    )}
                    {nested}
                </li>
            );
        };
    }
});

/**
 * An entry of a dropdown: a button, or a link with `href` or `to`. Every attribute, `class` and
 * `style` too, goes on that link or button.
 */
export const UiDropdownItem = UiDropdownItemRaw as unknown as PublicComponent<
    typeof UiDropdownItemRaw,
    LinkRootAttributes
>;

/** What `UiDropdownItem` takes beside the native attributes of its link or button. */
export type UiDropdownItemProps = OwnProps<typeof UiDropdownItemRaw>;
