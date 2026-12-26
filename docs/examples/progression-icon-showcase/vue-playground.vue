<script setup lang="ts">
import { UiProgressionIconShowcase, type UiProgressionIconShowcaseProps } from '@guebbit/vue-ui';

defineProps<{ values: UiProgressionIconShowcaseProps }>();
</script>

<template>
    <UiProgressionIconShowcase v-bind="values" />
</template>
