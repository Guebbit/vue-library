<script setup lang="ts">
import { UiButtonParallelogram, type UiButtonParallelogramProps } from '@guebbit/vue-ui';

defineProps<{ values: UiButtonParallelogramProps }>();
</script>

<template>
    <UiButtonParallelogram v-bind="values">Start the race</UiButtonParallelogram>
</template>
