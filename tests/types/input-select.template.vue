<script setup lang="ts">
/**
 * `v-model` on the four input selects, with the right and the wrong `ref`. Compiled by
 * `npm run type-check`, never run. The `placeholder` that may send `null`: `strict/`.
 */
import { ref } from 'vue';
import {
    UiInputSelect,
    UiInputSelectChips,
    UiInputSelectList,
    UiInputSelectTags
} from '@guebbit/vue-ui';

const yes = ref(false);

const text = ref('it');

const maybeText = ref<string | null>(null);

const word = ref<'a' | 'b'>('a');

const words = ref<('a' | 'b')[]>([]);

const texts = ref<string[]>([]);

const count = ref(1);

const maybeCount = ref<number | null>(null);

const counts = ref<number[]>([1]);

const mixed = ref<(string | number)[]>([]);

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

const grouped = [{ label: 'G', options: wide }];

/** Entries and groups side by side. */
const both = [...wide, ...grouped];

/** Takes a text, as an app's own function does. */
const take = (value: string): void => {
    text.value = value;
};

/** Takes yes or no. */
const setYes = (value: boolean): void => {
    yes.value = value;
};
</script>

<template>
    <!-- One of a list. -->
    <UiInputSelect v-model="text" :options="wide" label="x" name="n" required />
    <UiInputSelect v-model="text" :options="both" />
    <UiInputSelect v-model="word" :options="exact" />
    <UiInputSelect v-model="count" :options="counted" />
    <UiInputSelect v-model="maybeText" :options="grouped" placeholder="Choose" />
    <UiInputSelect v-model="maybeCount" :options="counted" placeholder="Choose" />
    <UiInputSelect :options="wide" @update:model-value="take" />
    <UiInputSelect model-value="one" :options="wide" @change="(event) => event.type">
        <template #icon="{ option }">{{ option.value.toUpperCase() }}</template>
    </UiInputSelect>

    <!-- @vue-expect-error a number beside options of text -->
    <UiInputSelect v-model="count" :options="wide" />
    <!-- @vue-expect-error a list needs UiInputSelectList -->
    <UiInputSelect v-model="texts" :options="wide" />
    <!-- @vue-expect-error an option outside the type -->
    <UiInputSelect v-model="word" :options="[{ value: 'c', label: 'C' }]" />
    <!-- @vue-expect-error the options are missing -->
    <UiInputSelect v-model="text" />

    <!-- A list that opens. -->
    <UiInputSelectList v-model="text" :options="wide" />
    <UiInputSelectList v-model="maybeText" v-model:open="yes" :options="both" filterable />
    <UiInputSelectList v-model="texts" :options="wide" multiple @filter="take" />
    <UiInputSelectList v-model="words" :options="exact" multiple removable>
        <template #tag="{ option }">{{ option.value.toUpperCase() }}</template>
    </UiInputSelectList>
    <UiInputSelectList v-model="counts" :options="counted" multiple @update:open="setYes" />
    <UiInputSelectList model-value="one" :options="wide" @update:model-value="take" />

    <!-- @vue-expect-error with `multiple` the value is a list -->
    <UiInputSelectList v-model="text" :options="wide" multiple />
    <!-- @vue-expect-error a list needs `multiple` -->
    <UiInputSelectList v-model="texts" :options="wide" />
    <!-- @vue-expect-error the filter sends a text -->
    <UiInputSelectList :options="wide" @filter="setYes" />

    <!-- Tags. -->
    <UiInputSelectTags v-model="texts" name="t" :fixed="['one']" />
    <UiInputSelectTags
        v-model="texts"
        :tag-error="(tag) => (tag.length > 3 ? 'long' : undefined)"
    />

    <!-- @vue-expect-error tags are texts -->
    <UiInputSelectTags v-model="counts" />
    <!-- @vue-expect-error not a mix either -->
    <UiInputSelectTags v-model="mixed" />
    <!-- @vue-expect-error one text is no list -->
    <UiInputSelectTags v-model="text" />

    <!-- Chips hold several unless told otherwise. -->
    <UiInputSelectChips v-model="texts" :options="wide" />
    <UiInputSelectChips v-model="words" :options="exact" />
    <UiInputSelectChips v-model="text" :options="wide" :multiple="false" />
    <UiInputSelectChips v-model="maybeCount" :options="counted" :multiple="false" />

    <!-- @vue-expect-error one text needs `:multiple="false"` -->
    <UiInputSelectChips v-model="text" :options="wide" />
    <!-- @vue-expect-error numbers beside options of text -->
    <UiInputSelectChips v-model="counts" :options="wide" />
    <!-- @vue-expect-error chips have no groups -->
    <UiInputSelectChips v-model="texts" :options="grouped" />
</template>
