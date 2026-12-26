/**
 * @module
 * css-ui's open book whose pages turn one after the other, for a wait or for work in progress.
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
import { options, parts, vars } from './UiProgressionBookFront.options';

/** The component as declared: what the API tables read. */
export const UiProgressionBookFrontRaw = defineComponent({
    name: 'UiProgressionBookFront',
    props: {
        /**
         * The accessible name: a screen reader hears a progress indicator with this name. Unset or
         * blank: the book is hidden from screen readers, which is right beside a visible text.
         */
        label: { type: String, default: undefined },
        /**
         * Unset: the pages turn without end, in the resting colours. `always`: the same in the
         * role's active colours. `hover`: only while the pointer is over the book, never on a touch
         * screen. `active`: only while the prop `active` is set. `once`: every page turns one time,
         * then the book rests open; a new `key` plays it again.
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
         * Faded and at rest, whatever `animate` says. Unset: neither. It does not change what a
         * screen reader hears.
         */
        disabled: { type: Boolean, default: false },
        /**
         * Colour role that fills cover and pages. Unset takes the role of an element around it,
         * else the theme's `--surface`; with neither the pages are see-through.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    setup(props, { attrs }) {
        const element = shallowRef<HTMLDivElement | null>(null);

        useColorCheck('UiProgressionBookFront', element, () => props.color);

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
            </div>
        );
    }
});

/** css-ui's open book. */
export const UiProgressionBookFront = UiProgressionBookFrontRaw as unknown as PublicComponent<
    typeof UiProgressionBookFrontRaw,
    HTMLAttributes
>;

/** What `UiProgressionBookFront` takes beside the native attributes of its root. */
export type UiProgressionBookFrontProps = OwnProps<typeof UiProgressionBookFrontRaw>;
