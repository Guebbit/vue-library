<script setup lang="ts">
/**
 * `v-model:paused` with the right and the wrong `ref`. Compiled by `npm run type-check`, never run.
 */
import { ref } from 'vue';
import { UiPanelAurora } from '@guebbit/vue-ui';

const paused = ref(false);

const text = ref('no');
</script>

<template>
    <UiPanelAurora v-model:paused="paused" animate="always" pause-label="Halt" />
    <!-- @vue-expect-error a text is no yes or no -->
    <UiPanelAurora v-model:paused="text" />
</template>
