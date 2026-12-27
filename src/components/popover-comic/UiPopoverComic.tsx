/**
 * @module
 * css-ui's popover drawn as a comic balloon that speaks, thinks or shouts. It opens, closes and
 * stands as `UiPopover` does; tail, dots and shadow are css-ui's and add no element.
 */
import {
    defineComponent,
    type HTMLAttributes,
    type PropType,
    shallowRef,
    type SlotsType,
    type VNodeChild
} from 'vue';
import {
    type PopoverAttributes,
    type PopoverRule,
    useColorCheck,
    usePopoverOpen,
    usePopoverParts
} from '../../composables/index';
import {
    type Color,
    type HeadingLevel,
    optionClasses,
    type OptionValue,
    type Identified,
    type OwnProps,
    type PublicComponent,
    roleClass,
    uiClass,
    type Vars,
    varStyle
} from '../../internal/index';
import { options, parts, vars } from './UiPopoverComic.options';

/** The balloon as declared: what the API tables read. */
export const UiPopoverComicRaw = defineComponent({
    name: 'UiPopoverComic',
    props: {
        /** The id its button names: `popovertarget="…"`. Needed, except with `inPage`. */
        id: { type: String, default: undefined },
        /**
         * Whether it is open, for `v-model:open`. Unset: closed at first, then it keeps its own
         * state.
         *
         * @docDefault closed
         */
        open: { type: Boolean, default: undefined },
        /**
         * No popover but a note: always there, in its place in the page. Then `placement` only
         * gives it a tail.
         */
        inPage: { type: Boolean, default: false },
        /** A short heading. The slot `title` wins. Unset: none. */
        title: { type: String, default: undefined },
        /** Level of the heading, 1 to 6. */
        headingLevel: { type: Number as PropType<HeadingLevel>, default: 3 },
        /**
         * Attributes, `class` and `style` for the element of the text, such as `tabindex` for a
         * long one. With them even a few words have that element. Unset: none.
         */
        contentAttrs: { type: Object as PropType<HTMLAttributes>, default: undefined },
        /**
         * Where it stands: under its button, over it (`top`), or beside it, where the text starts
         * or ends. It turns over where there is no room. Unset: `bottom`. With `inPage`, `top`,
         * `start` and `end` give the tail toward what lies on the other side; unset gives none.
         *
         * @docDefault bottom
         */
        placement: {
            type: String as PropType<OptionValue<typeof options, 'placement'>>,
            default: undefined
        },
        /**
         * Along its button: the two start, or end, on one line. Unset: in the middle.
         *
         * @docDefault center
         */
        align: {
            type: String as PropType<OptionValue<typeof options, 'align'>>,
            default: undefined
        },
        /**
         * `thought` is a cloud with bubbles for a tail, `shout` a burst with spikes and a large
         * title. Both are made for a few lines. Unset: `speech`, a round balloon.
         *
         * @docDefault speech
         */
        voice: {
            type: String as PropType<OptionValue<typeof options, 'voice'>>,
            default: undefined
        },
        /**
         * Paper in the page's colour with the outline in the role, or in a pale tint of it. Unset:
         * filled with the role, or with the page's surface. Not for a `tooltip`.
         *
         * @docDefault filled
         */
        variant: {
            type: String as PropType<OptionValue<typeof options, 'variant'>>,
            default: undefined
        },
        /**
         * A small balloon for a few words, in the page's colours reversed or in the role. Add
         * `interestfor` to its button to open it for the pointer and the focus too.
         */
        tooltip: { type: Boolean, default: false },
        /**
         * Colour role. The shadow and the strip behind the title take its active colour. Unset takes
         * the colours of the page.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * css-ui's variables of this component, without their prefix. Unset: css-ui's values. They
         * are written on the balloon itself.
         */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    emits: {
        /**
         * It was opened or closed by the user, by its button or by another popover. Not sent for a
         * change of your own.
         */
        'update:open': (_open: boolean) => true
    },
    slots: Object as SlotsType<{
        /** The heading, in place of the prop `title`. */
        title?: () => VNodeChild;
        /** The text. It scrolls when the box is as tall as it may be. */
        default?: () => VNodeChild;
        /** The buttons, at the end of the last row. */
        actions?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const root = shallowRef<HTMLElement | null>(null);

        const { listeners, kind } = usePopoverOpen('UiPopoverComic', props, root);

        const drawParts = usePopoverParts('UiPopoverComic', props, slots, {
            parts,
            textIsBare: () => props.tooltip
        });

        useColorCheck('UiPopoverComic', root, () => props.color);

        return () => (
            <div
                {...(!props.inPage && { popover: kind.value, ...listeners })}
                {...varStyle(vars, props.vars)}
                ref={root}
                id={props.id}
                class={uiClass(parts.root, optionClasses(options, props), roleClass(props.color))}
            >
                {drawParts()}
            </div>
        );
    }
});

/** css-ui's comic balloon. The button that opens it is yours, and names its `id`. */
export const UiPopoverComic = UiPopoverComicRaw as unknown as PublicComponent<
    typeof UiPopoverComicRaw,
    PopoverAttributes,
    PopoverRule
>;

/** What `UiPopoverComic` takes beside the native attributes of a `<div>`. */
export type UiPopoverComicProps = Identified<OwnProps<typeof UiPopoverComicRaw>>;
