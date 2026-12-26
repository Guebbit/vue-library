/**
 * @module
 * css-ui's book seen from the side, whose pages turn one way and then back, for a wait.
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
import { options, parts, vars } from './UiProgressionBookSide.options';

/** css-ui styles 19: the first is never shown, the other 18 turn. */
const PAGE_ITEMS = 19;

/** The component as declared: what the API tables read. */
export const UiProgressionBookSideRaw = defineComponent({
    name: 'UiProgressionBookSide',
    props: {
        /**
         * The accessible name: a screen reader hears a progress indicator with this name. Unset or
         * blank: the drawing is hidden from screen readers, which is right beside a visible text.
         */
        label: { type: String, default: undefined },
        /**
         * Unset: stands still, closed. `always` keeps turning the pages, `active` does while the
         * prop `active` is set, `hover` under the mouse pointer and never on a touch screen, `once`
         * plays one loop and ends closed. A new `key` on the component plays `once` again.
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
         * Faded and closed, whatever `animate` says. Unset: neither. What a screen reader hears
         * does not change: say it in `label`, "Loading, paused".
         */
        disabled: { type: Boolean, default: false },
        /**
         * Colour role of the book. Unset takes the role of the element around it, else the page's
         * text colour.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    setup(props, { attrs }) {
        const element = shallowRef<HTMLDivElement | null>(null);

        useColorCheck('UiProgressionBookSide', element, () => props.color);

        return () => (
            <div
                {...loaderAria(props.label, attrs)}
                {...varStyle(vars, props.vars)}
                ref={element}
                class={uiClass(parts.root, optionClasses(options, props), roleClass(props.color))}
            >
                <div class={uiClass(parts.book)}>
                    <div />
                    <div />
                    <div />
                </div>
                <ul class={uiClass(parts.pages)}>
                    {Array.from({ length: PAGE_ITEMS }, () => (
                        <li />
                    ))}
                </ul>
            </div>
        );
    }
});

/** css-ui's book seen from the side. */
export const UiProgressionBookSide = UiProgressionBookSideRaw as unknown as PublicComponent<
    typeof UiProgressionBookSideRaw,
    HTMLAttributes
>;

/** What `UiProgressionBookSide` takes beside the native attributes of its root. */
export type UiProgressionBookSideProps = OwnProps<typeof UiProgressionBookSideRaw>;
