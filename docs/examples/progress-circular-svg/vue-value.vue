<script setup lang="ts">
import { ref } from 'vue';
import { UiButton, UiProgressCircularSvg } from '@guebbit/vue-ui';

const value = ref(40);
</script>

<template>
    <UiProgressCircularSvg :value="value" :vars="{ size: '11rem' }" label="Upload">
        <template #caption>Sent</template>
    </UiProgressCircularSvg>
    <UiButton @click="value = value === 40 ? 70 : 40">Change the value</UiButton>
    <div>
        Value: <output aria-label="Value">{{ value }}</output>
    </div>
</template>
