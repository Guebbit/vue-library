/**
 * @module
 * The choice components as an app uses them, for a real browser: in rows whose names count their
 * places, and in a field with a label.
 */
import { createApp, defineComponent, h, nextTick, ref, shallowRef, type VNode } from 'vue';
import { UiField } from '../../../src/components/field/index';
import {
    UiInputChoiceRadio,
    UiInputChoiceRadioGroup,
    UiInputChoiceRating,
    UiInputChoiceSegmented
} from '../../../src/components/input-choice/index';
import {
    UiInputSelect,
    UiInputSelectChips,
    UiInputSelectList,
    UiInputSelectTags
} from '../../../src/components/input-select/index';
import { UiInputUploadZone } from '../../../src/components/input-upload/index';
import { UiPanelStrips } from '../../../src/components/panel-strips/index';

/** One row of an app's list. */
interface Row {
    id: number;
    value: number;
}

const OPTIONS = [1, 2, 3].map((value) => ({ value, label: `Size ${value}` }));

const ITEMS = [1, 2, 3].map((value) => ({ value, title: `Size ${value}` }));

/** What each kind draws in a row: its name, the value, and where a new value goes. */
type DrawRow = (name: string, held: number, take: (value: number) => void) => VNode[];

/** The groups with radios in them. */
const KINDS = {
    radio: (name, held, take) =>
        OPTIONS.map(({ value, label }) => (
            <UiInputChoiceRadio
                name={name}
                value={value}
                label={label}
                modelValue={held}
                onUpdate:modelValue={take}
            />
        )),
    group: (name, held, take) => [
        <UiInputChoiceRadioGroup
            name={name}
            label="Size"
            options={OPTIONS}
            modelValue={held}
            onUpdate:modelValue={take}
        />
    ],
    segmented: (name, held, take) => [
        <UiInputChoiceSegmented
            name={name}
            label="Size"
            options={OPTIONS}
            modelValue={held}
            onUpdate:modelValue={take}
        />
    ],
    rating: (name, held, take) => [
        <UiInputChoiceRating
            name={name}
            label="Size"
            max={3}
            modelValue={held}
            onUpdate:modelValue={take}
        />
    ],
    chips: (name, held, take) => [
        <UiInputSelectChips
            name={name}
            label="Size"
            multiple={false}
            options={OPTIONS}
            modelValue={held}
            onUpdate:modelValue={take}
        />
    ],
    list: (name, held, take) => [
        <UiInputSelectList
            name={name}
            label="Size"
            options={OPTIONS}
            modelValue={held}
            onUpdate:modelValue={take}
        />
    ],
    strips: (name, held, take) => [
        <UiPanelStrips
            mode="choice"
            name={name}
            label="Size"
            items={ITEMS}
            modelValue={held}
            onUpdate:modelValue={take}
        />
    ]
} satisfies Record<string, DrawRow>;

/** A kind of group. */
export type RowKind = keyof typeof KINDS;

/** The kinds, in the order above. */
export const ROW_KINDS = Object.keys(KINDS) as RowKind[];

/** What an app does with its rows. */
export const ROW_CHANGES = {
    'the first goes': (rows: readonly Row[]) => rows.slice(1),
    'two swap': ([one, two, ...others]: readonly Row[]) => [two, one, ...others],
    'all turn round': (rows: readonly Row[]) => rows.toReversed(),
    'one comes in front': (rows: readonly Row[]) => [{ id: 9, value: 2 }, ...rows]
} satisfies Record<string, (rows: readonly Row[]) => Row[]>;

/** A change of the rows. */
export type RowChange = keyof typeof ROW_CHANGES;

/** The element the tests draw in. */
const stage = (): HTMLElement =>
    document.querySelector<HTMLElement>('[data-testid="fixture-root"]')!;

/** What stands in the form after a change, and what the app holds. */
export interface RowResult {
    sent: string;
    held: string;
}

/**
 * Draws three rows of a form, named by their places, changes them, and compares.
 *
 * @param kind - which component stands in each row
 * @param change - what the app does with them
 */
export const changeRows = async (kind: RowKind, change: RowChange): Promise<RowResult> => {
    const rows = shallowRef<Row[]>([
        { id: 1, value: 1 },
        { id: 2, value: 2 },
        { id: 3, value: 3 }
    ]);
    const take = (id: number) => (value: number) => {
        rows.value = rows.value.map((row) => (row.id === id ? { id, value } : row));
    };
    const draw: DrawRow = KINDS[kind];
    const app = createApp(() =>
        h('form', [
            rows.value.map(({ id, value }, index) =>
                h('div', { key: id }, draw(`rows[${index}]`, value, take(id)))
            )
        ])
    );
    app.mount(stage());
    // The ticks found at mount are taken over first.
    await new Promise((resolve) => {
        setTimeout(resolve, 20);
    });
    rows.value = ROW_CHANGES[change](rows.value);
    await nextTick();
    await nextTick();
    const form = document.querySelector<HTMLFormElement>('[data-testid="fixture-root"] form')!;
    const result = {
        sent: rows.value
            .map((_, index) => {
                const entry = new FormData(form).get(`rows[${index}]`);
                return typeof entry === 'string' ? entry : 'nothing';
            })
            .join(' '),
        held: rows.value.map(({ value }) => value).join(' ')
    };
    app.unmount();
    return result;
};

/** Fields around each kind of control, one of them with nothing chosen and its first option off. */
const Labels = defineComponent({
    setup() {
        const held = ref(2);
        const several = ref<number[]>([]);
        const guests = ref<string[]>([]);
        return () => (
            <div>
                <UiField label="Select">
                    <UiInputSelect options={OPTIONS} v-model={held.value} />
                </UiField>
                <UiField label="Tags">
                    <UiInputSelectTags v-model={guests.value} />
                </UiField>
                <UiField label="List">
                    <UiInputSelectList options={OPTIONS} v-model={held.value} />
                </UiField>
                <UiField label="Lying list">
                    <UiInputSelectList options={OPTIONS} popover v-model={held.value} />
                </UiField>
                <UiField label="Chips">
                    <UiInputSelectChips
                        options={OPTIONS.map((option) => ({
                            ...option,
                            disabled: option.value === 1
                        }))}
                        v-model={several.value}
                    />
                </UiField>
                <UiField label="Group">
                    <UiInputChoiceRadioGroup options={OPTIONS} v-model={held.value} />
                </UiField>
                <UiField label="Segmented">
                    <UiInputChoiceSegmented options={OPTIONS} v-model={held.value} />
                </UiField>
                <UiField label="Rating">
                    <UiInputChoiceRating label="Rating" max={3} v-model={held.value} />
                </UiField>
                <UiField label="Zone">
                    <UiInputUploadZone />
                </UiField>
                <UiField label="Off">
                    <UiInputSelectList options={OPTIONS} disabled v-model={held.value} />
                </UiField>
            </div>
        );
    }
});

/** Draws the fields. */
export const showLabels = async (): Promise<void> => {
    createApp(Labels).mount(stage());
    await nextTick();
};

/**
 * Draws a list with two chosen words, each with its cross.
 *
 * @param popover - whether it lies over everything
 */
export const showList = async (popover: boolean): Promise<void> => {
    const held = ref([1, 2]);
    const isOpen = ref(false);
    createApp(() => (
        <div>
            <UiInputSelectList
                label="Sizes"
                multiple
                removable
                popover={popover}
                options={OPTIONS}
                v-model={held.value}
                v-model:open={isOpen.value}
                style="width: 17em"
            />
            <output aria-label="Held">{held.value.join(' ')}</output>
            <output aria-label="Is open">{String(isOpen.value)}</output>
        </div>
    )).mount(stage());
    await nextTick();
};
