<script setup lang="ts">
import { UiInputSelect, type UiInputSelectProps } from '@guebbit/vue-ui';

defineProps<{ values: UiInputSelectProps }>();
</script>

<template>
    <UiInputSelect v-bind="values" />
</template>
