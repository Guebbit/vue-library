<script setup lang="ts">
import { UiButtonExpressive, type UiButtonExpressiveProps } from '@guebbit/vue-ui';

defineProps<{ values: UiButtonExpressiveProps }>();
</script>

<template>
    <UiButtonExpressive v-bind="values">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2a7 7 0 0 1 7 7v9H5V9a7 7 0 0 1 7-7z" />
                <path d="M9 19.5h6a3 3 0 0 1-6 0z" />
            </svg>
        </template>
        Follow
    </UiButtonExpressive>
</template>
