/**
 * @module
 * css-ui's panel with a sky of its own: slow light behind a few words, and the control that holds
 * it still.
 */
import {
    defineComponent,
    h,
    type HTMLAttributes,
    type PropType,
    shallowRef,
    type SlotsType,
    useModel,
    type VNode,
    type VNodeChild
} from 'vue';
import { boxRule, useChoiceControl, useColorCheck } from '../../composables/index';
import {
    inPlaces,
    type Color,
    hasContent,
    type HeadingLevel,
    headingTag,
    optionClasses,
    type OptionValue,
    orText,
    type OwnProps,
    type PublicComponent,
    roleClass,
    slotClass,
    takesWordsOf,
    uiClass,
    type Vars,
    varStyle
} from '../../internal/index';
import { options, parts, vars } from './UiPanelAurora.options';

/** The name of the control where the app gives none. */
const PAUSE_LABEL = 'Pause animation';

/** css-ui's class for a paragraph; nothing for any other element of the app. */
const textClass = ({ type }: VNode): string | undefined => (type === 'p' ? parts.text : undefined);

/** The panel as declared: what the API tables read. */
export const UiPanelAuroraRaw = defineComponent({
    name: 'UiPanelAurora',
    props: {
        /**
         * The scene. `horizon`: the light rises behind the edge of a world. `curtain`: upright rays
         * that slide past each other. Unset: `clouds`.
         *
         * @docDefault clouds
         */
        sky: { type: String as PropType<OptionValue<typeof options, 'sky'>>, default: undefined },
        /**
         * Where the text stands: in the middle and centred, or at the foot. Unset: at the start of
         * the line, half way up.
         */
        placement: {
            type: String as PropType<OptionValue<typeof options, 'placement'>>,
            default: undefined
        },
        /**
         * Round corners, for a panel inside a page. Unset: straight, for a panel from edge to edge.
         */
        shape: {
            type: String as PropType<OptionValue<typeof options, 'shape'>>,
            default: undefined
        },
        /**
         * Colour role of the light, and of the buttons inside. Unset: the role around the panel, else
         * a silver light in the text colour.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * Short line above the title, with a point of light. The slot `overline` wins. Unset: not
         * drawn.
         */
        overline: { type: String, default: undefined },
        /** The heading. The slot `title` wins. Unset: no heading. */
        title: { type: String, default: undefined },
        /** Level of the heading, 1 to 6. The size stays the same. */
        headingLevel: { type: Number as PropType<HeadingLevel>, default: 3 },
        /** One paragraph under the title. For more, use the default slot. Unset: none. */
        text: { type: String, default: undefined },
        /**
         * What moves the light. `hover`: the pointer or the keyboard focus on the panel. `active`:
         * while `active` is set. `always`: from the start, with a rest while the pointer or the focus
         * is on the text. These three draw the pause control. `once`: the light comes up one time and
         * stays. Unset: still.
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
         * The light is held where it is: `v-model:paused`. Without `v-model` it is the start value and
         * the panel keeps the state itself. It has no effect while there is no pause control.
         */
        paused: { type: Boolean, default: false },
        /**
         * Accessible name of the pause control, in the language of the page. It says what the tick
         * does, so it stays the same while held. An empty text counts as unset.
         */
        pauseLabel: { type: String, default: PAUSE_LABEL },
        /**
         * The light rests and the pause control is hidden. Links and buttons inside still work.
         */
        disabled: { type: Boolean, default: false },
        /** Tag of the panel. */
        as: { type: String as PropType<'section' | 'header' | 'div'>, default: 'section' },
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    emits: {
        /** The user held the light (`true`) or let it move again (`false`). */
        'update:paused': (_value: boolean) => true
    },
    slots: Object as SlotsType<{
        /** Content of the line above the title. Wins over the prop. */
        overline?: () => VNodeChild;
        /** Content of the heading, inside its tag. Wins over the prop. */
        title?: () => VNodeChild;
        /**
         * More text, after `text`. Each `<p>` at the top gets css-ui's paragraph class; anything else
         * is left as it is.
         */
        default?: () => VNodeChild;
        /** Buttons or links, in one row that wraps. */
        actions?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        const control = shallowRef<HTMLInputElement | null>(null);

        const paused = useModel(props, 'paused');

        useColorCheck('UiPanelAurora', element, () => props.color);

        const { isTicked, listeners } = useChoiceControl({
            model: paused,
            members: () => (control.value ? [{ input: control.value }] : []),
            rule: () => boxRule
        });

        /** css-ui's own checkbox: a loop that a user cannot stop is not offered. */
        const drawPause = (): VNodeChild => {
            const { animate } = props;
            if (!animate || animate === 'once') return undefined;
            return (
                <input
                    ref={control}
                    type="checkbox"
                    class={uiClass(parts.pause)}
                    aria-label={(props.pauseLabel as string | null)?.trim() || PAUSE_LABEL}
                    checked={isTicked()}
                    {...listeners()}
                />
            );
        };

        return () => {
            const overline = orText(slots.overline?.(), props.overline);
            const title = orText(slots.title?.(), props.title);
            const actions = slots.actions?.();
            return h(
                // `null` is unset, for every prop.
                (props.as as string | null) ?? 'section',
                {
                    ...varStyle(vars, props.vars),
                    ref: element,
                    class: uiClass(
                        parts.root,
                        optionClasses(options, props),
                        roleClass(props.color)
                    )
                },
                [
                    h(
                        'div',
                        { class: uiClass(parts.content) },
                        inPlaces([
                            hasContent(overline) && (
                                <p key="overline" class={uiClass(parts.overline)}>
                                    {overline}
                                </p>
                            ),
                            hasContent(title) &&
                                h(
                                    headingTag(props.headingLevel, 'UiPanelAurora'),
                                    { key: 'title', class: uiClass(parts.title) },
                                    [title]
                                ),
                            props.text && (
                                <p key="text" class={uiClass(parts.text)}>
                                    {props.text}
                                </p>
                            ),
                            slotClass(slots.default?.(), textClass),
                            hasContent(actions) && (
                                <div key="actions" class={uiClass(parts.actions)}>
                                    {actions}
                                </div>
                            )
                        ])
                    ),
                    drawPause()
                ]
            );
        };
    }
});

/** css-ui's panel with slow light behind the text. A loop always comes with its pause control. */
export const UiPanelAurora = UiPanelAuroraRaw as unknown as PublicComponent<
    typeof UiPanelAuroraRaw,
    HTMLAttributes
>;

/** What `UiPanelAurora` takes beside the native attributes of its root. */
export type UiPanelAuroraProps = OwnProps<typeof UiPanelAuroraRaw>;
