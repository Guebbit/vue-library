<script setup lang="ts">
import { UiCardBook, type UiCardBookProps } from '@guebbit/vue-ui';

defineProps<{ values: UiCardBookProps }>();
</script>

<template>
    <UiCardBook v-bind="values" style="width: 150px">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M11 2v13H3ZM13 5l7 10h-7ZM2 17h20l-3 5H5Z" />
            </svg>
        </template>
    </UiCardBook>
</template>
