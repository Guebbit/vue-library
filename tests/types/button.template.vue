<script setup lang="ts">
/** The types of the button in a template, `v-model` first. Compiled by `npm run type-check`, never run. */
import { ref } from 'vue';
import { UiButton, UiButtonGroup, type UiButtonGroupProps } from '@guebbit/vue-ui';

const text = ref('left');

const word = ref<'left' | 'right'>('left');

const count = ref(1);

const list = ref<string[]>([]);

const maybe = ref<string | null>(null);

/** What the docs' playground prints. */
const printed = ref<UiButtonGroupProps['modelValue']>('center');
</script>

<template>
    <UiButtonGroup v-model="text" label="G" />
    <UiButtonGroup v-model="word" label="G" />
    <UiButtonGroup v-model="count" label="G" />
    <UiButtonGroup v-model="maybe" label="G" />
    <UiButtonGroup v-model="printed" label="G" />
    <UiButtonGroup v-model="list" label="G" multiple />
    <UiButtonGroup label="G" @update:model-value="(value) => value" />

    <!-- @vue-expect-error a list needs `multiple` -->
    <UiButtonGroup v-model="list" label="G" />

    <!-- @vue-expect-error with `multiple` the value is a list -->
    <UiButtonGroup v-model="text" label="G" multiple />

    <!-- @vue-expect-error the name is missing -->
    <UiButtonGroup v-model="text" />

    <!-- @vue-expect-error the word is `outlined` -->
    <UiButton variant="outline" />

    <UiButton @click="(event) => event.clientX">
        <template #icon><svg /></template>
        Save
    </UiButton>
</template>
