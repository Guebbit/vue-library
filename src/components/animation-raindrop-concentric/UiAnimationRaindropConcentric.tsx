/**
 * @module
 * css-ui's rings that spread from one point and fade, like a drop on water. Decoration, hidden from
 * screen readers.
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
import { options, parts, vars } from './UiAnimationRaindropConcentric.options';

/** The component as declared: what the API tables read. */
export const UiAnimationRaindropConcentricRaw = defineComponent({
    name: 'UiAnimationRaindropConcentric',
    props: {
        /**
         * How the rings follow each other. `even`, the same as unset: one after the other, at one
         * pace. `irregular`: each ring has its own speed. `drift`: heavier rings, each at its own
         * pace, that end in the role's active colour.
         *
         * @docDefault even
         */
        pattern: {
            type: String as PropType<OptionValue<typeof options, 'pattern'>>,
            default: undefined
        },
        /**
         * Colour role of the rings. Unset takes the role of the element around it, else the page's
         * text colour.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * Unset: stands still. When the rings run: `hover` while the pointer is over them, never on
         * a touch screen; `active` while `active` is set; `always` without end; `once` a single
         * run, after which no ring is left. A new `key` runs it again.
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
        /** The rings stand still and fade. */
        disabled: { type: Boolean, default: false },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    setup(props) {
        const element = shallowRef<HTMLDivElement | null>(null);

        useColorCheck('UiAnimationRaindropConcentric', element, () => props.color);

        return () => (
            <div
                aria-hidden="true"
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

/** css-ui's rings on water. */
export const UiAnimationRaindropConcentric =
    UiAnimationRaindropConcentricRaw as unknown as PublicComponent<
        typeof UiAnimationRaindropConcentricRaw,
        HTMLAttributes
    >;

/** What `UiAnimationRaindropConcentric` takes beside the native attributes of its root. */
export type UiAnimationRaindropConcentricProps = OwnProps<typeof UiAnimationRaindropConcentricRaw>;
