<script setup lang="ts">
import { UiInputChoiceCard, type UiInputChoiceCardProps } from '@guebbit/vue-ui';

defineProps<{ values: UiInputChoiceCardProps }>();
</script>

<template>
    <UiInputChoiceCard v-bind="values" />
</template>
