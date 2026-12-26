/**
 * @module
 * css-ui's button with a cut corner and a second colour, which glitches into a second word.
 */
import {
    defineComponent,
    h,
    type PropType,
    shallowRef,
    type SlotsType,
    type VNodeChild
} from 'vue';
import { useButtonState, useColorCheck, useMisuseCheck } from '../../composables/index';
import {
    type Color,
    type LinkRootAttributes,
    neverShows,
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicComponent,
    roleClass,
    takesWordsOf,
    type To,
    uiClass,
    type Vars,
    varStyle,
    warn
} from '../../internal/index';
import { slotText } from './slot-text';
import { options, parts, vars } from './UiButtonCyberpunk.options';

/** The button as declared: what the API tables read. */
export const UiButtonCyberpunkRaw = defineComponent({
    name: 'UiButtonCyberpunk',
    props: {
        /**
         * The second word, about as long as the label: the glitch turns the label into it. Needs
         * `animate`. Unset or blank: the label stays.
         */
        flickerText: { type: String, default: undefined },
        /**
         * `sm` is as tall as a `UiButton`, for use inside a page. Unset is `md`, the size for a hero.
         *
         * @docDefault md
         */
        size: { type: String as PropType<OptionValue<typeof options, 'size'>>, default: undefined },
        /**
         * When it glitches: `hover`, once, under the pointer and on keyboard focus; `active`, once,
         * when it becomes active; `always`, in a loop. Unset: never.
         */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /**
         * Colour role. Unset takes the page's text colour as the fill, and its surface as the text.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * Selected: writes the class `active`, which `animate="active"` answers to. Only a look.
         * For a toggle use `pressed`.
         */
        active: { type: Boolean, default: false },
        /**
         * Makes it a toggle and writes `aria-pressed`. Seen only with `animate="active"`. Unset: a
         * plain button. Not for links.
         */
        pressed: { type: Boolean, default: undefined },
        /**
         * The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset:
         * not marked.
         */
        current: { type: Boolean, default: undefined },
        /** Cannot be used. A link loses its address and is announced as disabled. */
        disabled: { type: Boolean, default: false },
        /**
         * The accessible name. Unset: the text of the slot. Needed with `flickerText` when a
         * component draws that text.
         */
        label: { type: String, default: undefined },
        /** Makes it a link. */
        href: { type: String, default: undefined },
        /**
         * Router address: makes it a link. Wins over `href`.
         *
         * @docType string | RouteLocationRaw
         */
        to: { type: [String, Object] as PropType<To> },
        /**
         * Unset is `button`, so in a form write `submit`. Not used on a link.
         *
         * @docDefault button
         */
        type: { type: String as PropType<'button' | 'submit' | 'reset'>, default: undefined },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /** The label. */
        default?: () => VNodeChild;
    }>,
    setup(props, { slots, attrs: appAttributes }) {
        const element = shallowRef<HTMLElement | null>(null);

        const state = useButtonState(props, element, {
            name: 'UiButtonCyberpunk',
            pressedIsActive: () => props.animate === 'active'
        });

        useColorCheck('UiButtonCyberpunk', element, () => props.color);

        /** Whether the last render found no name to put in place of the second word. */
        let isMisread = false;

        useMisuseCheck(() => {
            if (isMisread)
                warn(
                    'UiButtonCyberpunk',
                    '`flickerText` is read aloud together with the label, and the text of the slot is not known here. Give the button a `label`.'
                );
            if (props.flickerText?.trim() && !props.animate)
                warn('UiButtonCyberpunk', neverShows('`flickerText`'));
        });

        /** Whether the app names the button itself. */
        const isNamed = (): boolean =>
            Boolean(props.label?.trim()) ||
            ['aria-label', 'aria-labelledby'].some((name) => appAttributes[name] !== undefined);

        /**
         * The second word, and the label as the name: css-ui draws the word as generated text, which
         * would be read after the label, at rest too. Nothing without a word: a blank one would
         * cover the label with an empty face.
         */
        const flickerAttributes = (content: VNodeChild): Record<string, string> => {
            const word = props.flickerText;
            isMisread = false;
            if (!word?.trim()) return {};
            const second = { 'data-flicker-text': word };
            if (isNamed()) return second;
            const name = slotText(content);
            if (name !== undefined) return { ...second, 'aria-label': name };
            isMisread = true;
            return second;
        };

        return () => {
            const { root, attrs, isActive } = state.value;
            const content = slots.default?.();
            return h(
                root.tag,
                {
                    ...root.attrs,
                    ...attrs,
                    ...flickerAttributes(content),
                    ...varStyle(vars, props.vars),
                    ref: element,
                    class: uiClass(
                        parts.root,
                        optionClasses(options, { ...props, active: isActive }),
                        roleClass(props.color)
                    )
                },
                [content]
            );
        };
    }
});

/** css-ui's cyberpunk button. A native `<button>`, or a link with `href` or `to`. */
export const UiButtonCyberpunk = UiButtonCyberpunkRaw as unknown as PublicComponent<
    typeof UiButtonCyberpunkRaw,
    LinkRootAttributes
>;

/** What `UiButtonCyberpunk` takes beside the native attributes of a button or a link. */
export type UiButtonCyberpunkProps = OwnProps<typeof UiButtonCyberpunkRaw>;
