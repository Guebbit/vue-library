<script setup lang="ts">
import { UiCard, UiHighlightBelt, type UiHighlightBeltProps } from '@guebbit/vue-ui';

defineProps<{ values: UiHighlightBeltProps }>();
</script>

<template>
    <UiCard variant="outlined">
        <template #root>
            <UiHighlightBelt v-bind="values">Best seller</UiHighlightBelt>
        </template>
        <p>Two days, every stage.</p>
    </UiCard>
</template>
