/**
 * @module
 * css-ui's sun with four planets in orbit, for a wait.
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
import { options, parts, vars } from './UiProgressionSolarSystem.options';

/** The component as declared: what the API tables read. */
export const UiProgressionSolarSystemRaw = defineComponent({
    name: 'UiProgressionSolarSystem',
    props: {
        /** Draws each orbit as a thin circle. Unset: only the sun and the planets. */
        orbits: { type: Boolean, default: false },
        /**
         * Unset: turns without end, as `always` does. `hover`: only while the pointer is over the
         * drawing, never on a touch screen. `active`: only while `active` is set. `once`: one turn
         * of each planet, then still.
         *
         * @docDefault runs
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
         * Faded and still, whatever `animate` says. Unset: normal. It does not change what is
         * announced.
         */
        disabled: { type: Boolean, default: false },
        /**
         * The name a screen reader reads, such as "Loading": makes it a progress indicator. Unset
         * or blank: hidden from screen readers, right where a visible text stands beside it.
         */
        label: { type: String, default: undefined },
        /**
         * Colour role of the sun and the planets. Unset: the role of an element around it, else the
         * page's text colour.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    setup(props, { attrs }) {
        const element = shallowRef<HTMLDivElement | null>(null);

        useColorCheck('UiProgressionSolarSystem', element, () => props.color);

        return () => (
            <div
                {...loaderAria(props.label, attrs)}
                {...varStyle(vars, props.vars)}
                ref={element}
                class={uiClass(parts.root, optionClasses(options, props), roleClass(props.color))}
            >
                <span />
                <span />
                <span />
                <span />
            </div>
        );
    }
});

/** css-ui's sun and four planets. */
export const UiProgressionSolarSystem = UiProgressionSolarSystemRaw as unknown as PublicComponent<
    typeof UiProgressionSolarSystemRaw,
    HTMLAttributes
>;

/** What `UiProgressionSolarSystem` takes beside the native attributes of its root. */
export type UiProgressionSolarSystemProps = OwnProps<typeof UiProgressionSolarSystemRaw>;
