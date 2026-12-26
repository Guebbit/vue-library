/**
 * @module
 * css-ui's heading with a treatment: a drawing or a picture behind it, painted letters, a line, a
 * band, and parts that stand out. One real heading, whose name is the whole phrase.
 */
import {
    defineComponent,
    h,
    type HTMLAttributes,
    mergeProps,
    type PropType,
    provide,
    shallowRef,
    type SlotsType,
    type VNodeChild
} from 'vue';
import { useColorCheck, useMisuseCheck } from '../../composables/index';
import {
    type Color,
    hasContent,
    type HeadingLevel,
    headingTag,
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicComponent,
    roleClass,
    slotClass,
    takesWordsOf,
    uiClass,
    type Vars,
    varStyle,
    warn
} from '../../internal/index';
import { titleKey } from './title-context';
import { options, ownVars, parts, vars } from './UiTypographySpecialTitle.options';

/** An address as css reads it. What could end the quotes is escaped, so it stays one address. */
const cssUrl = (address: string): string =>
    `url('${address.replaceAll(/[\n\f\r'\\]/g, (sign) => `\\${sign.codePointAt(0)?.toString(16)} `)}')`;

/** Warns in the name of the title. */
const say = (message: string): void => {
    warn('UiTypographySpecialTitle', message);
};

/** The title as declared: what the API tables read. */
export const UiTypographySpecialTitleRaw = defineComponent({
    name: 'UiTypographySpecialTitle',
    props: {
        /**
         * The heading tag, `h1` to `h6`. It has no default: only the page knows its outline.
         */
        headingLevel: { type: Number as PropType<HeadingLevel>, required: true },
        /**
         * Address of a picture for the title. It is decoration, so it has no `alt`. Unset: no
         * picture.
         */
        src: { type: String, default: undefined },
        /**
         * Where the picture of `src` goes: `behind` the text, `overlay` under a dark veil with white
         * text, `clipped` seen through the letters only. Needs `src`. Unset: `behind`.
         *
         * @docDefault behind
         */
        picture: {
            type: String as PropType<OptionValue<typeof options, 'picture'>>,
            default: undefined
        },
        /**
         * How the letters are drawn. Over a drawing or a picture only `outlined` shows. Unset: plain
         * letters.
         */
        letters: {
            type: String as PropType<OptionValue<typeof options, 'letters'>>,
            default: undefined
        },
        /**
         * A line on each side of the text; with a drawing or a picture, one line behind both. Unset:
         * none.
         */
        line: { type: Boolean, default: false },
        /** A band behind the title, taller than the text. Unset: none. */
        band: { type: Boolean, default: false },
        /**
         * Colour role of the drawing, line, band, painted letters and coloured parts. Plain text keeps
         * the page's colour. Unset: the role around the title, else the page's text colour.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * When the title is engaged: its parts with `when` change and outlined letters fill. `hover`
         * answers to a focused link inside too. Unset: never.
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
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /**
         * The words and the parts. Spaces between pieces are dropped: keep words that belong together
         * in one `<span>`.
         */
        default?: () => VNodeChild;
        /**
         * One `<svg aria-hidden="true">` or `<img alt="">`, centred behind the text. It is `1em` wide
         * and tall until you give it a size in `em`.
         */
        drawing?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        useColorCheck('UiTypographySpecialTitle', element, () => props.color);

        provide(titleKey, {
            canEngage: () => Boolean(props.animate),
            paintsLetters: () =>
                props.letters === 'gradient' || Boolean(props.src && props.picture === 'clipped')
        });

        /** Whether the last render drew the slot `drawing`. */
        let hasDrawing = false;

        useMisuseCheck(() => {
            const { src, picture, letters, line, band } = props;
            const hasStage = hasDrawing || Boolean(src);

            if (picture && !src) say('`picture` does nothing without `src`.');
            if (hasDrawing && src) say('the picture covers the slot `drawing`: use one of them.');
            if (band && (line || hasStage || letters === 'gradient'))
                say(
                    '`band` does not go with `line`, `src`, the slot `drawing` or gradient letters.'
                );
            if (src && picture === 'clipped' && (letters || line))
                say(
                    '`picture="clipped"` paints the letters itself: leave out `letters` and `line`.'
                );
            else if (hasStage && letters && letters !== 'outlined')
                say('over a drawing or a picture only `letters="outlined"` shows.');
        });

        return () => {
            const drawing = slots.drawing?.();
            hasDrawing = hasContent(drawing);
            const { src } = props;
            const picture = src ? (props.picture ?? 'behind') : undefined;

            return h(
                headingTag(props.headingLevel, 'UiTypographySpecialTitle'),
                {
                    ...mergeProps(
                        varStyle(vars, props.vars),
                        varStyle(ownVars, { image: src ? cssUrl(src) : undefined })
                    ),
                    ref: element,
                    class: uiClass(
                        parts.root,
                        hasDrawing && parts.withDrawing,
                        optionClasses(options, { ...props, picture }),
                        roleClass(props.color)
                    )
                },
                // No wrapper and no space of ours: css-ui lays out the direct children in a row.
                [slots.default?.(), hasDrawing ? slotClass(drawing, parts.drawing) : undefined]
            );
        };
    }
});

/** css-ui's heading with a treatment. */
export const UiTypographySpecialTitle = UiTypographySpecialTitleRaw as unknown as PublicComponent<
    typeof UiTypographySpecialTitleRaw,
    HTMLAttributes
>;

/** What `UiTypographySpecialTitle` takes beside the native attributes of its root. */
export type UiTypographySpecialTitleProps = OwnProps<typeof UiTypographySpecialTitleRaw>;
