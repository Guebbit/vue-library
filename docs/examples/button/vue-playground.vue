<script setup lang="ts">
import { UiButton, type UiButtonProps } from '@guebbit/vue-ui';

defineProps<{ values: UiButtonProps }>();
</script>

<template>
    <UiButton v-bind="values">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 20.5v-7l9-1.5-9-1.5v-7L22 12z" />
            </svg>
        </template>
        Send message
    </UiButton>
</template>
