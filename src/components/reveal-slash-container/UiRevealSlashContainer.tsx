/**
 * @module
 * css-ui's slanted slab, one empty element, and not the container its name speaks of. The container
 * is an element of the app, and moves the slab: `revealSlashContainerHostClass`.
 */
import { defineComponent, type HTMLAttributes, type PropType, shallowRef } from 'vue';
import { useColorCheck } from '../../composables/index';
import {
    type Color,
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
import { options, parts, vars } from './UiRevealSlashContainer.options';

/** The component as declared: what the API tables read. */
export const UiRevealSlashContainerRaw = defineComponent({
    name: 'UiRevealSlashContainer',
    props: {
        /**
         * The side of the container the slab covers. It does not follow the text direction. Unset:
         * `left`.
         *
         * @docDefault left
         */
        side: {
            type: String as PropType<OptionValue<typeof options, 'side'>>,
            default: undefined
        },
        /**
         * The slab reacts by itself, also in a disabled container. `hover`: only while the pointer
         * is on a part of the slab that nothing covers, never on keyboard focus. `active` needs
         * `active`. Unset, the usual case: it follows the container, which has
         * `revealSlashContainerHostClass`.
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
         * Stops the slab's own `animate`. It still follows its container: to stop that, disable the
         * container.
         */
        disabled: { type: Boolean, default: false },
        /**
         * Colour role of this slab alone; a text over it does not follow. Unset: the container's
         * role, else the page's text colour.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    setup(props) {
        const element = shallowRef<HTMLDivElement | null>(null);

        useColorCheck('UiRevealSlashContainer', element, () => props.color);

        return () => (
            <div
                {...varStyle(vars, props.vars)}
                ref={element}
                class={uiClass(parts.root, optionClasses(options, props), roleClass(props.color))}
            />
        );
    }
});

/**
 * css-ui's slanted slab over one side of a container, not the container. Put it inside an element of
 * your own.
 */
export const UiRevealSlashContainer = UiRevealSlashContainerRaw as unknown as PublicComponent<
    typeof UiRevealSlashContainerRaw,
    HTMLAttributes
>;

/** What `UiRevealSlashContainer` takes beside the native attributes of its root. */
export type UiRevealSlashContainerProps = OwnProps<typeof UiRevealSlashContainerRaw>;
