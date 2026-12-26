/**
 * @module
 * css-ui's two square frames that turn against each other, for a wait.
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
import { options, parts, vars } from './UiAnimationRotatingSquares.options';

/** The component as declared: what the API tables read. */
export const UiAnimationRotatingSquaresRaw = defineComponent({
    name: 'UiAnimationRotatingSquares',
    props: {
        /**
         * What is loading, for screen readers: the drawing becomes a progress indicator with this
         * name. Unset or blank: hidden from them, right when a visible text beside it says the
         * same.
         */
        label: { type: String, default: undefined },
        /**
         * Unset: turns without end. `hover`: only under the pointer, never on a touch screen.
         * `active`: only while `active` is set. `once`: one full turn, then still.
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
        /** Faded and still, whatever `animate` says. Unset: normal. */
        disabled: { type: Boolean, default: false },
        /**
         * Colour role of the frames. Unset: the role of an element around it, else the page's text
         * colour.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    setup(props, { attrs }) {
        const element = shallowRef<HTMLDivElement | null>(null);

        useColorCheck('UiAnimationRotatingSquares', element, () => props.color);

        return () => (
            <div
                {...loaderAria(props.label, attrs)}
                {...varStyle(vars, props.vars)}
                ref={element}
                class={uiClass(parts.root, optionClasses(options, props), roleClass(props.color))}
            >
                <div />
                <div />
            </div>
        );
    }
});

/** css-ui's two turning frames. */
export const UiAnimationRotatingSquares =
    UiAnimationRotatingSquaresRaw as unknown as PublicComponent<
        typeof UiAnimationRotatingSquaresRaw,
        HTMLAttributes
    >;

/** What `UiAnimationRotatingSquares` takes beside the native attributes of its root. */
export type UiAnimationRotatingSquaresProps = OwnProps<typeof UiAnimationRotatingSquaresRaw>;
