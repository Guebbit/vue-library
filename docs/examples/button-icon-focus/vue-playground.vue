<script setup lang="ts">
import { UiButtonIconFocus, type UiButtonIconFocusProps } from '@guebbit/vue-ui';

defineProps<{ values: UiButtonIconFocusProps }>();
</script>

<template>
    <UiButtonIconFocus v-bind="values">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 20.5v-7l9-1.5-9-1.5v-7L22 12z" />
            </svg>
        </template>
        Send
    </UiButtonIconFocus>
</template>
