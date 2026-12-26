/**
 * @module
 * css-ui's line under, over, through or behind a text, drawn on a tag or on another component.
 */
import {
    defineComponent,
    h,
    mergeProps,
    type PropType,
    type SlotsType,
    type VNodeChild
} from 'vue';
import { useEffectHost } from '../../composables/index';
import {
    type Color,
    type HostRuntime,
    type HostTarget,
    optionClasses,
    type OptionValue,
    type OwnProps,
    roleClass,
    takesWordsOf,
    type To,
    uiClass,
    type Vars,
    varStyle,
    type WrapperComponent
} from '../../internal/index';
import { options, parts, vars } from './UiHighlightLine.options';

/** The line as declared: what the API tables read. */
export const UiHighlightLineRaw = defineComponent({
    name: 'UiHighlightLine',
    props: {
        /**
         * The tag or component that gets the effect. Unset: a `span`, or an `a` with `href` or `to`.
         *
         * @docType tag name | component
         */
        as: { type: [String, Object, Function] as PropType<HostRuntime>, default: 'span' },
        /**
         * Where the line is drawn. `full` is a bar behind the text, `marker` a soft band that follows
         * it from row to row.
         */
        position: {
            type: String as PropType<OptionValue<typeof options, 'position'>>,
            required: true
        },
        /**
         * Where the line grows from. Unset: its centre. No effect with `marker`, which always grows
         * from its start.
         *
         * @docDefault center
         */
        from: { type: String as PropType<OptionValue<typeof options, 'from'>>, default: undefined },
        /**
         * When the line shows; `hover` also answers to keyboard focus, `active` needs `active`.
         * Unset: it never shows.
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
         * No reaction. A button gets the native attribute, a link loses its address, any other tag
         * gets a class.
         */
        disabled: { type: Boolean, default: false },
        /** Colour role. Unset: the role around it, or the page's text colour. */
        color: { type: String as PropType<Color>, default: undefined },
        /** Address: the element becomes a link. For `target` or `rel` write `as="a"` too. */
        href: { type: String, default: undefined },
        /**
         * Router address: makes it a link. Wins over `href`.
         *
         * @docType string | RouteLocationRaw
         */
        to: { type: [String, Object] as PropType<To> },
        /**
         * The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset:
         * not marked.
         */
        current: { type: Boolean, default: undefined },
        /**
         * css-ui's variables of this component, without their prefix. Unset: css-ui's values. The
         * element's own go in `style`.
         */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /** The content. A component in `as` keeps all its own slots. */
        default?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const host = useEffectHost(props, {
            name: 'UiHighlightLine',
            tag: 'span',
            animate: () => props.animate
        });

        return () => {
            const { tag, attrs, words } = host.value;
            const { position, from } = props;
            return h(
                tag,
                mergeProps(attrs, varStyle(vars, props.vars), {
                    class: uiClass(
                        parts.root,
                        optionClasses(options, { position, from, ...words }),
                        roleClass(words.color)
                    )
                }),
                slots
            );
        };
    }
});

/** css-ui's line on a text, a link, or one of our components. */
export const UiHighlightLine = UiHighlightLineRaw as unknown as WrapperComponent<
    OwnProps<typeof UiHighlightLineRaw>,
    'span'
>;

/** What `UiHighlightLine` takes beside what its host takes. */
export type UiHighlightLineProps = Omit<OwnProps<typeof UiHighlightLineRaw>, 'as'> & {
    as?: HostTarget;
};
