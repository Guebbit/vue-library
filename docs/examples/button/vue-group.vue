<script setup lang="ts">
import { ref } from 'vue';
import { UiButton, UiButtonGroup } from '@guebbit/vue-ui';

const view = ref('week');

const zoom = ref(100);
</script>

<template>
    <!-- #region one -->
    <UiButtonGroup v-model="view" label="View" variant="tonal" animate="hover">
        <UiButton value="day">Day</UiButton>
        <UiButton value="week">Week</UiButton>
        <UiButton value="month">Month</UiButton>
    </UiButtonGroup>
    <div>
        Chosen view: <output aria-label="Chosen view">{{ view }}</output>
    </div>
    <!-- #endregion one -->
    <!-- #region action -->
    <UiButtonGroup v-model="zoom" label="Zoom" variant="tonal" animate="hover">
        <UiButton :value="50">50%</UiButton>
        <UiButton :value="100">100%</UiButton>
        <UiButton @click="zoom = 100">Reset</UiButton>
    </UiButtonGroup>
    <div>
        Chosen zoom: <output aria-label="Chosen zoom">{{ zoom }}</output>
    </div>
    <!-- #endregion action -->
    <!-- #region disabled -->
    <UiButtonGroup v-model="view" label="View" variant="tonal" animate="hover" disabled>
        <UiButton value="day">Day</UiButton>
        <UiButton value="week">Week</UiButton>
    </UiButtonGroup>
    <!-- #endregion disabled -->
</template>
