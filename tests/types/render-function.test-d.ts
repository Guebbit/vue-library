/**
 * `h()` with the generic components, whose props Vue's own types read at their widest: a list of
 * props written out, a listener of the app's own, and what has to stay an error.
 */
import { h } from 'vue';
import {
    UiButton,
    UiButtonGroup,
    UiCardChooseOption,
    UiCardFan,
    UiInput,
    UiInputChoiceCard,
    UiInputChoiceCheckbox,
    UiInputSelect,
    UiInputSelectList,
    UiInputUpload,
    UiPanelStrips,
    UiPanelWall
} from '@guebbit/vue-ui';

const options = [{ value: 'a', label: 'A' }];

const items = [{ id: 7, title: 'A' }];

type Item = (typeof items)[number];

export const written = [
    h(UiButton, { variant: 'tonal', onClick: () => 1 }),
    h(UiButtonGroup, { label: 'x', modelValue: 'a', 'onUpdate:modelValue': (one: string) => one }),
    h(UiCardChooseOption, { title: 'x', options, modelValue: 'a' }),
    h(UiInput, { modelValue: 'x', 'onUpdate:modelValue': (text: string) => text }),
    h(UiInput, {
        type: 'number',
        modelValue: 1,
        'onUpdate:modelValue': (number: number | null) => number
    }),
    h(UiInputSelect, { options, modelValue: 'x', 'onUpdate:modelValue': (one: string) => one }),
    h(UiInputSelectList, {
        options,
        multiple: true,
        modelValue: ['x'],
        'onUpdate:modelValue': (several: string[]) => several
    }),
    h(UiInputChoiceCheckbox, { modelValue: true, 'onUpdate:modelValue': (on: boolean) => on }),
    h(UiInputChoiceCard, { label: 'x' }),
    h(UiInputChoiceCard, { modelValue: true, label: 'x' }),
    h(UiInputChoiceCard, { modelValue: ['a'], value: 'a', label: 'x' }),
    h(UiInputChoiceCard, { type: 'radio', modelValue: 'a', value: 'a', label: 'x' }),
    h(UiInputUpload, { modelValue: null, 'onUpdate:modelValue': (file: File | null) => file }),
    h(UiPanelStrips, { items, itemKey: (item: Item) => item.id }),
    h(UiPanelWall, { items, label: 'x', itemKey: (item: Item) => item.id }),
    h(UiCardFan, { items, itemKey: (item: Item) => item.id })
];

export const wrong = [
    // @ts-expect-error -- a select has no `true`
    h(UiInputSelect, { options, modelValue: true }),
    // @ts-expect-error -- nor has an option
    h(UiInputSelect, { options: [{ value: true }] }),
    // @ts-expect-error -- no such look
    h(UiInputChoiceCard, { variant: 'nope' }),
    // @ts-expect-error -- a text field sends no date
    h(UiInput, { modelValue: 'x', 'onUpdate:modelValue': (date: Date) => date })
];

/** What `docs/guide/your-own.md` says of `h()`: a callback without a type sees the widest item. */
export const widest = h(UiCardFan, {
    items,
    // @ts-expect-error `id` is a field of the app's own: name the type, or write JSX
    itemKey: ({ id }) => String(id)
});
