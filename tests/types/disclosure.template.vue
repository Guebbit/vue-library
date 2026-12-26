<script setup lang="ts">
/** `v-model:open` on each type of `ref`. Compiled by `npm run type-check`, never run. */
import { ref } from 'vue';
import { UiDisclosure } from '@guebbit/vue-ui';

const isOpen = ref(false);

const maybe = ref<boolean>();

const text = ref('no');
</script>

<template>
    <UiDisclosure v-model:open="isOpen" label="A" />
    <UiDisclosure v-model:open="maybe" label="A" />
    <UiDisclosure :open="undefined" label="A" />

    <!-- @vue-expect-error open is yes or no -->
    <UiDisclosure v-model:open="text" label="A" />
</template>
