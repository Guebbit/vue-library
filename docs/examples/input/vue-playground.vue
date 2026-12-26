<script setup lang="ts">
import { UiInput, type UiInputProps } from '@guebbit/vue-ui';

defineProps<{ values: UiInputProps }>();
</script>

<template>
    <UiInput v-bind="values" placeholder="name@example.com" />
</template>
