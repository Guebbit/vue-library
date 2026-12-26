<script setup lang="ts">
import { UiText, type UiTextProps } from '@guebbit/vue-ui';

defineProps<{ values: UiTextProps }>();
</script>

<template>
    <UiText v-bind="values">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2l2 8 8 2-8 2-2 8-2-8-8-2 8-2z" />
            </svg>
        </template>
        What is new
    </UiText>
</template>
