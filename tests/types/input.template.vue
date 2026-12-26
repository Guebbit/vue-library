<script setup lang="ts">
/** `v-model` on each type of input. Compiled by `npm run type-check`, never run. */
import { ref } from 'vue';
import { UiInput, UiInputTextarea, type UiInputProps } from '@guebbit/vue-ui';

const text = ref('');

const maybe = ref<string>();

const count = ref<number | null>(5);

const isShown = ref(false);

/** What the docs' playground prints. */
const printed = ref<UiInputProps['modelValue']>('a');
</script>

<template>
    <UiInput v-model="text" />
    <UiInput v-model="maybe" />
    <UiInput v-model="printed" />
    <UiInput v-model.trim="text" />
    <UiInput v-model.lazy="text" type="email" />
    <UiInput v-model="count" type="number" :min="1" />
    <UiInput v-model="text" :type="isShown ? 'text' : 'password'" />
    <UiInput prefix="€" @input="(event) => event.type" />
    <UiInputTextarea v-model="text" :vars="{ 'textarea-rows': 5 }" />

    <!-- @vue-expect-error a number is held as a number -->
    <UiInput v-model="text" type="number" />

    <!-- @vue-expect-error a text is held as text -->
    <UiInput v-model="count" />

    <!-- @vue-expect-error a text is held as text -->
    <UiInputTextarea v-model="count" />

    <!-- @vue-expect-error `type="number"` already gives a number -->
    <UiInput v-model.number="text" />
</template>
