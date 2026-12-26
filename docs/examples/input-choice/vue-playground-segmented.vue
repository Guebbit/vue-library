<script setup lang="ts">
import { UiInputChoiceSegmented, type UiInputChoiceSegmentedProps } from '@guebbit/vue-ui';

defineProps<{ values: UiInputChoiceSegmentedProps }>();
</script>

<template>
    <UiInputChoiceSegmented v-bind="values" />
</template>
