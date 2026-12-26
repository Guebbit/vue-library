<script setup lang="ts">
/**
 * What `v-model` sends back on a select, which Vue compares with the `ref` only by `strictTemplates`.
 * Compiled by `npm run type-check`, never run.
 */
import { ref } from 'vue';
import { UiInputSelect, UiInputSelectChips, UiInputSelectList } from '@guebbit/vue-ui';

const text = ref('it');

const maybeText = ref<string | null>(null);

const texts = ref<string[]>([]);

const options = [{ value: 'it', label: 'Italy' }];
</script>

<template>
    <UiInputSelect v-model="text" :options="options" />
    <UiInputSelect v-model="maybeText" :options="options" placeholder="Choose" />
    <UiInputSelectList v-model="text" :options="options" placeholder="Choose" />
    <UiInputSelectList v-model="texts" :options="options" multiple />
    <UiInputSelectChips v-model="texts" :options="options" />
    <UiInputSelectChips v-model="text" :options="options" :multiple="false" />

    <!-- @vue-expect-error its empty entry sends `null` -->
    <UiInputSelect v-model="text" :options="options" placeholder="Choose" />
    <!-- @vue-expect-error a native list of several is UiInputSelectList -->
    <UiInputSelect :options="options" multiple />
    <!-- @vue-expect-error the held value is `model-value` -->
    <UiInputSelect :options="options" value="it" />
</template>
