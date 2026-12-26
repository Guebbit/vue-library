<script setup lang="ts">
import { UiProgressCircularSvg, type UiProgressCircularSvgProps } from '@guebbit/vue-ui';

defineProps<{ values: UiProgressCircularSvgProps }>();
</script>

<template>
    <UiProgressCircularSvg v-bind="values" />
</template>
