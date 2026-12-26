<script setup lang="ts">
/** `v-model:open` on each type of `ref`. Compiled by `npm run type-check`, never run. */
import { ref } from 'vue';
import { UiDialog } from '@guebbit/vue-ui';

const isOpen = ref(false);

const text = ref('no');
</script>

<template>
    <UiDialog v-model:open="isOpen" title="T" @close="(value) => value.trim()" />

    <!-- @vue-expect-error open is yes or no -->
    <UiDialog v-model:open="text" title="T" />
</template>
