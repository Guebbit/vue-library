<script setup lang="ts">
import { UiProgressCircularCss, type UiProgressCircularCssProps } from '@guebbit/vue-ui';

defineProps<{ values: UiProgressCircularCssProps }>();
</script>

<template>
    <UiProgressCircularCss v-bind="values" />
</template>
