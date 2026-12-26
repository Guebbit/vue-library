<script setup lang="ts">
/** `v-model:open` on each type of `ref`. Compiled by `npm run type-check`, never run. */
import { ref } from 'vue';
import { UiDropdown } from '@guebbit/vue-ui';

const isOpen = ref(false);

const text = ref('no');
</script>

<template>
    <UiDropdown id="a" v-model:open="isOpen" />
    <UiDropdown in-page />

    <!-- @vue-expect-error open is yes or no -->
    <UiDropdown id="a" v-model:open="text" />
</template>
