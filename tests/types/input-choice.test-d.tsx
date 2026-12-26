/**
 * The types of the seven input choices: every right use compiles, every wrong one is an error.
 * Compiled by `npm run type-check`, never run. `v-model`: `input-choice.template.vue`.
 */
import { ref } from 'vue';
import {
    UiInputChoiceCard,
    UiInputChoiceCheckbox,
    UiInputChoiceRadioGroup,
    UiInputChoiceRating,
    UiInputChoiceSegmented,
    UiInputChoiceSwitch
} from '@guebbit/vue-ui';

const yes = ref(false);

const word = ref<'a' | 'b'>('a');

const maybeWord = ref<'a' | 'b' | null>(null);

const words = ref<('a' | 'b')[]>([]);

const wide = [{ value: 'one', label: 'A' }];

/** Listeners of an app, with a type of their own. */
const setWord = (value: 'a' | 'b'): void => {
    word.value = value;
};

const setYes = (value: boolean): void => {
    yes.value = value;
};

/** Right. */
export const right = () => [
    <UiInputChoiceCheckbox
        label="x"
        onUpdate:modelValue={(value) => {
            yes.value = value;
        }}
    />,
    <UiInputChoiceCheckbox variant="tonal" size="sm" status="error" reverse indeterminate />,
    <UiInputChoiceCard modelValue={yes.value} value="yes" onUpdate:modelValue={setYes} />,
    <UiInputChoiceCard
        modelValue={words.value}
        value="a"
        onUpdate:modelValue={(value) => {
            words.value = value;
        }}
    />,
    <UiInputChoiceCard
        type="radio"
        modelValue={maybeWord.value}
        value="b"
        onUpdate:modelValue={setWord}
    />,
    <UiInputChoiceCard type="radio" value="b" onUpdate:modelValue={setWord} />,
    <UiInputChoiceCard type="radio" value={2} onUpdate:modelValue={(value: number) => value} />,
    <UiInputChoiceCard value="b" onUpdate:modelValue={setYes} />,
    <UiInputChoiceSegmented variant="outlined" options={wide} vars={{ 'border-radius': '5em' }} />,
    <UiInputChoiceRating label="r" max={10} itemLabel={(value) => value.toFixed(0)} />,
    <UiInputChoiceSwitch value="yes" vars={{ 'switch-width': '3em' }} />
];

/** Wrong. */
export const wrong = () => [
    // @ts-expect-error -- without `v-model` it sends yes or no
    <UiInputChoiceCheckbox label="x" onUpdate:modelValue={(value: string[]) => value} />,
    // @ts-expect-error -- the value is outside the type
    <UiInputChoiceCard type="radio" modelValue={maybeWord.value} value="c" />,
    // @ts-expect-error -- a radio sends its value
    <UiInputChoiceCard type="radio" value="b" onUpdate:modelValue={setYes} />,
    // @ts-expect-error -- the held value is `modelValue`
    <UiInputChoiceCheckbox checked label="x" />,
    // @ts-expect-error -- another type is another component
    <UiInputChoiceCheckbox type="radio" label="x" />,
    // @ts-expect-error -- only the segmented box has it
    <UiInputChoiceCheckbox variant="outlined" label="x" />,
    // @ts-expect-error -- css-ui draws no shapes here
    <UiInputChoiceCheckbox shape="pill" label="x" />,
    // @ts-expect-error -- a length is a variable
    <UiInputChoiceCheckbox size="2em" label="x" />,
    // @ts-expect-error -- a role nobody declared
    <UiInputChoiceCheckbox color="brand" label="x" />,
    // @ts-expect-error -- a colour is three numbers
    <UiInputChoiceCheckbox vars={{ 'main-color': '#f00' }} label="x" />,
    // @ts-expect-error -- a card has its mark in the corner
    <UiInputChoiceCard reverse label="x" />,
    // @ts-expect-error -- a switch has no stars
    <UiInputChoiceSwitch vars={{ 'star-size': '1em' }} label="x" />,
    // @ts-expect-error -- a form sends text
    <UiInputChoiceSwitch value={true} label="x" />,
    // @ts-expect-error -- css-ui draws no group
    <UiInputChoiceRadioGroup vars={{}} options={wide} />,
    // @ts-expect-error -- the box is filled or outlined
    <UiInputChoiceSegmented variant="tonal" options={wide} />,
    // @ts-expect-error -- stars have no fill
    <UiInputChoiceRating variant="tonal" label="x" />,
    // @ts-expect-error -- it sends a number
    <UiInputChoiceRating label="x" onUpdate:modelValue={(value: string) => value} />
];
