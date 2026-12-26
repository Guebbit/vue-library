<script setup lang="ts">
/**
 * `v-model` on each kind of input choice, with the right and the wrong `ref`. Compiled by
 * `npm run type-check`, never run.
 */
import { ref } from 'vue';
import {
    UiField,
    UiInputChoiceCard,
    UiInputChoiceCheckbox,
    UiInputChoiceRadio,
    UiInputChoiceRadioGroup,
    UiInputChoiceRating,
    UiInputChoiceSegmented,
    UiInputChoiceSwitch
} from '@guebbit/vue-ui';

const yes = ref(false);

const maybeYes = ref<boolean>();

const texts = ref<string[]>([]);

const words = ref<('a' | 'b')[]>([]);

const numbers = ref<number[]>([1]);

const word = ref<'a' | 'b'>('a');

const maybeWord = ref<'a' | 'b' | null>(null);

const text = ref('a');

const maybeText = ref<string | null>(null);

const count = ref(4);

const maybeCount = ref<number | null>(null);

/** The options of a literal type. */
const exact = [
    { value: 'a', label: 'A' },
    { value: 'b', label: 'B', note: 'x' }
] as const;

/** The options as a server gives them. */
const wide = [
    { value: 'one', label: 'A' },
    { value: 'two', label: 'B' }
];

const counted = [{ value: 1, label: 'A' }];

/** Takes a text, as an app's own function does. */
const take = (value: string): void => {
    text.value = value;
};
</script>

<template>
    <!-- Checkbox: yes or no, or a list. -->
    <UiInputChoiceCheckbox v-model="yes" label="x" name="n" required />
    <UiInputChoiceCheckbox v-model="maybeYes" />
    <UiInputChoiceCheckbox v-model="yes" value="yes" />
    <UiInputChoiceCheckbox v-model="texts" value="a" />
    <UiInputChoiceCheckbox v-model="words" value="a" />
    <UiInputChoiceCheckbox v-model="numbers" :value="1" />
    <UiInputChoiceCheckbox value="z" aria-invalid="true" />
    <UiInputChoiceCheckbox :model-value="true" @update:model-value="(value) => (yes = value)" />
    <UiInputChoiceCheckbox
        :model-value="['a']"
        value="b"
        @update:model-value="(value) => (texts = value)"
    />
    <UiInputChoiceCheckbox label="x" class="a" aria-describedby="q" @change="(event) => event.type">
        <template #note>n</template>
    </UiInputChoiceCheckbox>

    <!-- @vue-expect-error a text is no tick -->
    <UiInputChoiceCheckbox v-model="text" />
    <!-- @vue-expect-error a value outside the list's type -->
    <UiInputChoiceCheckbox v-model="words" value="c" />
    <!-- @vue-expect-error a text beside a list of numbers -->
    <UiInputChoiceCheckbox v-model="numbers" value="1" />

    <!-- Card: as a checkbox, or with `type="radio"` one value. -->
    <UiInputChoiceCard v-model="yes" label="x" />
    <UiInputChoiceCard v-model="words" value="b" />
    <UiInputChoiceCard value="b" />
    <UiInputChoiceCard v-model="word" type="radio" value="a" />
    <UiInputChoiceCard v-model="maybeWord" type="radio" value="b" />
    <UiInputChoiceCard v-model="text" type="radio" value="q" />
    <UiInputChoiceCard v-model="maybeCount" type="radio" :value="2" />
    <UiInputChoiceCard type="radio" model-value="one" value="two" />
    <UiInputChoiceCard type="radio" value="two" @update:model-value="take" />
    <UiInputChoiceCard label="x">
        <template #icon><svg /></template>
        <template #meta>9</template>
    </UiInputChoiceCard>

    <!-- @vue-expect-error one value needs `type="radio"` -->
    <UiInputChoiceCard v-model="text" value="a" />
    <!-- @vue-expect-error a value outside the type -->
    <UiInputChoiceCard v-model="word" type="radio" value="c" />
    <!-- @vue-expect-error one value is no checkbox -->
    <UiInputChoiceCard v-model="word" type="checkbox" value="a" />

    <!-- Radio. -->
    <UiInputChoiceRadio v-model="maybeWord" value="a" name="q" />
    <UiInputChoiceRadio v-model="text" value="a" />
    <UiInputChoiceRadio v-model="maybeText" value="b" name="m" />
    <UiInputChoiceRadio value="a" />
    <UiInputChoiceRadio
        model-value="one"
        value="two"
        name="x"
        @update:model-value="(value) => (text = value)"
    />
    <UiInputChoiceRadio value="two" @update:model-value="take" />

    <!-- @vue-expect-error a value outside the type -->
    <UiInputChoiceRadio v-model="word" value="c" />

    <!-- RadioGroup. -->
    <UiInputChoiceRadioGroup v-model="word" :options="exact" />
    <UiInputChoiceRadioGroup v-model="maybeWord" :options="exact" />
    <UiInputChoiceRadioGroup v-model="text" :options="wide" />
    <UiInputChoiceRadioGroup v-model="maybeText" :options="wide" />
    <UiInputChoiceRadioGroup :options="wide" />
    <UiInputChoiceRadioGroup model-value="one" :options="wide" @update:model-value="take" />

    <!-- @vue-expect-error an option outside the type -->
    <UiInputChoiceRadioGroup v-model="word" :options="[{ value: 'c', label: 'C' }]" />
    <!-- @vue-expect-error a radio is not yes or no -->
    <UiInputChoiceRadioGroup v-model="yes" :options="[]" />
    <!-- @vue-expect-error a number beside options of text -->
    <UiInputChoiceRadioGroup :model-value="1" :options="wide" />

    <!-- Segmented. -->
    <UiInputChoiceSegmented v-model="word" :options="exact" />
    <UiInputChoiceSegmented v-model="words" multiple :options="exact">
        <template #icon="{ option }">{{ option.value.toUpperCase() }}</template>
    </UiInputChoiceSegmented>
    <UiInputChoiceSegmented v-model="text" :options="wide" />
    <UiInputChoiceSegmented v-model="texts" multiple :options="wide" />
    <UiInputChoiceSegmented v-model="maybeCount" :options="counted" />
    <UiInputChoiceSegmented model-value="one" :options="wide" @update:model-value="take">
        <template #icon="{ option }">{{ option.value.toUpperCase() }}</template>
    </UiInputChoiceSegmented>
    <UiInputChoiceSegmented :options="counted" @update:model-value="(value) => (count = value)">
        <template #icon="{ option }">{{ option.value.toFixed() }}</template>
    </UiInputChoiceSegmented>
    <UiInputChoiceSegmented
        :options="wide"
        multiple
        @update:model-value="(value) => (texts = value)"
    />

    <!-- @vue-expect-error with `multiple` the value is a list -->
    <UiInputChoiceSegmented v-model="word" multiple :options="[]" />
    <!-- @vue-expect-error a list needs `multiple` -->
    <UiInputChoiceSegmented v-model="words" :options="[]" />
    <!-- @vue-expect-error a segment has no second line -->
    <UiInputChoiceSegmented v-model="word" :options="[{ value: 'a', label: 'A', note: 'n' }]" />
    <!-- @vue-expect-error the options are missing -->
    <UiInputChoiceSegmented v-model="word" />

    <!-- Rating and Switch. -->
    <UiInputChoiceRating v-model="count" label="r" />
    <UiInputChoiceRating v-model="maybeCount" label="r" />
    <UiField label="Service" group><UiInputChoiceRating v-model="count" /></UiField>
    <UiInputChoiceSwitch v-model="yes" label="s" />

    <!-- @vue-expect-error a text is no number of stars -->
    <UiInputChoiceRating v-model="text" label="r" />
    <!-- @vue-expect-error a text is no switch -->
    <UiInputChoiceSwitch v-model="text" />
</template>
