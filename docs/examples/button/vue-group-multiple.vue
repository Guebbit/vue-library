<script setup lang="ts">
import { ref } from 'vue';
import { UiButton, UiButtonGroup } from '@guebbit/vue-ui';

const marks = ref<string[]>([]);
</script>

<template>
    <UiButtonGroup v-model="marks" multiple label="Text style" variant="tonal" animate="hover">
        <UiButton value="bold">Bold</UiButton>
        <UiButton value="italic">Italic</UiButton>
        <UiButton value="underline">Underline</UiButton>
    </UiButtonGroup>
    <div>
        Chosen styles: <output aria-label="Chosen styles">{{ marks.join(', ') || 'none' }}</output>
    </div>
</template>
