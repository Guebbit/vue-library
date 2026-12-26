<script setup lang="ts">
/** `v-model:open` on each type of `ref`. Compiled by `npm run type-check`, never run. */
import { ref } from 'vue';
import { UiPopover } from '@guebbit/vue-ui';

const isOpen = ref(false);

const text = ref('no');
</script>

<template>
    <UiPopover id="a" v-model:open="isOpen" />
    <UiPopover in-page />

    <!-- @vue-expect-error open is yes or no -->
    <UiPopover id="a" v-model:open="text" />
</template>
