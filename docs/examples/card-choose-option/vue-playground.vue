<script setup lang="ts">
import { UiCardChooseOption, type UiCardChooseOptionProps } from '@guebbit/vue-ui';

defineProps<{ values: UiCardChooseOptionProps }>();
</script>

<template>
    <UiCardChooseOption v-bind="values">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M13 2L4 14h6l-1 8 9-12h-6z" />
            </svg>
        </template>
    </UiCardChooseOption>
</template>
