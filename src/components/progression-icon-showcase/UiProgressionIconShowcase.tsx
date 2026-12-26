/**
 * @module
 * css-ui's turning ring around three icons, pictures or letters that pop in one after the other, for
 * a wait.
 */
import {
    defineComponent,
    type HTMLAttributes,
    type PropType,
    shallowRef,
    type SlotsType,
    type VNodeChild
} from 'vue';
import { useColorCheck, useMisuseCheck } from '../../composables/index';
import {
    type Color,
    hasContent,
    type ImageSource,
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicComponent,
    roleClass,
    takesWordsOf,
    uiClass,
    type Vars,
    varStyle,
    warn
} from '../../internal/index';
import { loaderAria } from '../../internal/loader-aria';
import { options, parts, vars } from './UiProgressionIconShowcase.options';

/** One of the three: a text of one or two characters, or a picture. */
export type ShowcaseItem = string | ImageSource;

/** css-ui times exactly three. */
export type ShowcaseItems = readonly [ShowcaseItem, ShowcaseItem, ShowcaseItem];

/** The drawing without a slot. */
const drawItem = (item: ShowcaseItem): VNodeChild =>
    typeof item === 'string' ? <div>{item}</div> : <img {...item} alt={item.alt} />;

/** The component as declared: what the API tables read. */
export const UiProgressionIconShowcaseRaw = defineComponent({
    name: 'UiProgressionIconShowcase',
    props: {
        /**
         * Exactly three, shown one after the other. A text of one or two characters, a longer one
         * is cut at the ring; or a picture, cropped to a circle. For `<svg>` icons give three names
         * and draw them in the slot `item`. A list made in script needs `as const`.
         *
         * @docType readonly [ShowcaseItem, ShowcaseItem, ShowcaseItem]
         */
        items: {
            type: Array as PropType<readonly ShowcaseItem[]> as PropType<ShowcaseItems>,
            required: true
        },
        /**
         * What is loading, for screen readers: the drawing becomes a progress indicator with this
         * name, and its items are not read. Unset or blank: hidden from them, right when a visible
         * text beside it says the same.
         */
        label: { type: String, default: undefined },
        /**
         * Unset: turns without end, in the resting colour. The words turn it in the role's active
         * colour. `hover`: only under the pointer, never on a touch screen. `active`: only while
         * `active` is set. `always`: without end. `once`: one loop, then the first item stays.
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
        /** Faded and still around the first item, whatever `animate` says. Unset: normal. */
        disabled: { type: Boolean, default: false },
        /**
         * Colour role of the ring and its notch; the items keep the page's text colour. Unset: the
         * role of an element around it, else the page's text colour.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /**
         * Draws an entry in place of the text or picture, called once for each: one element, such as
         * an `<svg>`. An entry it draws nothing for keeps its text or picture.
         */
        item?: (scope: { item: ShowcaseItem; index: number }) => VNodeChild;
    }>,
    setup(props, { attrs, slots }) {
        const element = shallowRef<HTMLDivElement | null>(null);

        useColorCheck('UiProgressionIconShowcase', element, () => props.color);

        // css-ui counts the children, so a fourth or a missing one breaks the loop.
        useMisuseCheck(() => {
            if (!element.value || element.value.children.length === 3) return;
            warn(
                'UiProgressionIconShowcase',
                'needs exactly three items: give three entries in `items`, and draw one element for each in the slot `item`.'
            );
        });

        return () => {
            // Data that is not there yet, the list or one of its entries, draws nothing.
            const items =
                (props.items as readonly (ShowcaseItem | false | null | undefined)[] | null) ?? [];
            return (
                <div
                    {...loaderAria(props.label, attrs)}
                    {...varStyle(vars, props.vars)}
                    ref={element}
                    class={uiClass(
                        parts.root,
                        optionClasses(options, props),
                        roleClass(props.color)
                    )}
                >
                    {items.map((item, index) => {
                        if (item === null || item === undefined || item === false) return undefined;
                        const drawn = slots.item?.({ item, index });
                        return hasContent(drawn) ? drawn : drawItem(item);
                    })}
                </div>
            );
        };
    }
});

/** css-ui's ring around three items. */
export const UiProgressionIconShowcase = UiProgressionIconShowcaseRaw as unknown as PublicComponent<
    typeof UiProgressionIconShowcaseRaw,
    HTMLAttributes
>;

/** What `UiProgressionIconShowcase` takes beside the native attributes of its root. */
export type UiProgressionIconShowcaseProps = OwnProps<typeof UiProgressionIconShowcaseRaw>;
