<script setup lang="ts">
import { ref } from 'vue';
import { UiButton, UiProgressCircularCss } from '@guebbit/vue-ui';

const value = ref<number | null>(40);
</script>

<template>
    <UiProgressCircularCss :value="value" :vars="{ size: '7rem' }" label="Upload" />
    <UiButton @click="value = 70">Set 70</UiButton>
    <UiButton @click="value = null">Unknown</UiButton>
    <div>
        Value: <output aria-label="Value">{{ value ?? 'unknown' }}</output>
    </div>
</template>
