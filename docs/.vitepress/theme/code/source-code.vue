<script setup lang="ts">
/** The source files of a component, closed until a reader asks for them. */
import { ref } from 'vue';
import CodeFile from './code-file.vue';

defineProps<{
    /** Where their code is. */
    address: string;
    /** `UiButton.tsx`, one or more. */
    files: string[];
}>();

const isOpen = ref(false);
</script>

<template>
    <details
        class="details custom-block"
        @toggle="isOpen = ($event.target as HTMLDetailsElement).open"
    >
        <summary>{{ files.join(', ') }}</summary>
        <CodeFile :address="address" :is-open="isOpen" />
    </details>
</template>
