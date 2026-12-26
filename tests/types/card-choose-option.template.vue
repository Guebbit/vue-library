<script setup lang="ts">
/**
 * `v-model` on the card to choose from, with the right and the wrong `ref`. Compiled by
 * `npm run type-check`, never run.
 */
import { ref } from 'vue';
import { UiCardChooseOption } from '@guebbit/vue-ui';

const text = ref('a');

const maybeText = ref<string | null>(null);

const word = ref<'a' | 'b'>('a');

const count = ref(1);

const numbers = ref<number[]>([]);

const texts = ref<string[]>([]);

/** The options of a literal type. */
const exact = [
    { value: 'a', label: 'A' },
    { value: 'b', label: 'B', note: 'x' }
] as const;

/** The options as a server gives them. */
const wide = [{ value: 'one', label: 'A' }];

const counted = [{ value: 1, label: 'A' }];

const groups = [{ label: 'G', options: wide }];
</script>

<template>
    <UiCardChooseOption v-model="text" :options="wide" />
    <UiCardChooseOption v-model="maybeText" :options="wide" />
    <UiCardChooseOption v-model="word" :options="exact" />
    <UiCardChooseOption v-model="word" :options="[{ value: 'a', label: 'A' }]" />
    <UiCardChooseOption v-model="count" :options="counted" />
    <UiCardChooseOption v-model="numbers" multiple :options="counted" />
    <UiCardChooseOption v-model="texts" multiple :options="groups" />
    <UiCardChooseOption model-value="one" :options="wide" />
    <UiCardChooseOption :options="wide" :item-label="(option) => option.value.toUpperCase()">
        <template #label="{ option, selected }">{{ option.label }} {{ selected }}</template>
    </UiCardChooseOption>

    <!-- @vue-expect-error a number, where the options hold texts -->
    <UiCardChooseOption v-model="count" :options="wide" />
    <!-- @vue-expect-error a list without `multiple` -->
    <UiCardChooseOption v-model="texts" :options="wide" />
    <!-- @vue-expect-error one value with `multiple` -->
    <UiCardChooseOption v-model="text" multiple :options="wide" />
    <!-- @vue-expect-error the options hold more than the type -->
    <UiCardChooseOption v-model="word" :options="wide" />
</template>
