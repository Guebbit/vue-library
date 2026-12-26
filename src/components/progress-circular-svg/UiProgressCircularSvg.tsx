/**
 * @module
 * css-ui's progress ring drawn as an svg, with room for a picture and a word in its middle.
 */
import {
    defineComponent,
    type HTMLAttributes,
    mergeProps,
    type PropType,
    shallowRef,
    type SlotsType,
    type VNodeChild
} from 'vue';
import { useColorCheck, useLabelCheck } from '../../composables/index';
import {
    type Color,
    hasContent,
    type ImageSource,
    type Named,
    type NameRules,
    optionClasses,
    type OptionValue,
    orText,
    type OwnProps,
    progressState,
    type PublicComponent,
    roleClass,
    takesWordsOf,
    uiClass,
    UNNAMED_PROGRESS,
    type Vars,
    varStyle
} from '../../internal/index';
import { options, ownVars, parts, vars } from './UiProgressCircularSvg.options';

/** css-ui's circle, 100 long, so that a part of it is a percentage. Drawn as track and as line. */
const CIRCLE = 'M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831';

/** The component as declared: what the API tables read. */
export const UiProgressCircularSvgRaw = defineComponent({
    name: 'UiProgressCircularSvg',
    props: {
        /**
         * How much is done, from 0 to 100. Drawn, written in the middle and read by screen readers
         * as the same whole number; 100 only when it is really reached. For a progress nobody knows
         * use `UiProgressCircularCss`.
         *
         * @docGroup content
         */
        value: { type: Number, required: true },
        /**
         * The accessible name, what is measured: `Upload`. Neither the drawn number nor the caption
         * is read. Leave it out only where `aria-labelledby` gives the name.
         */
        label: { type: String, default: undefined },
        /**
         * One short word under the number; leave it out in a ring under `7rem`. The slot `caption`
         * wins. Unset: only the number.
         */
        caption: { type: String, default: undefined },
        /**
         * Picture behind the number. Give it `alt: ''`: nothing inside the ring is read. The slot
         * `media` wins. Unset: no picture.
         */
        image: { type: Object as PropType<ImageSource>, default: undefined },
        /**
         * When the active colours show: `hover` on hover and keyboard focus, `active` while `active`
         * is set, `always`. Seen only if the role has active colours, or `vars` sets them. Unset:
         * the normal colours.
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
         * Faded, in its normal colours. Only a look: add `aria-disabled="true"` to say it too.
         */
        disabled: { type: Boolean, default: false },
        /**
         * Colour role of the filled line. Unset: the role of an element around it, else the page's
         * text colour.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /**
         * The word under the number, in place of `caption`. Text only: css-ui takes every `<img>` in
         * it for the picture, and puts each `<span>` on a line of its own.
         */
        caption?: () => VNodeChild;
        /**
         * One `<img>`, or a component that draws one, in place of `image`. A `<picture>` needs
         * `style="display: contents"`.
         */
        media?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLDivElement | null>(null);

        useColorCheck('UiProgressCircularSvg', element, () => props.color);

        useLabelCheck('UiProgressCircularSvg', element, UNNAMED_PROGRESS);

        /** The picture behind the number. */
        const drawPicture = (): VNodeChild => {
            const media = slots.media?.();
            if (hasContent(media)) return media;
            return props.image && <img {...props.image} alt={props.image.alt} />;
        };

        return () => {
            const { value, attrs } = progressState(
                'UiProgressCircularSvg',
                props.value,
                props.label
            );
            const caption = orText(slots.caption?.(), props.caption);
            return (
                <div
                    {...attrs}
                    {...mergeProps(varStyle(vars, props.vars), varStyle(ownVars, { value }))}
                    ref={element}
                    class={uiClass(
                        parts.root,
                        optionClasses(options, props),
                        roleClass(props.color)
                    )}
                >
                    <div class={uiClass(parts.header)}>
                        {drawPicture()}
                        {hasContent(caption) && <div>{caption}</div>}
                    </div>
                    <svg class={uiClass(parts.body)} viewBox="0 0 36 36">
                        <path d={CIRCLE} />
                        <path d={CIRCLE} />
                    </svg>
                </div>
            );
        };
    }
});

/** css-ui's progress ring with a picture and a caption. */
export const UiProgressCircularSvg = UiProgressCircularSvgRaw as unknown as PublicComponent<
    typeof UiProgressCircularSvgRaw,
    HTMLAttributes,
    NameRules
>;

/** What `UiProgressCircularSvg` takes beside the native attributes of its root. */
export type UiProgressCircularSvgProps = Named<OwnProps<typeof UiProgressCircularSvgRaw>>;
