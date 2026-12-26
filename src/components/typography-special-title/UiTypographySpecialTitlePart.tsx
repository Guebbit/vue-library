/**
 * @module
 * One piece of a `UiTypographySpecialTitle` that stands out, appears or disappears.
 */
import {
    defineComponent,
    h,
    type HTMLAttributes,
    inject,
    type PropType,
    type SlotsType,
    type VNodeChild
} from 'vue';
import { useMisuseCheck } from '../../composables/index';
import {
    classProp,
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicComponent,
    warn
} from '../../internal/index';
import { titleKey } from './title-context';
import { options } from './UiTypographySpecialTitlePart.options';

/** Warns in the name of the part. */
const say = (message: string): void => {
    warn('UiTypographySpecialTitlePart', message);
};

/** The part as declared: what the API tables read. */
export const UiTypographySpecialTitlePartRaw = defineComponent({
    name: 'UiTypographySpecialTitlePart',
    props: {
        /** Twice the size, never broken into lines. Unset: the title's size. */
        enlarge: { type: Boolean, default: false },
        /** Text in the role's colour. Unset: the title's colour. */
        colored: { type: Boolean, default: false },
        /**
         * On a fill of the role's colour, with the role's text colour. It wins over `colored`. Unset:
         * no fill.
         */
        highlight: { type: Boolean, default: false },
        /**
         * Shown, or hidden, only while the title is engaged. One short word: it never breaks into
         * lines. Unset: always shown.
         */
        when: {
            type: String as PropType<OptionValue<typeof options, 'when'>>,
            default: undefined
        },
        /** The tag. Unset: `span`. */
        as: { type: String as PropType<'span' | 'b' | 'strong' | 'em'>, default: 'span' }
    },
    slots: Object as SlotsType<{
        /** The text of the part. */
        default?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const title = inject(titleKey, undefined);

        useMisuseCheck(() => {
            if (!title) {
                say(
                    'it belongs inside `UiTypographySpecialTitle`: css-ui draws nothing for it elsewhere.'
                );
                return;
            }
            if (props.when === 'appear' && !title.canEngage())
                say('`when="appear"` is never seen: give the title `animate`.');
            if (props.highlight && title.paintsLetters())
                say('a highlighted text cannot be read in gradient or picture letters.');
        });

        return () =>
            h(
                (props.as as typeof props.as | null) ?? 'span',
                classProp(optionClasses(options, props)),
                [slots.default?.()]
            );
    }
});

/** One piece of a special title. */
export const UiTypographySpecialTitlePart =
    UiTypographySpecialTitlePartRaw as unknown as PublicComponent<
        typeof UiTypographySpecialTitlePartRaw,
        HTMLAttributes
    >;

/** What `UiTypographySpecialTitlePart` takes beside the native attributes of its root. */
export type UiTypographySpecialTitlePartProps = OwnProps<typeof UiTypographySpecialTitlePartRaw>;
