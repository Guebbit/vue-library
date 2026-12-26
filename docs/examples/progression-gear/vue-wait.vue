<script setup lang="ts">
import { ref } from 'vue';
import { UiButton, UiProgressionGear } from '@guebbit/vue-ui';

const isLoading = ref(true);
</script>

<template>
    <div style="display: flex; align-items: center; gap: 0.5em">
        <UiProgressionGear v-if="isLoading" animate="always" :vars="{ size: '1.5em' }" />
        <p role="status">{{ isLoading ? 'Loading orders' : '3 orders loaded' }}</p>
    </div>
    <UiButton variant="tonal" animate="hover" @click="isLoading = !isLoading">{{
        isLoading ? 'Finish' : 'Load again'
    }}</UiButton>
</template>
