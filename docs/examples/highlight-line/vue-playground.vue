<script setup lang="ts">
import { UiHighlightLine, type UiHighlightLineProps } from '@guebbit/vue-ui';

defineProps<{ values: UiHighlightLineProps }>();
</script>

<template>
    <UiHighlightLine v-bind="values">Small things, well made</UiHighlightLine>
</template>
