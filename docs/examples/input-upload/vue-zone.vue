<script setup lang="ts">
import { ref } from 'vue';
import { UiInputUploadZone } from '@guebbit/vue-ui';

const posters = ref<File[]>([]);
</script>

<template>
    <UiInputUploadZone
        v-model="posters"
        label="Posters"
        hint="Several at once"
        multiple
        variant="outlined"
        animate="hover"
        style="width: 22em; max-width: 100%"
    >
        <template #default="{ over }">{{
            over ? 'Let go to add the files' : 'Drop the posters here'
        }}</template>
    </UiInputUploadZone>
    <div>
        Posters held:
        <output aria-label="Posters held">{{
            posters.map(({ name }) => name).join(', ') || 'none'
        }}</output>
    </div>
</template>
