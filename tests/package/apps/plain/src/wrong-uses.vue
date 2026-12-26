<script setup lang="ts">
import { ref } from 'vue';

const one = ref('left');

const many = ref<string[]>([]);
</script>

<template>
    <!-- Never loaded, only compiled: a wrong use that passes is an error here. -->

    <!-- @vue-expect-error the word is `outlined` -->
    <UiButton variant="outline">Save</UiButton>

    <!-- @vue-expect-error a location is a text or an object -->
    <UiButton :to="5">Save</UiButton>

    <!-- @vue-expect-error a group needs a name -->
    <UiButtonGroup v-model="one" />

    <!-- @vue-expect-error a list needs `multiple` -->
    <UiButtonGroup v-model="many" label="Style" />

    <!-- @vue-expect-error with `multiple` the value is a list -->
    <UiButtonGroup v-model="one" label="Style" multiple />
</template>
