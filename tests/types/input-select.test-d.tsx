/**
 * The types of the four input selects: every right use compiles, every wrong one is an error.
 * Compiled by `npm run type-check`, never run. `v-model`: `input-select.template.vue`.
 */
import { ref } from 'vue';
import {
    UiInputSelect,
    UiInputSelectChips,
    UiInputSelectList,
    UiInputSelectTags
} from '@guebbit/vue-ui';

const text = ref('one');

const maybeText = ref<string | null>(null);

const texts = ref<string[]>([]);

const wide = [{ value: 'one', label: 'A' }];

/** Right. */
export const right = () => [
    <UiInputSelect
        options={wide}
        onUpdate:modelValue={(value) => {
            text.value = value;
        }}
    />,
    <UiInputSelect
        options={wide}
        placeholder="Choose"
        onUpdate:modelValue={(value) => {
            maybeText.value = value;
        }}
    />,
    <UiInputSelect options={wide} variant="outlined" size="sm" vars={{ 'list-gap': '8px' }} />,
    <UiInputSelectList
        options={wide}
        multiple
        onUpdate:modelValue={(value) => {
            texts.value = value;
        }}
    />,
    <UiInputSelectList options={wide} vars={{ layer: 20, 'accent-color': '1 2 3' }} />,
    <UiInputSelectTags modelValue={texts.value} placeholder="Add" maxlength={20} />,
    <UiInputSelectChips
        options={wide}
        onUpdate:modelValue={(value) => {
            texts.value = value;
        }}
    />
];

/** Wrong. */
export const wrong = () => [
    // @ts-expect-error -- several of a list is UiInputSelectList
    <UiInputSelect options={wide} multiple />,
    // @ts-expect-error -- the held value is `modelValue`
    <UiInputSelect options={wide} value="one" />,
    // @ts-expect-error -- `size` is a word of css-ui
    <UiInputSelect options={wide} size={3} />,
    // @ts-expect-error -- the word is `outlined`
    <UiInputSelect options={wide} variant="outline" />,
    // @ts-expect-error -- a colour is three numbers
    <UiInputSelect options={wide} vars={{ 'accent-color': 'red' }} />,
    // @ts-expect-error -- it opens a list only on UiInputSelectList
    <UiInputSelect options={wide} vars={{ layer: 20 }} />,
    // @ts-expect-error -- the options are missing
    <UiInputSelectList />,
    // @ts-expect-error -- chips are never read-only: css-ui draws no such state
    <UiInputSelectChips options={wide} readonly />,
    // @ts-expect-error -- the held value is `modelValue`
    <UiInputSelectTags value="a" />,
    // @ts-expect-error -- it is always a text box
    <UiInputSelectTags type="email" />
];
