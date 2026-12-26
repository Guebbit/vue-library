/**
 * @module
 * css-ui's rating: a row of stars, each a native radio with a name that is read and not shown.
 */
import { defineComponent, type HTMLAttributes, type PropType, useModel } from 'vue';
import { useMisuseCheck } from '../../composables/index';
import {
    type Color,
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicComponent,
    takesWordsOf,
    type Vars,
    warn
} from '../../internal/index';
import { useChoiceBar } from './choice-bar';
import { options, parts, vars } from './UiInputChoiceRating.options';

/** How many stars there are when nobody says it. */
const DEFAULT_MAX = 5;

/** The name of a star in English. */
const nameStar = (value: number): string => (value === 1 ? '1 star' : `${value} stars`);

/** The rating as declared: what the API tables read. */
export const UiInputChoiceRatingRaw = defineComponent({
    name: 'UiInputChoiceRating',
    props: {
        /** How many stars, a whole number; `null` or `0` for none. Unset: it keeps the value itself. */
        modelValue: { type: Number as PropType<number | null>, default: undefined },
        /**
         * The name for screen readers, not drawn. In a UiField leave it out: the name is the field's.
         */
        label: { type: String, default: undefined },
        /** How many stars there are, a whole number. */
        max: { type: Number, default: 5 },
        /**
         * The name of a star for screen readers. Unset is English: `1 star`, `3 stars`.
         *
         * @docDefault 1 star, 2 stars, …
         */
        itemLabel: { type: Function as PropType<(value: number) => string>, default: undefined },
        /** Name in the form data. Unset: a made one, so that the arrow keys work. */
        name: { type: String, default: undefined },
        /** Id of a form elsewhere on the page. Unset: the form around it. */
        form: { type: String, default: undefined },
        /** An answer is needed. Unset: what the Field says. */
        required: { type: Boolean as PropType<boolean | undefined>, default: undefined },
        /**
         * Size. Unset is `md`.
         *
         * @docDefault md
         */
        size: {
            type: String as PropType<OptionValue<typeof options, 'size'>>,
            default: undefined
        },
        /**
         * `error` also writes `aria-invalid="true"` on the group; `success` is only a look. Unset: css-ui reads the
         * control. Say in a text what is wrong.
         */
        status: {
            type: String as PropType<OptionValue<typeof options, 'status'>>,
            default: undefined
        },
        /** Answers to the pointer and to keyboard focus. Unset: no answer. */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /** Colour role: the theme's, or your own. Unset: the page's text colour. */
        color: { type: String as PropType<Color>, default: undefined },
        /** None can be used, and nothing is sent with a form. */
        disabled: { type: Boolean, default: false },
        /** The choice cannot be changed. It keeps its focus stop and is sent with a form. */
        readonly: { type: Boolean, default: false },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    emits: {
        /**
         * The chosen number of stars. A form's reset sends the first value again: `null` where
         * there was none, which the type leaves out so that `v-model` takes a plain `ref`.
         */
        'update:modelValue': (_value: number) => true
    },
    setup(props, { attrs }) {
        const model = useModel(props, 'modelValue');

        /** The stars that are drawn. */
        const count = (): number =>
            Number.isInteger(props.max) && props.max > 0 ? props.max : DEFAULT_MAX;

        const draw = useChoiceBar(props, attrs, {
            name: 'UiInputChoiceRating',
            parts: { root: parts.root, item: parts.star },
            classes: (status) => optionClasses(options, { ...props, status }),
            vars,
            model,
            options: () =>
                Array.from({ length: count() }, (_, index) => {
                    const value = index + 1;
                    return { value, label: (props.itemLabel ?? nameStar)(value) };
                })
        });

        useMisuseCheck(() => {
            const max = props.max as number | null;
            if (max !== null && max !== count())
                warn(
                    'UiInputChoiceRating',
                    `\`max\` is ${max}, so ${DEFAULT_MAX} stars are drawn. Give a whole number from 1.`
                );
            const held = model.value;
            if (typeof held !== 'number' || held === 0) return;
            if (!Number.isInteger(held) || held < 0 || held > count())
                warn(
                    'UiInputChoiceRating',
                    `no star is worth ${held}: round the value, from 0 to \`max\`.`
                );
        });

        return () => draw(({ label }) => [<span>{label}</span>]);
    }
});

/** css-ui's rating, with a whole number of stars. */
export const UiInputChoiceRating = UiInputChoiceRatingRaw as unknown as PublicComponent<
    typeof UiInputChoiceRatingRaw,
    HTMLAttributes
>;

/** What `UiInputChoiceRating` takes beside the native attributes of its root. */
export type UiInputChoiceRatingProps = OwnProps<typeof UiInputChoiceRatingRaw>;
