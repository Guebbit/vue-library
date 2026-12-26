/**
 * @module
 * One step of a `UiPanelTimelineTree`: its disc on the pillar, its item, and its date.
 */
import {
    computed,
    defineComponent,
    h,
    inject,
    type LiHTMLAttributes,
    type PropType,
    type SlotsType,
    type VNodeChild
} from 'vue';
import { useMisuseCheck, useRoot } from '../../composables/index';
import {
    inPlaces,
    type DateInput,
    type DateParts,
    dateParts,
    type DateSettings,
    drawDatePicture,
    hasContent,
    type MonthParts,
    monthParts,
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicComponent,
    slotClass,
    takesWordsOf,
    uiClass,
    warn
} from '../../internal/index';
import { panelTimelineTreeKey } from './panel-timeline-tree-context';
import { options, parts } from './UiPanelTimelineTreeSlot.options';

/** The component's Vue name. */
const NAME = 'UiPanelTimelineTreeSlot';

/** The pieces of a date, or of a month alone, which has no day and no time. */
type SlotDateParts = MonthParts & Partial<Omit<DateParts, keyof MonthParts>>;

/** Reads `YYYY-MM` as a month, and all else as a date. */
const readDate = (date: DateInput, settings: DateSettings): SlotDateParts | undefined =>
    typeof date === 'string' && /^\d{4}-\d{2}$/.test(date)
        ? monthParts(date, settings, NAME)
        : dateParts(date, settings, NAME);

/** The date as it is drawn: this order in every language. */
const dateText = ({ day, monthShort, year, hour, minute }: SlotDateParts): string =>
    [day, monthShort, year].filter(Boolean).join(' ') +
    (hour === undefined ? '' : `, ${hour}:${minute}`);

/** The step as declared: what the API tables read. */
export const UiPanelTimelineTreeSlotRaw = defineComponent({
    name: NAME,
    props: {
        /**
         * Date of the step: a day, a moment, or a month alone, `'2026-12'`. Drawn as `12 Apr 2016`,
         * with the time if there is one; a screen reader gets the whole date in words. One that
         * cannot be read is not drawn, and warns. Unset or `null`: no date.
         */
        date: { type: [Date, String, Number] as PropType<DateInput | null>, default: undefined },
        /**
         * What a screen reader hears in place of the date. Needed when the slot `date` says more than
         * the date, or those words are never heard. Unset: the whole date in words.
         *
         * @docDefault the whole date
         */
        dateLabel: { type: String, default: undefined },
        /**
         * Where the date stands: before or after the item. Unset: after it.
         *
         * @docDefault end
         */
        datePlacement: { type: String as PropType<'start' | 'end'>, default: undefined },
        /**
         * The step the user is at: writes `aria-current="step"`, and `animate="active"` answers to
         * it. The `animate` is that of the timeline. Unset: not marked.
         */
        current: { type: Boolean, default: undefined },
        /**
         * Selected: writes the class `active`, which `animate="active"` answers to. Only a look. The
         * `animate` is that of the timeline. For the step the user is at take `current`.
         */
        active: { type: Boolean, default: false },
        /**
         * `always`: this step is engaged, whatever the timeline does. Unset: it follows the timeline.
         */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /**
         * Language of this date. Unset: the timeline's.
         *
         * @docDefault the timeline's
         */
        locale: { type: String, default: undefined },
        /**
         * Time zone of this date. Unset: the timeline's.
         *
         * @docDefault the timeline's
         */
        timeZone: { type: String, default: undefined }
    },
    slots: Object as SlotsType<{
        /** The content of the step, inside css-ui's item box. */
        default?: () => VNodeChild;
        /**
         * One element or component that is the item itself, such as a `UiCard`; no box around it. Wins
         * over the default slot. A bare text gets no style here: use the default slot.
         */
        item?: () => VNodeChild;
        /** A letter, a number or an svg in the disc on the pillar. Not drawn in a small timeline. */
        icon?: () => VNodeChild;
        /**
         * What is drawn in the date, in place of our text. Needs `date`. A month alone has no day, no
         * weekday and no time. If it says more than the date, set `dateLabel`.
         */
        date?: (parts: MonthParts & Partial<Omit<DateParts, keyof MonthParts>>) => VNodeChild;
    }>,
    setup(props, { slots }) {
        const timeline = inject(panelTimelineTreeKey, undefined);

        const root = useRoot(props, { name: NAME, tag: 'li', currentToken: 'step' });

        const isSmall = (): boolean => timeline?.size === 'sm';

        const hasDate = (): boolean => (props.date ?? undefined) !== undefined;

        /** The pieces of the date; `undefined`, with a warning, where it cannot be read. */
        const date = computed(() =>
            hasDate()
                ? readDate(props.date!, {
                      // `null` is unset, for every prop.
                      locale: props.locale ?? timeline?.locale ?? undefined,
                      timeZone: props.timeZone ?? timeline?.timeZone ?? undefined
                  })
                : undefined
        );

        /** Whether the last render had an icon it could not draw. */
        let hasLostIcon = false;

        useMisuseCheck(() => {
            if (!timeline) warn(NAME, 'must stand in a `UiPanelTimelineTree`.');
            if (hasLostIcon)
                warn(NAME, 'the slot `icon` is not drawn with `size="sm"`: a dot has no room.');
            if (!hasDate() && (slots.date || props.dateLabel?.trim()))
                warn(NAME, 'the slot `date` and `dateLabel` never show without `date`.');
        });

        /** The disc on the pillar. In a small timeline it is an empty dot, on every step. */
        const drawIcon = (): VNodeChild => {
            const icon = slots.icon?.();
            const hasIcon = hasContent(icon);
            hasLostIcon = isSmall() && hasIcon;
            if (isSmall()) return <div key="dot" class={uiClass(parts.icon)} aria-hidden="true" />;
            return (
                hasIcon && (
                    <div key="icon" class={uiClass(parts.icon)}>
                        {icon}
                    </div>
                )
            );
        };

        /** The app's own element as the item, or css-ui's box around the content. */
        const drawItem = (): VNodeChild => {
            const item = slots.item?.();
            if (hasContent(item)) return slotClass(item, parts.item);
            const content = slots.default?.();
            return (
                hasContent(content) && (
                    <div key="item" class={uiClass(parts.item)}>
                        {content}
                    </div>
                )
            );
        };

        const drawDate = (): VNodeChild => {
            const read = date.value;
            if (!read) return undefined;
            const own = slots.date?.(read);
            return drawDatePicture(read, {
                className: parts.date,
                label: props.dateLabel,
                content: hasContent(own) ? own : dateText(read)
            });
        };

        return () => {
            const isDateFirst = props.datePlacement === 'start';
            const when = drawDate();
            return h(
                'li',
                { ...root.value.attrs, class: uiClass(parts.root, optionClasses(options, props)) },
                inPlaces([drawIcon(), isDateFirst && when, drawItem(), !isDateFirst && when])
            );
        };
    }
});

/** One step of css-ui's timeline. */
export const UiPanelTimelineTreeSlot = UiPanelTimelineTreeSlotRaw as unknown as PublicComponent<
    typeof UiPanelTimelineTreeSlotRaw,
    LiHTMLAttributes
>;

/** What `UiPanelTimelineTreeSlot` takes beside the native attributes of its root. */
export type UiPanelTimelineTreeSlotProps = OwnProps<typeof UiPanelTimelineTreeSlotRaw>;
