/**
 * @module
 * Entries of a `UiDropdown` that belong together, with a title over them. The only component with
 * two roots: css-ui writes the heading and the `<ul>` side by side.
 */
import {
    defineComponent,
    h,
    type HTMLAttributes,
    inject,
    mergeProps,
    type PropType,
    provide,
    type SlotsType,
    type VNodeChild
} from 'vue';
import { dropdownKey, useMisuseCheck, useUiId } from '../../composables/index';
import {
    hasContent,
    type HeadingLevel,
    headingTag,
    orText,
    type OwnProps,
    partId,
    type PublicComponent,
    uiClass,
    warn
} from '../../internal/index';
import { parts } from './UiDropdownGroup.options';

/** The group as declared: what the API tables read. */
export const UiDropdownGroupRaw = defineComponent({
    name: 'UiDropdownGroup',
    inheritAttrs: false,
    props: {
        /** A small title over the group, which also names it. The slot `title` wins. Unset: none. */
        title: { type: String, default: undefined },
        /** Level of the title, 1 to 6. */
        headingLevel: { type: Number as PropType<HeadingLevel>, default: 3 },
        /** The accessible name of a group without a title. */
        label: { type: String, default: undefined }
    },
    slots: Object as SlotsType<{
        /** The title, in place of the prop. */
        title?: () => VNodeChild;
        /** The `UiDropdownItem`s. */
        default?: () => VNodeChild;
    }>,
    setup(props, { attrs, slots }) {
        const id = useUiId();

        const list = inject(dropdownKey, undefined);

        provide(dropdownKey, { tag: () => 'ul', close: () => list?.close() });

        useMisuseCheck(() => {
            if (list?.tag() === 'ul')
                warn(
                    'UiDropdownGroup',
                    'a group cannot stand in a `ul`: give its `UiDropdown` `as="div"`.'
                );
        });

        return () => {
            const title = orText(slots.title?.(), props.title);
            const hasTitle = hasContent(title);
            const titleId = partId(id.value, 'title');
            const nameByLabel = props.label ? { 'aria-label': props.label } : {};
            return [
                hasTitle &&
                    h(
                        headingTag(props.headingLevel, 'UiDropdownGroup'),
                        { key: 'title', class: uiClass(parts.title), id: titleId },
                        [title]
                    ),
                <ul
                    key="entries"
                    {...mergeProps(
                        {
                            class: uiClass(parts.root),
                            role: 'list',
                            ...(hasTitle ? { 'aria-labelledby': titleId } : nameByLabel)
                        },
                        attrs
                    )}
                >
                    {slots.default?.()}
                </ul>
            ];
        };
    }
});

/** A group of entries. Every attribute, `class` and `style` too, goes on its `<ul>`. */
export const UiDropdownGroup = UiDropdownGroupRaw as unknown as PublicComponent<
    typeof UiDropdownGroupRaw,
    HTMLAttributes
>;

/** What `UiDropdownGroup` takes beside the native attributes of a `<ul>`. */
export type UiDropdownGroupProps = OwnProps<typeof UiDropdownGroupRaw>;
