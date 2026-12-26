<script setup lang="ts">
import { UiInputTextarea, type UiInputTextareaProps } from '@guebbit/vue-ui';

defineProps<{ values: UiInputTextareaProps }>();
</script>

<template>
    <UiInputTextarea v-bind="values" placeholder="It grows as you write" />
</template>
