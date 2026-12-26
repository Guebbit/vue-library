<script setup lang="ts">
import { UiHighlightBorder, type UiHighlightBorderProps } from '@guebbit/vue-ui';

defineProps<{ values: UiHighlightBorderProps }>();
</script>

<template>
    <UiHighlightBorder v-bind="values">Open studio</UiHighlightBorder>
</template>
