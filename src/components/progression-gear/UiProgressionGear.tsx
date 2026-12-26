/**
 * @module
 * css-ui's two gears that turn against each other, for a wait or for work in progress.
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
import { loaderAria } from '../../internal/loader-aria';
import { options, parts, vars } from './UiProgressionGear.options';

/** The component as declared: what the API tables read. */
export const UiProgressionGearRaw = defineComponent({
    name: 'UiProgressionGear',
    props: {
        /**
         * The accessible name: a screen reader hears a progress indicator with this name. Unset or
         * blank: the drawing is hidden from screen readers, which is right beside a visible text.
         */
        label: { type: String, default: undefined },
        /**
         * Unset: stands still. `always` keeps turning, `active` turns while the prop `active` is
         * set, `hover` turns under the mouse pointer and never on a touch screen, `once` makes one
         * full turn. A new `key` on the component plays `once` again.
         *
         * @docDefault still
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
         * Faded and at rest, whatever `animate` says. Unset: neither. What a screen reader hears
         * does not change: say it in `label`, "Loading, paused".
         */
        disabled: { type: Boolean, default: false },
        /**
         * Colour role of the gears. Unset takes the role of the element around them, else the
         * page's text colour.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    setup(props, { attrs }) {
        const element = shallowRef<HTMLDivElement | null>(null);

        useColorCheck('UiProgressionGear', element, () => props.color);

        return () => (
            <div
                {...loaderAria(props.label, attrs)}
                {...varStyle(vars, props.vars)}
                ref={element}
                class={uiClass(parts.root, optionClasses(options, props), roleClass(props.color))}
            />
        );
    }
});

/** css-ui's two gears. */
export const UiProgressionGear = UiProgressionGearRaw as unknown as PublicComponent<
    typeof UiProgressionGearRaw,
    HTMLAttributes
>;

/** What `UiProgressionGear` takes beside the native attributes of its root. */
export type UiProgressionGearProps = OwnProps<typeof UiProgressionGearRaw>;
