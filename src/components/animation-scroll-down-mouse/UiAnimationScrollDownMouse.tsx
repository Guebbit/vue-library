/**
 * @module
 * css-ui's mouse outline with a dot that falls inside it: a hint that the page goes on below.
 */
import { type AnchorHTMLAttributes, defineComponent, h, type PropType, shallowRef } from 'vue';
import { useColorCheck, useNameCheck, useRoot } from '../../composables/index';
import {
    type Color,
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicComponent,
    roleClass,
    takesWordsOf,
    type To,
    uiClass,
    type Vars,
    varStyle
} from '../../internal/index';
import { options, parts, vars } from './UiAnimationScrollDownMouse.options';

const NAME = 'UiAnimationScrollDownMouse';

/** The component as declared: what the API tables read. */
export const UiAnimationScrollDownMouseRaw = defineComponent({
    name: 'UiAnimationScrollDownMouse',
    props: {
        /**
         * Address of the next section, such as `#content`. Unset, and without `to`: a plain box,
         * only decoration.
         */
        href: { type: String, default: undefined },
        /**
         * Router address: makes it a link. Wins over `href`.
         *
         * @docType string | RouteLocationRaw
         */
        to: { type: [String, Object] as PropType<To> },
        /**
         * Accessible name of the link, written as `aria-label`. A link needs one. Unset: no name is
         * written. Not written on a plain box.
         */
        label: { type: String, default: undefined },
        /**
         * Unset: stands still. `hover` also answers to keyboard focus, `active` waits for `active`,
         * `once` runs one loop.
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
        /** An arrow under the mouse. Unset: none. */
        chevron: { type: Boolean, default: false },
        /**
         * One character that falls in place of the dot, such as `↓`. A longer text leaves the
         * outline. Unset or empty: the dot. It is not a name.
         */
        glyph: { type: String, default: undefined },
        /** Faded and still; a link cannot be reached or followed. Unset: off. */
        disabled: { type: Boolean, default: false },
        /** Colour role. Unset: the page's text colour. */
        color: { type: String as PropType<Color>, default: undefined },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    setup(props) {
        const element = shallowRef<HTMLElement | null>(null);

        const root = useRoot(props, { name: NAME, tag: 'div' });

        useColorCheck(NAME, element, () => props.color);

        useNameCheck(NAME, element, root, { label: () => props.label, isWordless: true });

        return () => {
            const { tag, isLink, attrs } = root.value;
            // css-ui's disabled link has the ARIA state alone; the class is for the box.
            const classes = optionClasses(options, {
                ...props,
                disabled: props.disabled && !isLink
            });
            return h(
                tag,
                {
                    ...attrs,
                    ...varStyle(vars, props.vars),
                    ref: element,
                    class: uiClass(
                        parts.root,
                        props.glyph && parts.glyph,
                        classes,
                        roleClass(props.color)
                    ),
                    // The character of `glyph` would be read aloud.
                    ...(!isLink && { 'aria-hidden': 'true' })
                },
                [<span data-label={props.glyph || undefined} />]
            );
        };
    }
});

/** css-ui's mouse. A link with `href` or `to`, else a plain box. */
export const UiAnimationScrollDownMouse =
    UiAnimationScrollDownMouseRaw as unknown as PublicComponent<
        typeof UiAnimationScrollDownMouseRaw,
        AnchorHTMLAttributes
    >;

/** What `UiAnimationScrollDownMouse` takes beside the native attributes of its root. */
export type UiAnimationScrollDownMouseProps = OwnProps<typeof UiAnimationScrollDownMouseRaw>;
