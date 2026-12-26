<script setup lang="ts">
import { ref } from 'vue';

const alignment = ref('left');

const marks = ref<string[]>([]);
</script>

<template>
    <UiButton animate="hover" href="/about">About</UiButton>
    <UiButtonGroup v-model="alignment" label="Alignment" variant="tonal" animate="hover">
        <UiButton value="left">Left</UiButton>
        <UiButton value="right">Right</UiButton>
    </UiButtonGroup>
    <UiButtonGroup v-model="marks" multiple label="Text style" variant="tonal" animate="hover">
        <UiButton value="bold">Bold</UiButton>
        <UiButton value="italic">Italic</UiButton>
    </UiButtonGroup>
</template>
